"use client";

import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { Cena, CenaRed } from "@/components/cena";
import { dugme } from "@/components/dugme";
import { SlikaProizvoda } from "@/components/slika-proizvoda";
import { Sloj, SlojGlava, type Zatvori } from "@/components/sloj";
import { otvoriIzbor } from "@/lib/izbor";
import { dodajUKorpu, useKorpa } from "@/lib/korpa";
import { redovi, rsd, zbir } from "@/lib/pregled";
import { kljucStavke, podrazumevaneOpcije, svi } from "@/lib/proizvodi";
import { useSlojevi, zatvoriKorpu } from "@/lib/slojevi";

/*
 * Bočna korpa (Kupy CartDrawer): otvara se posle "Dodaj u korpu" i na klik na Korpu.
 * Zelena poruka sa dodatom stavkom, lista, "Često se kupuje uz ovo" (najviše 2),
 * dno: Proizvodi, Dostava, Ukupno 24px 800, "Nastavi na porudžbinu" i "Vidi korpu".
 */
export function BocnaKorpa() {
  const { korpa } = useSlojevi();
  return (
    <Sloj otvoren={korpa?.br ?? null} naZatvoreno={zatvoriKorpu} naslovId="korpa-naslov">
      {(zatvori) => <Sadrzaj dodato={korpa?.dodato} zatvori={zatvori} />}
    </Sloj>
  );
}

function Sadrzaj({ dodato, zatvori }: { dodato?: string; zatvori: Zatvori }) {
  const r = redovi(useKorpa());
  const z = zbir(r);
  const uKorpi = new Set(r.map((x) => x.p.slug));
  const predlozi = svi.filter((p) => !uKorpi.has(p.slug)).slice(0, 2);

  return (
    <>
      <SlojGlava
        id="korpa-naslov"
        naslov={
          <>
            Korpa <span className="font-medium text-ink-muted tabular-nums">({z.komada})</span>
          </>
        }
        zatvori={zatvori}
      />

      <div className="flex-1 overflow-y-auto px-5 py-4 md:px-6">
        {dodato && (
          <p className="mb-4 flex items-start gap-2 rounded-[12px] bg-success-soft px-3 py-2.5 text-[14px] leading-5 text-success" role="status">
            <Check className="mt-px size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>
              <strong className="font-semibold">Dodato u korpu.</strong> <span className="text-ink-secondary">{dodato}</span>
            </span>
          </p>
        )}

        {r.length === 0 ? (
          <div className="py-10 text-center">
            <p className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">Korpa je prazna</p>
            <p className="mt-1 text-[14px] text-ink-muted">Dodaj nešto iz ponude i pojaviće se ovde.</p>
            <button type="button" onClick={() => zatvori()} className={`${dugme.secondary} mt-5`}>
              Pogledaj ponudu
            </button>
          </div>
        ) : (
          <ul className="space-y-2 rounded-[15px] bg-surface-subtle p-2">
            {r.map((x) => (
              <li key={x.kljuc} className="flex gap-3 rounded-[12px] bg-surface p-2.5">
                <Link href={`/proizvod/${x.p.slug}`} onClick={() => zatvori()} className="shrink-0">
                  <SlikaProizvoda p={x.p} velicina="size-16" sizes="64px" />
                </Link>
                <div className="min-w-0">
                  <Link href={`/proizvod/${x.p.slug}`} onClick={() => zatvori()} className="line-clamp-2 text-[14px] leading-5 font-medium text-ink hover:underline">
                    {x.p.naziv}
                  </Link>
                  <p className="mt-0.5 text-[13px] leading-[18px] text-ink-muted">
                    {[...x.vrednosti, `Količina ${x.kolicina}`].join(" · ")}
                  </p>
                  <CenaRed iznos={x.p.cena * x.kolicina} stara={x.p.staraCena ? x.p.staraCena * x.kolicina : undefined} className="mt-0.5" />
                </div>
              </li>
            ))}
          </ul>
        )}

        {r.length > 0 && predlozi.length > 0 && (
          <section className="mt-6" aria-labelledby="uz-ovo">
            <h3 id="uz-ovo" className="text-[18px] leading-6 font-semibold text-ink">
              Često se kupuje uz ovo
            </h3>
            <ul className="mt-3 space-y-3">
              {predlozi.map((p) => (
                <li key={p.slug} className="flex items-center gap-3">
                  <SlikaProizvoda p={p} velicina="size-12" sizes="48px" />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-[14px] leading-5 text-ink">{p.naziv}</p>
                    <Cena iznos={p.cena} className="!text-[15px] !leading-5" />
                  </div>
                  <button
                    type="button"
                    aria-label={`Dodaj u korpu: ${p.naziv}`}
                    onClick={() => (p.opcije?.length ? zatvori(() => otvoriIzbor(p, null)) : dodajUKorpu(kljucStavke(p, podrazumevaneOpcije(p))))}
                    className="grid size-[30px] shrink-0 place-items-center rounded-full bg-ink text-white transition-[transform,background-color] duration-150 ease-out hover:bg-brand active:scale-[0.94]"
                  >
                    <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {r.length > 0 && (
        <div className="shrink-0 space-y-3 border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 md:px-6 md:pb-6">
          <dl className="space-y-1.5 text-[14px] leading-5">
            <div className="flex justify-between text-ink-secondary">
              <dt>Proizvodi</dt>
              <dd className="tabular-nums text-ink">{rsd(z.proizvodi)}</dd>
            </div>
            <div className="flex justify-between text-ink-secondary">
              <dt>Dostava</dt>
              <dd className="tabular-nums text-ink">{rsd(z.dostava)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-3">
              <dt className="text-[16px] font-semibold text-ink">Ukupno</dt>
              <dd className="font-display text-[25px] leading-[30px] font-semibold tracking-[-0.02em] text-ink tabular-nums">{rsd(z.ukupno)}</dd>
            </div>
          </dl>
          <Link href="/porudzbina" onClick={() => zatvori()} className={`${dugme.primary} w-full`}>
            Nastavi na porudžbinu
          </Link>
          <Link href="/korpa" onClick={() => zatvori()} className={`${dugme.secondary} w-full`}>
            Vidi korpu
          </Link>
        </div>
      )}
    </>
  );
}
