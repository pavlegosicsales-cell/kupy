/*
 * PRIMERI PROIZVODA za traku "Proizvodi u trendu": izmišljeni nazivi, cene i opcije, po jedan iz svake
 * planirane kategorije za start (kontekst/kupy-profil-proizvoda.json, product_categories.launch).
 * Slike: public/proizvodi/<slug>.jpg (Unsplash, privremeno, dok ne slikamo pravu robu).
 * Bušilica i slušalice: ilustracije iz dizajn sistema (public/ilustracije), jer su fotke nosile tuđi brend.
 */
export type Vrednost = {
  oznaka: string;
  /** boja uzorka (samo za opciju "Boja") */
  boja?: string;
  nemaNaStanju?: boolean;
};

export type Opcija = {
  naziv: string; // "Boja", "Veličina", "Dužina"...
  vrednosti: Vrednost[];
};

export type Proizvod = {
  slug: string;
  naziv: string;
  kategorija: string;
  cena: number;
  staraCena?: number;
  slika: string;
  /** tačka fokusa kad se slika seče na kvadrat (CSS object-position) */
  fokus?: string;
  /** neutralna ilustracija umesto fotke (fotka je imala tuđi brend); na slici piše "Primer" */
  primer?: boolean;
  opcije?: Opcija[];
};

const s = (slug: string) => `/proizvodi/${slug}.jpg`;

export const uTrendu: Proizvod[] = [
  {
    slug: "staklene-posude", naziv: "Staklene tegle za hranu sa poklopcima", kategorija: "Kuhinja i dom",
    cena: 1890, staraCena: 2490, slika: s("staklene-posude"),
    opcije: [{ naziv: "Pakovanje", vrednosti: [{ oznaka: "5 kom" }, { oznaka: "10 kom", nemaNaStanju: true }] }],
  },
  {
    slug: "kutije-za-odlaganje", naziv: "Sklopive kutije za odlaganje, set od 3", kategorija: "Organizacija prostora",
    cena: 1290, slika: s("kutije-za-odlaganje"), fokus: "30% 50%",
    opcije: [{ naziv: "Boja", vrednosti: [{ oznaka: "Bež", boja: "#d8c6a8" }, { oznaka: "Siva", boja: "#9ca1aa" }, { oznaka: "Bela", boja: "#ffffff" }] }],
  },
  {
    slug: "busilica-odvijac", naziv: "Akumulatorska bušilica-odvijač 12 V, 2 baterije", kategorija: "Alat i auto oprema",
    cena: 4990, staraCena: 6490, slika: "/ilustracije/busilica-odvijac.svg", primer: true,
  },
  {
    slug: "prostirka-za-jogu", naziv: "Prostirka za jogu 6 mm, protiv klizanja", kategorija: "Sport i rekreacija",
    cena: 1590, slika: s("prostirka-za-jogu"), fokus: "50% 70%",
    opcije: [{ naziv: "Boja", vrednosti: [{ oznaka: "Crna", boja: "#1d1f24" }, { oznaka: "Teget", boja: "#1e2a5a" }, { oznaka: "Zelena", boja: "#5d7f5c" }, { oznaka: "Lila", boja: "#b9a3d6", nemaNaStanju: true }] }],
  },
  {
    slug: "drvene-kocke", naziv: "Drvene kocke za decu, 50 komada, CE", kategorija: "Igračke",
    cena: 1490, staraCena: 1990, slika: s("drvene-kocke"),
  },
  {
    slug: "bezicne-bubice", naziv: "Bežične bubice sa futrolom, 30 h baterije", kategorija: "Telefon i oprema",
    cena: 2490, staraCena: 3290, slika: "/ilustracije/bezicne-bubice.svg", primer: true,
    opcije: [{ naziv: "Boja", vrednosti: [{ oznaka: "Bela", boja: "#ffffff" }, { oznaka: "Crna", boja: "#1d1f24" }] }],
  },
  {
    slug: "krevet-za-macke", naziv: "Mekani krevet za mačke i male pse", kategorija: "Kućni ljubimci",
    cena: 2190, slika: s("krevet-za-macke"),
    opcije: [{ naziv: "Veličina", vrednosti: [{ oznaka: "S · 40 cm" }, { oznaka: "M · 50 cm" }, { oznaka: "L · 60 cm", nemaNaStanju: true }] }],
  },
  {
    slug: "led-lampice", naziv: "LED lampice za jelku, toplo bela", kategorija: "Sezonska roba",
    cena: 790, staraCena: 1090, slika: s("led-lampice"), fokus: "60% 50%",
    opcije: [{ naziv: "Dužina", vrednosti: [{ oznaka: "5 m" }, { oznaka: "10 m" }, { oznaka: "20 m" }] }],
  },
];

export const popust = (p: Proizvod) =>
  p.staraCena ? Math.round((1 - p.cena / p.staraCena) * 100) : 0;
