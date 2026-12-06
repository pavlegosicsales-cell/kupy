/*
 * Kategorije za start (kontekst/kupy-profil-proizvoda.json, product_categories.launch; pretpostavka dok
 * partner ne potvrdi). Kratki nazivi su za čipove i filtere.
 */
export const kategorije = [
  { slug: "kuhinja-i-dom", naziv: "Kuhinja i dom" },
  { slug: "organizacija", naziv: "Organizacija" },
  { slug: "alat-i-auto", naziv: "Alat i auto" },
  { slug: "sport", naziv: "Sport" },
  { slug: "igracke", naziv: "Igračke" },
  { slug: "telefon-i-oprema", naziv: "Telefon i oprema" },
  { slug: "ljubimci", naziv: "Ljubimci" },
  { slug: "sezonska-roba", naziv: "Sezonska roba" },
] as const;

export type KategorijaSlug = (typeof kategorije)[number]["slug"];

export const nazivKategorije = (slug: string) => kategorije.find((k) => k.slug === slug)?.naziv;
