"use client";

import { useSyncExternalStore } from "react";

/*
 * Korpa u pregledaču (localStorage) dok ne postoji backend.
 * stavke: { slug: količina }. Sinhronizuje se i između otvorenih tabova.
 */
const KLJUC = "kupy-korpa";
type Stavke = Record<string, number>;

let stavke: Stavke | null = null;
const slusaoci = new Set<() => void>();

function ucitaj(): Stavke {
  if (stavke === null) {
    try {
      stavke = JSON.parse(localStorage.getItem(KLJUC) || "{}") as Stavke;
    } catch {
      stavke = {};
    }
  }
  return stavke;
}

function javi() {
  slusaoci.forEach((l) => l());
}

export function dodajUKorpu(slug: string, kolicina = 1) {
  const nove = { ...ucitaj() };
  nove[slug] = (nove[slug] ?? 0) + kolicina;
  stavke = nove;
  try {
    localStorage.setItem(KLJUC, JSON.stringify(nove));
  } catch {}
  javi();
  // kartica tog proizvoda na 1,5 s pozeleni sa kvačicom (DugmeUKorpu)
  window.dispatchEvent(new CustomEvent(DOGADJAJ_DODATO, { detail: { slug: slug.split("|")[0] } }));
}

export const DOGADJAJ_DODATO = "kupy:dodato";

function pretplati(l: () => void) {
  slusaoci.add(l);
  const naStorage = (e: StorageEvent) => {
    if (e.key === KLJUC) {
      stavke = null;
      javi();
    }
  };
  window.addEventListener("storage", naStorage);
  return () => {
    slusaoci.delete(l);
    window.removeEventListener("storage", naStorage);
  };
}

/** Ukupan broj komada u korpi (0 na serveru, prava vrednost posle učitavanja). */
export function useBrojUKorpi() {
  return useSyncExternalStore(
    pretplati,
    () => Object.values(ucitaj()).reduce((a, b) => a + b, 0),
    () => 0,
  );
}
