"use client";

import { useSyncExternalStore } from "react";

/*
 * Koji sloj je otvoren: bočna korpa (sa porukom "Dodato u korpu") ili prijava.
 * Panel "Izaberi opcije" ima svoj store (lib/izbor.ts).
 */
type Stanje = { korpa: { br: number; dodato?: string } | null; prijava: number | null };

let stanje: Stanje = { korpa: null, prijava: null };
let brojac = 0;
const slusaoci = new Set<() => void>();
const postavi = (s: Partial<Stanje>) => {
  stanje = { ...stanje, ...s };
  slusaoci.forEach((l) => l());
};

/** dodato: kratak opis dodate stavke za zelenu poruku na vrhu ("Sklopive kutije, Siva"). */
export const otvoriKorpu = (dodato?: string) => postavi({ korpa: { br: ++brojac, dodato } });
export const zatvoriKorpu = () => postavi({ korpa: null });
export const otvoriPrijavu = () => postavi({ prijava: ++brojac });
export const zatvoriPrijavu = () => postavi({ prijava: null });

export const useSlojevi = () =>
  useSyncExternalStore(
    (l) => {
      slusaoci.add(l);
      return () => slusaoci.delete(l);
    },
    () => stanje,
    () => stanje,
  );
