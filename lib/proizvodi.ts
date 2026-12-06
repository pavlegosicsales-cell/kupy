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
  kategorijaSlug: KategorijaSlug;
  /** kratak opis za stranicu proizvoda (primer) */
  opis: string;
  /** tabela specifikacija: [naziv, vrednost] */
  specifikacije: [string, string][];
  cena: number;
  staraCena?: number;
  slika: string;
  /** tačka fokusa kad se slika seče na kvadrat (CSS object-position) */
  fokus?: string;
  /** neutralna ilustracija umesto fotke (fotka je imala tuđi brend); na slici piše "Primer" */
  primer?: boolean;
  opcije?: Opcija[];
};

import type { KategorijaSlug } from "@/lib/kategorije";

const s = (slug: string) => `/proizvodi/${slug}.jpg`;

export const uTrendu: Proizvod[] = [
  {
    slug: "staklene-posude", naziv: "Staklene tegle za hranu sa poklopcima", kategorija: "Kuhinja i dom",
    kategorijaSlug: "kuhinja-i-dom",
    opis: "Debelo borosilikatno staklo i hermetički poklopac sa silikonskom gumicom. Hrana ostaje sveža duže, a tegle ne upijaju miris. Mogu u frižider, zamrzivač i mašinu za sudove.",
    specifikacije: [["Materijal", "Borosilikatno staklo, bambus, silikon"], ["Zapremina", "750 ml po tegli"], ["U pakovanju", "5 ili 10 tegli sa poklopcem"], ["Mašina za sudove", "Da (bez poklopca)"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 1890, staraCena: 2490, slika: s("staklene-posude"),
    opcije: [{ naziv: "Pakovanje", vrednosti: [{ oznaka: "5 kom" }, { oznaka: "10 kom", nemaNaStanju: true }] }],
  },
  {
    slug: "kutije-za-odlaganje", naziv: "Sklopive kutije za odlaganje, set od 3", kategorija: "Organizacija prostora",
    kategorijaSlug: "organizacija",
    opis: "Platnene kutije sa ojačanim stranicama i ručkicom spreda. Kad ne trebaju, sklope se na debljinu knjige. Za ormar, police i dečju sobu.",
    specifikacije: [["Materijal", "Netkani tekstil, karton"], ["Mere", "40 × 30 × 25 cm"], ["U pakovanju", "3 kutije"], ["Sklopive", "Da"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 1290, slika: s("kutije-za-odlaganje"), fokus: "30% 50%",
    opcije: [{ naziv: "Boja", vrednosti: [{ oznaka: "Bež", boja: "#d8c6a8" }, { oznaka: "Siva", boja: "#9ca1aa" }, { oznaka: "Bela", boja: "#ffffff" }] }],
  },
  {
    slug: "busilica-odvijac", naziv: "Akumulatorska bušilica-odvijač 12 V, 2 baterije", kategorija: "Alat i auto oprema",
    kategorijaSlug: "alat-i-auto",
    opis: "Lagana bušilica-odvijač za kuću: kačenje polica, sklapanje nameštaja, bušenje drveta i lima. Dve baterije, pa jedna radi dok se druga puni.",
    specifikacije: [["Napon", "12 V"], ["Baterije", "2 × 1,5 Ah, litijum-jonske"], ["Obrtni moment", "do 25 Nm"], ["U pakovanju", "Bušilica, 2 baterije, punjač, kofer"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 4990, staraCena: 6490, slika: "/ilustracije/busilica-odvijac.svg", primer: true,
  },
  {
    slug: "prostirka-za-jogu", naziv: "Prostirka za jogu 6 mm, protiv klizanja", kategorija: "Sport i rekreacija",
    kategorijaSlug: "sport",
    opis: "Prostirka debljine 6 mm koja ne klizi ni na pločicama. Meka za kolena, a dovoljno čvrsta za ravnotežu. Uz nju ide traka za nošenje.",
    specifikacije: [["Debljina", "6 mm"], ["Mere", "183 × 61 cm"], ["Materijal", "TPE"], ["U pakovanju", "Prostirka i traka za nošenje"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 1590, slika: s("prostirka-za-jogu"), fokus: "50% 70%",
    opcije: [{ naziv: "Boja", vrednosti: [{ oznaka: "Crna", boja: "#1d1f24" }, { oznaka: "Teget", boja: "#1e2a5a" }, { oznaka: "Zelena", boja: "#5d7f5c" }, { oznaka: "Lila", boja: "#b9a3d6", nemaNaStanju: true }] }],
  },
  {
    slug: "drvene-kocke", naziv: "Drvene kocke za decu, 50 komada, CE", kategorija: "Igračke",
    kategorijaSlug: "igracke",
    opis: "Pedeset drvenih kocki sa slovima i brojevima, obojenih bojama na vodenoj bazi. Ivice su zaobljene. CE oznaka, za decu od 3 godine.",
    specifikacije: [["Komada", "50"], ["Materijal", "Bukva, boje na vodenoj bazi"], ["Uzrast", "3+ godine"], ["Oznaka", "CE"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 1490, staraCena: 1990, slika: s("drvene-kocke"),
  },
  {
    slug: "bezicne-bubice", naziv: "Bežične bubice sa futrolom, 30 h baterije", kategorija: "Telefon i oprema",
    kategorijaSlug: "telefon-i-oprema",
    opis: "Bežične slušalice sa futrolom koja ih puni. Bluetooth 5.3, mikrofon za razgovore i do 30 sati slušanja uz futrolu.",
    specifikacije: [["Bluetooth", "5.3"], ["Baterija", "do 30 h sa futrolom"], ["Punjenje", "USB-C"], ["U pakovanju", "Slušalice, futrola, kabl"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 2490, staraCena: 3290, slika: "/ilustracije/bezicne-bubice.svg", primer: true,
    opcije: [{ naziv: "Boja", vrednosti: [{ oznaka: "Bela", boja: "#ffffff" }, { oznaka: "Crna", boja: "#1d1f24" }] }],
  },
  {
    slug: "krevet-za-macke", naziv: "Mekani krevet za mačke i male pse", kategorija: "Kućni ljubimci",
    kategorijaSlug: "ljubimci",
    opis: "Okrugao krevet od mekog plišanog materijala, sa uzdignutom ivicom za oslonac glave. Može da se pere u mašini na 30 °C.",
    specifikacije: [["Materijal", "Pliš, punjenje od vlakana"], ["Veličine", "S 40 cm, M 50 cm, L 60 cm"], ["Pranje", "Mašina, 30 °C"], ["Za", "Mačke i male pse"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 2190, slika: s("krevet-za-macke"),
    opcije: [{ naziv: "Veličina", vrednosti: [{ oznaka: "S · 40 cm" }, { oznaka: "M · 50 cm" }, { oznaka: "L · 60 cm", nemaNaStanju: true }] }],
  },
  {
    slug: "led-lampice", naziv: "LED lampice za jelku, toplo bela", kategorija: "Sezonska roba",
    kategorijaSlug: "sezonska-roba",
    opis: "Toplo bele LED lampice na tankoj žici koja se lako oblikuje oko jelke ili police. Rade na baterije, pa ne treba utičnica.",
    specifikacije: [["Boja svetla", "Toplo bela"], ["Napajanje", "3 × AA baterije (nisu u pakovanju)"], ["Dužine", "5, 10 ili 20 m"], ["Režimi", "Stalno i treperenje"], ["Poreklo", "Kina, uvoznik Kupy"]],
    cena: 790, staraCena: 1090, slika: s("led-lampice"), fokus: "60% 50%",
    opcije: [{ naziv: "Dužina", vrednosti: [{ oznaka: "5 m" }, { oznaka: "10 m" }, { oznaka: "20 m" }] }],
  },
];

export const popust = (p: Proizvod) =>
  p.staraCena ? Math.round((1 - p.cena / p.staraCena) * 100) : 0;

/** Svi proizvodi (za sada isti primeri kao u traci). */
export const svi: Proizvod[] = uTrendu;

export const nadjiProizvod = (slug: string) => svi.find((p) => p.slug === slug);

/** Slični: prvo ista kategorija, pa ostali, bez samog proizvoda. */
export function slicni(p: Proizvod, n = 4) {
  const ostali = svi.filter((x) => x.slug !== p.slug);
  return [...ostali.filter((x) => x.kategorijaSlug === p.kategorijaSlug), ...ostali.filter((x) => x.kategorijaSlug !== p.kategorijaSlug)].slice(0, n);
}

/** Podrazumevani izbor: prva vrednost koje ima na stanju, za svaku opciju. */
export function podrazumevaneOpcije(p: Proizvod): Record<string, string> {
  return Object.fromEntries((p.opcije ?? []).map((o) => [o.naziv, (o.vrednosti.find((v) => !v.nemaNaStanju) ?? o.vrednosti[0]).oznaka]));
}

/** Ključ stavke u korpi: slug|vrednost1|vrednost2 (redom opcija). */
export const kljucStavke = (p: Proizvod, izabrano: Record<string, string>) =>
  [p.slug, ...(p.opcije ?? []).map((o) => izabrano[o.naziv])].join("|");
