"use client";

import { useSyncExternalStore } from "react";
import type { Proizvod } from "@/lib/proizvodi";

/*
 * Stanje panela "Izaberi opcije": koji proizvod je otvoren i sa koje kartice (izvor),
 * da bi slika posle dodavanja mogla da odleti od kartice do korpe u zaglavlju.
 */
export type Izbor = { p: Proizvod; izvor: HTMLElement | null; br: number };

let stanje: Izbor | null = null;
let brojac = 0;
const slusaoci = new Set<() => void>();
const javi = () => slusaoci.forEach((l) => l());

export function otvoriIzbor(p: Proizvod, izvor: HTMLElement | null) {
  stanje = { p, izvor, br: ++brojac };
  javi();
}

export function ocistiIzbor() {
  stanje = null;
  javi();
}

export function useIzbor() {
  return useSyncExternalStore(
    (l) => {
      slusaoci.add(l);
      return () => slusaoci.delete(l);
    },
    () => stanje,
    () => null,
  );
}
