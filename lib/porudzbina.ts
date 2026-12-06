"use client";

/*
 * Porudžbina bez backenda: čuva se u pregledaču da bi strana "Porudžbina primljena" imala šta da pokaže.
 * NIŠTA SE NE ŠALJE prodavcu. Pravo slanje (Apps Script, baza ili e-mail) dolazi kad Pavle izabere.
 */
export type Porudzbina = {
  broj: string;
  ime: string;
  prezime: string;
  telefon: string;
  ulica: string;
  grad: string;
  postanski: string;
  napomena?: string;
  email?: string;
  viber: boolean;
  placanje: "pouzece";
  stavke: Record<string, number>;
  ukupno: number;
  vreme: string;
};

const KLJUC = "kupy-poslednja-porudzbina";

export const noviBroj = () => `KP-${Math.floor(10000 + Math.random() * 90000)}`;

export function sacuvajPorudzbinu(p: Porudzbina) {
  try {
    localStorage.setItem(KLJUC, JSON.stringify(p));
  } catch {}
}

export function procitajPorudzbinu(): Porudzbina | null {
  try {
    return JSON.parse(localStorage.getItem(KLJUC) || "null") as Porudzbina | null;
  } catch {
    return null;
  }
}
