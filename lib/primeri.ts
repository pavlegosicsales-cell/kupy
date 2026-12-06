/*
 * PRIMERI PROIZVODA: izmišljeni nazivi i cene dok partner ne pošalje pravu robu.
 * Fotografije su sa otvorenih kolekcija (autori i licence: public/primeri/credits.json).
 */
export type Proizvod = {
  slug: string;
  naziv: string;
  cena: number;
  staraCena?: number;
  slika: string;
};

export const istaknuti: Proizvod[] = [
  { slug: "bezicne-slusalice", naziv: "Bežične slušalice sa mikrofonom, 30 h baterije", cena: 2490, staraCena: 3290, slika: "/primeri/slusalice.webp" },
  { slug: "sukulent-u-saksiji", naziv: "Sukulent u beloj keramičkoj saksiji", cena: 890, slika: "/primeri/sukulent.jpg" },
  { slug: "suncane-naocare", naziv: "Okrugle sunčane naočare sa UV400 zaštitom", cena: 1290, staraCena: 1790, slika: "/primeri/naocare.webp" },
  { slug: "prostirka-za-jogu", naziv: "Prostirka za jogu, 6 mm, protiv klizanja", cena: 1990, slika: "/primeri/joga.webp" },
];

export const rsd = (n: number) => `${n.toLocaleString("sr-RS")} RSD`;
export const popust = (p: Proizvod) =>
  p.staraCena ? Math.round((1 - p.cena / p.staraCena) * 100) : 0;
