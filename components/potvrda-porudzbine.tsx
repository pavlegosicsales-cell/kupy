"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Banknote, Check, Package, Truck } from "lucide-react";
import { dugme } from "@/components/dugme";
import { SlikaProizvoda } from "@/components/slika-proizvoda";
import { procitajPorudzbinu, type Porudzbina } from "@/lib/porudzbina";
import { redovi, rsd } from "@/lib/pregled";

/*
 * Porudžbina primljena (Kupy OrderConfirmation): mirna potvrda, broj, tri koraka, iznos za kurira brojem.
 * Bez konfeta. "Prati porudžbinu" čeka backend, pa je jedino dugme "Nastavi kupovinu".
 */
let kes: Porudzbina | null | undefined;
const citaj = () => (kes === undefined ? (kes = procitajPorudzbinu()) : kes);

export function PotvrdaPorudzbine() {
  const p = useSyncExternalStore(
    () => () => {},
    citaj,
    () => undefined,
  );
  if (p === undefined) return <main className="min-h-[60vh] flex-1" aria-busy="true" />;
  if (!p)
    return (
      <main className="mx-auto w-full max-w-[560px] flex-1 px-4 py-16 text-center">
        <h1 className="text-[36px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink">Nema skorašnje porudžbine</h1>
        <Link href="/" className={`${dugme.primary} mt-6`}>
          Na početnu
        </Link>
      </main>
    );

  const r = redovi(p.stavke);
  const koraci = [
    { ikona: Package, naslov: "Pakujemo u magacinu u Srbiji", tekst: "Proveravamo i pakujemo svaku stavku." },
    { ikona: Truck, naslov: "Kurir donosi za 1–2 radna dana", tekst: `Pre dostave zove na +381 ${p.telefon.slice(0, 2)} ${p.telefon.slice(2, 5)} ${p.telefon.slice(5)}.` },
    { ikona: Banknote, naslov: `Plaćaš kuriru ${rsd(p.ukupno)}`, tekst: "Gotovinom, kad paket stigne. Ništa više." },
  ];

  return (
    <main className="flex-1 bg-[linear-gradient(0deg,#fff_60%,#def6ff_100%)] px-[25px] pb-16 pt-12 md:pt-20"><div className="mx-auto w-full max-w-[640px]">
      <div className="text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-ink">
          <Check className="size-8 text-white" strokeWidth={2.25} aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-[36px] leading-[1.15] font-bold tracking-[-0.03em] text-ink md:text-[54px]">Hvala, {p.ime}! Porudžbina je primljena.</h1>
        <p className="mt-3 text-[16px] text-ink-secondary">
          Broj porudžbine <strong className="font-semibold text-ink tabular-nums">{p.broj}</strong>
        </p>
      </div>

      <ol className="mt-10 space-y-2.5 rounded-[15px] bg-surface-subtle p-2.5">
        {koraci.map(({ ikona: Ikona, naslov, tekst }) => (
          <li key={naslov} className="flex items-start gap-3 rounded-[12px] bg-surface p-[15px]">
            <Ikona className="mt-0.5 size-5 shrink-0 text-ink" strokeWidth={1.75} aria-hidden="true" />
            <div>
              <p className="text-[15px] leading-[22px] font-semibold text-ink">{naslov}</p>
              <p className="text-[14px] leading-5 text-ink-muted">{tekst}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 rounded-[25px] bg-surface-subtle p-5 md:p-[30px]">
        <ul className="space-y-3">
          {r.map((x) => (
            <li key={x.kljuc} className="flex items-center gap-3">
              <SlikaProizvoda p={x.p} velicina="size-12" sizes="48px" />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-[14px] text-ink">{x.p.naziv}</p>
                <p className="text-[13px] text-ink-muted">{[...x.vrednosti, `${x.kolicina} kom`].join(" · ")}</p>
              </div>
              <span className="text-[14px] font-semibold text-ink tabular-nums">{rsd(x.p.cena * x.kolicina)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-baseline justify-between border-t border-white pt-4">
          <span className="text-[16px] font-semibold text-ink">Ukupno sa dostavom</span>
          <span className="font-display text-[25px] font-semibold tracking-[-0.02em] text-ink tabular-nums">{rsd(p.ukupno)}</span>
        </div>
        <p className="mt-1 text-[13px] text-ink-muted">
          Dostava: {p.ulica}, {p.postanski} {p.grad.trim()}
        </p>
      </div>

      <Link href="/" className={`${dugme.primary} mt-6 w-full`}>
        Nastavi kupovinu
      </Link>
      <p className="mt-4 text-center text-[14px] text-ink-muted">Pitanje? Piši nam na Viber ili pozovi, radnim danima.</p>
      </div>
    </main>
  );
}
