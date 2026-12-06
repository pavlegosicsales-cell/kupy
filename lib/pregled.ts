import { nadjiProizvod, type Proizvod } from "@/lib/proizvodi";

/*
 * Račun korpe. DOSTAVA je NACRT (open_decisions_for_pavle: cena dostave i prag besplatne dostave
 * nisu potvrđeni); broj iz dizajn sistema.
 */
export const DOSTAVA = 350;

export type Red = { kljuc: string; p: Proizvod; vrednosti: string[]; opisVarijante: string; kolicina: number };

/** Iz ključa "slug|v1|v2" pravi red sa proizvodom i opisom varijante ("Boja: Teget · Veličina: M"). */
export function redIzKljuca(kljuc: string, kolicina = 1): Red | null {
  const [slug, ...vrednosti] = kljuc.split("|");
  const p = nadjiProizvod(slug);
  if (!p) return null;
  const opisVarijante = (p.opcije ?? []).map((o, i) => `${o.naziv}: ${vrednosti[i]}`).join(" · ");
  return { kljuc, p, vrednosti, opisVarijante, kolicina };
}

export function redovi(stavke: Record<string, number>): Red[] {
  return Object.entries(stavke)
    .map(([k, n]) => redIzKljuca(k, n))
    .filter((r): r is Red => r !== null);
}

export function zbir(r: Red[]) {
  const komada = r.reduce((a, x) => a + x.kolicina, 0);
  const proizvodi = r.reduce((a, x) => a + x.p.cena * x.kolicina, 0);
  const bezPopusta = r.reduce((a, x) => a + (x.p.staraCena ?? x.p.cena) * x.kolicina, 0);
  const dostava = komada > 0 ? DOSTAVA : 0;
  return { komada, proizvodi, bezPopusta, popust: bezPopusta - proizvodi, dostava, ukupno: proizvodi + dostava };
}

export const rsd = (n: number) => `${n.toLocaleString("sr-RS", { maximumFractionDigits: 0 })} RSD`;
