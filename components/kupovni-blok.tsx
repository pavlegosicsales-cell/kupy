"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Banknote, Box, ChevronRight, FileText, Package, Truck } from "lucide-react";
import { Cena, StaraCena } from "@/components/cena";
import { dugme, link } from "@/components/dugme";
import { Harmonika } from "@/components/harmonika";
import { Kolicina } from "@/components/kolicina";
import { Varijante } from "@/components/varijante";
import { dodajUKorpu } from "@/lib/korpa";
import { letiUKorpu } from "@/lib/leti-u-korpu";
import { rsd } from "@/lib/pregled";
import { kljucStavke, podrazumevaneOpcije, popust, type Proizvod } from "@/lib/proizvodi";
import { otvoriKorpu } from "@/lib/slojevi";
import { cn } from "@/lib/utils";

/*
 * Kupovni blok (OneThing "Buy - Section"): slika 590×590 na #F7F7F7 radius 25 sa brojačem "/ 01",
 * desno: etiketa zalihe, naslov, cena sa precrtanom, opis, birač opcija (siva kartica, izabrano belo),
 * količina + crna pilula pune širine, red tri prednosti sa ikonicama, harmonika detalja.
 * Na stranici proizvoda (lepljivaTraka) na telefonu se dole zalepi traka sa cenom i dugmetom.
 */
export function KupovniBlok({ p, naslov = "h1", lepljivaTraka, linkNaDetalje }: { p: Proizvod; naslov?: "h1" | "h2"; lepljivaTraka?: boolean; linkNaDetalje?: boolean }) {
  const [izabrano, setIzabrano] = useState(() => podrazumevaneOpcije(p));
  const [kolicina, setKolicina] = useState(1);
  const [dodato, setDodato] = useState(false);
  const [trakaVidljiva, setTrakaVidljiva] = useState(false);
  const glavno = useRef<HTMLDivElement>(null);
  const slika = useRef<HTMLDivElement>(null);
  const pct = popust(p);
  const Naslov = naslov;

  useEffect(() => {
    const el = glavno.current;
    if (!el || !lepljivaTraka) return;
    // koren produžen nadole: "seče se" dok je dugme ispod vrha ekrana, pa i skok skrola okine promenu
    const io = new IntersectionObserver(([e]) => setTrakaVidljiva(!e.isIntersecting), { rootMargin: "0px 0px 100000px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [lepljivaTraka]);

  const dodaj = () => {
    if (dodato) return;
    setDodato(true);
    const kljuc = kljucStavke(p, izabrano);
    const kol = kolicina;
    const opis = [p.naziv, ...Object.values(izabrano)].join(", ");
    letiUKorpu(slika.current, p.slika, () => {
      dodajUKorpu(kljuc, kol);
      otvoriKorpu(opis);
      setTimeout(() => setDodato(false), 1500);
    });
  };
  const natpis = dodato ? "Dodato u korpu" : <>Dodaj u korpu · {rsd(p.cena * kolicina)}</>;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-[60px] lg:grid-cols-[590px_minmax(0,1fr)] lg:gap-[85px]">
      <div>
        <div className="md:sticky md:top-[130px]">
          <div ref={slika} className="relative aspect-square overflow-hidden rounded-[25px] bg-surface-subtle">
            <Image
              src={p.slika}
              alt={p.naziv}
              fill
              priority={naslov === "h1"}
              unoptimized={p.slika.endsWith(".svg")}
              sizes="(min-width: 1024px) 590px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
              style={p.fokus ? { objectPosition: p.fokus } : undefined}
            />
            {pct > 0 && <span className="absolute left-5 top-5 rounded-full bg-deal px-3 py-1.5 text-[13px] font-semibold text-white tabular-nums">−{pct}%</span>}
            {p.primer && <span className="absolute bottom-5 right-5 rounded-full bg-white/85 px-3 py-1 text-[12px] font-medium text-ink-muted">Primer</span>}
          </div>
          <div className="mt-4 flex items-center gap-3 text-[12px] text-ink-muted tabular-nums">
            <span className="h-[3px] flex-1 rounded-full bg-ink/70" />
            <span>/ 01</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <p className="flex items-center gap-2 text-[14px] text-ink-secondary">
          <span className="size-3 rounded-full bg-success" aria-hidden="true" />
          Na stanju u Srbiji · stiže za 1–2 dana
        </p>
        <Naslov className="mt-3 text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">{p.naziv}</Naslov>
        <div className="mt-4 flex items-baseline gap-3">
          <Cena iznos={p.cena} className="!text-[24px] md:!text-[28px]" />
          {p.staraCena && <StaraCena iznos={p.staraCena} className="!text-[16px]" />}
          {p.staraCena && <span className="text-[14px] font-medium text-accent">Ušteda {rsd(p.staraCena - p.cena)}</span>}
        </div>
        <p className="mt-1 text-[13px] text-ink-muted">Konačna cena sa PDV-om, bez carine</p>
        <p className="mt-5 text-[16px] leading-[1.5] text-ink-secondary">{p.opis}</p>

        {(p.opcije ?? []).map((o) => (
          <Varijante key={o.naziv} o={o} vrednost={izabrano[o.naziv]} promeni={(v) => setIzabrano((s) => ({ ...s, [o.naziv]: v }))} className="mt-6" />
        ))}

        <div ref={glavno} className="mt-6 flex gap-2.5">
          <Kolicina vrednost={kolicina} promeni={setKolicina} />
          <button type="button" onClick={dodaj} className={cn(dugme.primary, "min-w-0 flex-1 px-4", dodato && "!bg-success")}>
            <span className="truncate">{natpis}</span>
          </button>
        </div>

        <ul className="mt-2 grid grid-cols-3 divide-x divide-line py-3">
          {[
            { Ikona: Truck, t: "Stiže za 1–2 dana" },
            { Ikona: Banknote, t: "Plaćaš pouzećem" },
            { Ikona: Package, t: "Roba u Srbiji" },
          ].map(({ Ikona, t }) => (
            <li key={t} className="flex flex-col items-center gap-2 px-2 text-center text-[13px] leading-[1.3] text-ink">
              <Ikona className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>

        <Harmonika
          className="mt-4"
          stavke={[
            {
              pitanje: "Šta je u pakovanju?",
              ikona: <Box className="size-[18px] text-ink/70" strokeWidth={1.5} aria-hidden="true" />,
              odgovor: (
                <table className="w-full text-[14px]">
                  <tbody className="divide-y divide-line">
                    {p.specifikacije.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row" className="w-2/5 py-2 pr-3 text-left font-normal text-ink-muted">
                          {k}
                        </th>
                        <td className="py-2 text-ink">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ),
            },
            {
              pitanje: "Deklaracija i uputstvo",
              ikona: <FileText className="size-[18px] text-ink/70" strokeWidth={1.5} aria-hidden="true" />,
              odgovor: "Deklaracija i uputstvo na srpskom su uz svaki proizvod. Prodaje i šalje Kupy.",
            },
            {
              pitanje: "Dostava i povrat",
              ikona: <Truck className="size-[18px] text-ink/70" strokeWidth={1.5} aria-hidden="true" />,
              odgovor: "Kurir donosi za 1–2 radna dana i zove pre dostave. Plaćaš gotovinom kad paket stigne. Imaš 14 dana da odustaneš od kupovine, po Zakonu o zaštiti potrošača. Cena dostave i tačan rok slanja biće potvrđeni pre otvaranja prodavnice.",
            },
          ]}
        />

        {linkNaDetalje && (
          <Link href={`/proizvod/${p.slug}`} className={`${link} mt-5 text-[15px]`}>
            Pogledaj stranicu proizvoda
            <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        )}
      </div>

      {lepljivaTraka && (
        <div
          aria-hidden={!trakaVidljiva}
          inert={!trakaVidljiva}
          className={cn(
            "fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 bg-white/85 px-[25px] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-[10px] transition-transform duration-300 ease-out md:hidden",
            trakaVidljiva ? "translate-y-0" : "translate-y-full",
          )}
        >
          <div className="min-w-0 flex-1">
            <Cena iznos={p.cena * kolicina} />
            {p.staraCena && <StaraCena iznos={p.staraCena * kolicina} className="ml-2" />}
          </div>
          <button type="button" onClick={dodaj} className={cn(dugme.primary, "px-6", dodato && "!bg-success")}>
            {dodato ? "Dodato" : "Dodaj u korpu"}
          </button>
        </div>
      )}
    </div>
  );
}
