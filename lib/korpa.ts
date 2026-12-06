"use client";

import { useSyncExternalStore } from "react";

/*
 * Korpa u pregledaču (localStorage) dok ne postoji backend. Sinhronizuje se i između tabova.
 * Ključ stavke: "slug|vrednost1|vrednost2" (lib/proizvodi kljucStavke). Vrednost: količina.
 * "Sačuvano za kasnije" je zaseban spisak ključeva.
 */
const KLJUC = "kupy-korpa";
const KLJUC_SACUVANO = "kupy-sacuvano";
export const DOGADJAJ_DODATO = "kupy:dodato";
export const NAJVISE_KOMADA = 10;

export type Stavke = Record<string, number>;

let stavke: Stavke | null = null;
let sacuvano: string[] | null = null;
const slusaoci = new Set<() => void>();
const PRAZNO: Stavke = {};
const PRAZNO_S: string[] = [];

function citaj<T>(k: string, prazno: T): T {
  try {
    return (JSON.parse(localStorage.getItem(k) || "null") as T) ?? prazno;
  } catch {
    return prazno;
  }
}
const ucitaj = () => (stavke ??= citaj<Stavke>(KLJUC, {}));
const ucitajS = () => (sacuvano ??= citaj<string[]>(KLJUC_SACUVANO, []));

function upisi(nove: Stavke, noveS?: string[]) {
  stavke = nove;
  if (noveS) sacuvano = noveS;
  try {
    localStorage.setItem(KLJUC, JSON.stringify(nove));
    if (noveS) localStorage.setItem(KLJUC_SACUVANO, JSON.stringify(noveS));
  } catch {}
  slusaoci.forEach((l) => l());
}

export function dodajUKorpu(kljuc: string, kolicina = 1) {
  const nove = { ...ucitaj() };
  nove[kljuc] = Math.min(NAJVISE_KOMADA, (nove[kljuc] ?? 0) + kolicina);
  upisi(nove);
  // kartica tog proizvoda na 1,5 s pozeleni sa kvačicom (DugmeUKorpu)
  window.dispatchEvent(new CustomEvent(DOGADJAJ_DODATO, { detail: { slug: kljuc.split("|")[0] } }));
}

export function postaviKolicinu(kljuc: string, kolicina: number) {
  const nove = { ...ucitaj() };
  if (kolicina <= 0) delete nove[kljuc];
  else nove[kljuc] = Math.min(NAJVISE_KOMADA, kolicina);
  upisi(nove);
}

export const ukloniIzKorpe = (kljuc: string) => postaviKolicinu(kljuc, 0);

export function sacuvajZaKasnije(kljuc: string) {
  const nove = { ...ucitaj() };
  delete nove[kljuc];
  upisi(nove, [kljuc, ...ucitajS().filter((k) => k !== kljuc)]);
}

export function vratiUKorpu(kljuc: string) {
  const nove = { ...ucitaj(), [kljuc]: Math.max(1, ucitaj()[kljuc] ?? 1) };
  upisi(nove, ucitajS().filter((k) => k !== kljuc));
}

export const isprazniKorpu = () => upisi({});

function pretplati(l: () => void) {
  slusaoci.add(l);
  const naStorage = (e: StorageEvent) => {
    if (e.key === KLJUC || e.key === KLJUC_SACUVANO) {
      stavke = null;
      sacuvano = null;
      slusaoci.forEach((f) => f());
    }
  };
  window.addEventListener("storage", naStorage);
  return () => {
    slusaoci.delete(l);
    window.removeEventListener("storage", naStorage);
  };
}

/** Sve stavke korpe ({} na serveru). */
export const useKorpa = () => useSyncExternalStore(pretplati, ucitaj, () => PRAZNO);

/** Ključevi sačuvani za kasnije. */
export const useSacuvano = () => useSyncExternalStore(pretplati, ucitajS, () => PRAZNO_S);

/** Ukupan broj komada u korpi (0 na serveru, prava vrednost posle učitavanja). */
export function useBrojUKorpi() {
  return useSyncExternalStore(
    pretplati,
    () => Object.values(ucitaj()).reduce((a, b) => a + b, 0),
    () => 0,
  );
}
