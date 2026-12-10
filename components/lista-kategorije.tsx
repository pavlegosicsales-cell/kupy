"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Check, ChevronDown, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { dugme } from "@/components/dugme";
import { KarticaProizvoda } from "@/components/kartica-proizvoda";
import { poljeKlase } from "@/components/polje";
import { Sloj, SlojGlava } from "@/components/sloj";
import { kategorije, nazivKategorije } from "@/lib/kategorije";
import { svi, type Proizvod } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/*
 * Lista kategorije: filteri levo 240px (primenjuju se odmah), aktivni filteri kao čipovi, sortiranje desno,
 * mreža 3 kolone. Telefon: "Filteri" otvara donji list sa "Prikaži N proizvoda"; sortiranje je select.
 * Stanje je u URL-u (?q= &kat= &od= &do= &ponuda=akcija &sort=), pa se link može poslati.
 */
const sortovi = [
  { v: "", n: "Preporučeno" },
  { v: "cena-rastuce", n: "Najniža cena" },
  { v: "cena-opadajuce", n: "Najviša cena" },
  { v: "popust", n: "Najveći popust" },
];

const bezDijakritike = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "dj");

function filtriraj(lista: Proizvod[], q: URLSearchParams, slug: string) {
  const upit = bezDijakritike(q.get("q") ?? "").trim();
  const kat = slug === "sve" ? q.getAll("kat") : [slug];
  const od = Number(q.get("od")) || 0;
  const doo = Number(q.get("do")) || Infinity;
  const akcija = q.get("ponuda") === "akcija";
  let r = lista.filter(
    (p) =>
      (!upit || bezDijakritike(`${p.naziv} ${p.kategorija}`).includes(upit)) &&
      (kat.length === 0 || kat.includes(p.kategorijaSlug)) &&
      p.cena >= od &&
      p.cena <= doo &&
      (!akcija || !!p.staraCena),
  );
  const s = q.get("sort");
  if (s === "cena-rastuce") r = [...r].sort((a, b) => a.cena - b.cena);
  if (s === "cena-opadajuce") r = [...r].sort((a, b) => b.cena - a.cena);
  if (s === "popust") r = [...r].sort((a, b) => (b.staraCena ? 1 - b.cena / b.staraCena : 0) - (a.staraCena ? 1 - a.cena / a.staraCena : 0));
  return r;
}

export function ListaKategorije({ slug, naslov }: { slug: string; naslov: string }) {
  const q = useSearchParams();
  const router = useRouter();
  const put = usePathname();
  const [list, setList] = useState<number | null>(null);

  const promeni = (izmena: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(q.toString());
    izmena(p);
    const s = p.toString();
    router.replace(s ? `${put}?${s}` : put, { scroll: false });
  };

  const rezultat = filtriraj(svi, q, slug);
  const upit = q.get("q");
  const aktivni: { oznaka: string; ukloni: () => void }[] = [
    ...(upit ? [{ oznaka: `„${upit}"`, ukloni: () => promeni((p) => p.delete("q")) }] : []),
    ...q.getAll("kat").map((k) => ({
      oznaka: nazivKategorije(k) ?? k,
      ukloni: () => promeni((p) => {
        const ost = p.getAll("kat").filter((x) => x !== k);
        p.delete("kat");
        ost.forEach((x) => p.append("kat", x));
      }),
    })),
    ...(q.get("od") || q.get("do")
      ? [{ oznaka: `${q.get("od") || 0} – ${q.get("do") || "∞"} RSD`, ukloni: () => promeni((p) => (p.delete("od"), p.delete("do"))) }]
      : []),
    ...(q.get("ponuda") === "akcija" ? [{ oznaka: "Na akciji", ukloni: () => promeni((p) => p.delete("ponuda")) }] : []),
  ];

  const filteri = <Filteri slug={slug} q={q} promeni={promeni} />;

  return (
    <main className="flex-1 pb-16 md:pb-24">
      <div className="kontejner">
        <nav aria-label="Putanja" className="py-4 md:py-6">
          <ol className="flex items-center gap-1 text-[13px] text-ink-muted">
            <li>
              <Link href="/" className="hover:text-ink hover:underline">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" strokeWidth={1.75} />
            </li>
            <li aria-current="page" className="text-ink">
              {naslov}
            </li>
          </ol>
        </nav>

        <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
          <aside className="hidden lg:block" aria-label="Filteri">
            {filteri}
          </aside>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-[36px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink md:text-[40px]">
                  {upit ? `Rezultati za „${upit}"` : naslov}
                </h1>
                <p className="mt-1.5 text-[15px] text-ink-secondary tabular-nums">{brojProizvoda(rezultat.length)}</p>
              </div>
              <label className="hidden items-center gap-2 text-[14px] text-ink-secondary lg:flex">
                Sortiraj
                <SortSelect vrednost={q.get("sort") ?? ""} promeni={(v) => promeni((p) => (v ? p.set("sort", v) : p.delete("sort")))} />
              </label>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 lg:hidden">
              <button type="button" onClick={() => setList((n) => (n ?? 0) + 1)} className={`${dugme.secondary} ${dugme.sm}`}>
                <SlidersHorizontal className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Filteri{aktivni.length > 0 && ` (${aktivni.length})`}
              </button>
              <label className="sr-only" htmlFor="sort-tel">
                Sortiraj
              </label>
              <SortSelect id="sort-tel" vrednost={q.get("sort") ?? ""} promeni={(v) => promeni((p) => (v ? p.set("sort", v) : p.delete("sort")))} />
            </div>

            {aktivni.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {aktivni.map((a) => (
                  <li key={a.oznaka}>
                    <button
                      type="button"
                      onClick={a.ukloni}
                      className="inline-flex h-8 items-center gap-1.5 rounded-full bg-accent-soft pl-3.5 pr-2.5 text-[13px] font-medium text-ink hover:bg-brand-soft"
                    >
                      {a.oznaka}
                      <X className="size-3.5" strokeWidth={2} aria-label="Ukloni filter" />
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={() => router.replace(put, { scroll: false })} className="h-8 px-2 text-[13px] font-medium text-ink underline decoration-ink/25 underline-offset-[3px] hover:decoration-ink">
                    Obriši sve
                  </button>
                </li>
              </ul>
            )}

            {rezultat.length === 0 ? (
              <div className="mt-6 rounded-[25px] bg-[linear-gradient(0deg,#def6ff_-3%,#fff_81.59%,#def6ff_105%)] px-6 py-14 text-center">
                <p className="font-display text-[25px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">{slug === "sve" || aktivni.length ? "Nema proizvoda za ove filtere" : "Ova kategorija se puni uskoro"}</p>
                <p className="mt-1 text-[15px] text-ink-muted">
                  {aktivni.length ? "Probaj sa manje filtera ili drugom rečju." : "Roba za ovu kategoriju stiže u magacin. Pogledaj ostatak ponude."}
                </p>
                <Link href="/kategorija/sve" className={`${dugme.secondary} mt-5`}>
                  Pogledaj svu ponudu
                </Link>
              </div>
            ) : (
              <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8">
                {rezultat.map((p) => (
                  <li key={p.slug}>
                    <KarticaProizvoda p={p} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <Sloj otvoren={list} naZatvoreno={() => setList(null)} naslovId="filteri-naslov">
        {(zatvori) => (
          <>
            <SlojGlava id="filteri-naslov" naslov="Filteri" zatvori={zatvori} />
            <div className="flex-1 overflow-y-auto px-5 py-4">{filteri}</div>
            <div className="shrink-0 border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
              <button type="button" onClick={() => zatvori()} className={`${dugme.primary} w-full`}>
                Prikaži {brojProizvoda(rezultat.length)}
              </button>
            </div>
          </>
        )}
      </Sloj>
    </main>
  );
}

function brojProizvoda(n: number) {
  return `${n} ${n % 10 === 1 && n % 100 !== 11 ? "proizvod" : "proizvoda"}`;
}

function SortSelect({ id, vrednost, promeni }: { id?: string; vrednost: string; promeni: (v: string) => void }) {
  return (
    <div className="relative">
      <select id={id} value={vrednost} onChange={(e) => promeni(e.target.value)} className={cn(poljeKlase, "!h-[35px] !rounded-full appearance-none pl-4 pr-9 text-[14px] font-medium lg:w-[200px]")}>
        {sortovi.map((s) => (
          <option key={s.v} value={s.v}>
            {s.n}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
    </div>
  );
}

function Cekboks({ izabran, naziv, broj, naKlik, href }: { izabran: boolean; naziv: string; broj?: number; naKlik?: () => void; href?: string }) {
  const sadrzaj = (
    <>
      <span
        aria-hidden="true"
        className={cn("grid size-5 shrink-0 place-items-center rounded-[6px] border", izabran ? "border-ink bg-ink text-white" : "border-line-strong bg-surface")}
      >
        {izabran && <Check className="size-3.5" strokeWidth={3} />}
      </span>
      <span className="flex-1 text-ink">{naziv}</span>
      {broj !== undefined && <span className="text-ink-muted tabular-nums">{broj}</span>}
    </>
  );
  const k = "flex min-h-9 w-full items-center gap-3 text-left text-[15px]";
  return href ? (
    <Link href={href} role="checkbox" aria-checked={izabran} className={k}>
      {sadrzaj}
    </Link>
  ) : (
    <button type="button" role="checkbox" aria-checked={izabran} onClick={naKlik} className={k}>
      {sadrzaj}
    </button>
  );
}

function Filteri({ slug, q, promeni }: { slug: string; q: URLSearchParams; promeni: (f: (p: URLSearchParams) => void) => void }) {
  const izabrane = q.getAll("kat");
  const naslov = "mb-2 font-display text-[18px] font-semibold tracking-[-0.02em] text-ink";
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className={naslov}>Kategorija</legend>
        {kategorije.map((k) => {
          const broj = svi.filter((p) => p.kategorijaSlug === k.slug).length;
          return slug === "sve" ? (
            <Cekboks
              key={k.slug}
              naziv={k.naziv}
              broj={broj}
              izabran={izabrane.includes(k.slug)}
              naKlik={() =>
                promeni((p) => {
                  const ost = izabrane.includes(k.slug) ? izabrane.filter((x) => x !== k.slug) : [...izabrane, k.slug];
                  p.delete("kat");
                  ost.forEach((x) => p.append("kat", x));
                })
              }
            />
          ) : (
            <Cekboks key={k.slug} naziv={k.naziv} broj={broj} izabran={k.slug === slug} href={k.slug === slug ? "/kategorija/sve" : `/kategorija/${k.slug}`} />
          );
        })}
      </fieldset>

      <fieldset>
        <legend className={naslov}>Cena (RSD)</legend>
        <div className="flex items-center gap-2">
          {(["od", "do"] as const).map((k, i) => (
            <div key={k} className="contents">
              {i === 1 && <span className="text-ink-muted">–</span>}
              <label className="sr-only" htmlFor={`cena-${k}`}>
                Cena {k}
              </label>
              <input
                id={`cena-${k}`}
                key={q.get(k) ?? ""}
                inputMode="numeric"
                placeholder={k === "od" ? "od" : "do"}
                defaultValue={q.get(k) ?? ""}
                onBlur={(e) => {
                  const v = e.target.value.replace(/\D/g, "");
                  promeni((p) => (v ? p.set(k, v) : p.delete(k)));
                }}
                onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                className={cn(poljeKlase, "!h-10 min-w-0 flex-1 px-3 text-[15px] tabular-nums")}
              />
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={naslov}>Ponuda</legend>
        <Cekboks
          naziv="Na akciji"
          broj={svi.filter((p) => p.staraCena && (slug === "sve" || p.kategorijaSlug === slug)).length}
          izabran={q.get("ponuda") === "akcija"}
          naKlik={() => promeni((p) => (q.get("ponuda") === "akcija" ? p.delete("ponuda") : p.set("ponuda", "akcija")))}
        />
      </fieldset>
    </div>
  );
}
