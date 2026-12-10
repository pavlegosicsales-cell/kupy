"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CenaRed, RokIsporuke } from "@/components/cena";
import { dugme } from "@/components/dugme";
import { KarticaProizvoda } from "@/components/kartica-proizvoda";
import { Kolicina } from "@/components/kolicina";
import { PregledPorudzbine } from "@/components/pregled-porudzbine";
import { SlikaProizvoda } from "@/components/slika-proizvoda";
import { useHidratisano } from "@/lib/hidratisano";
import { postaviKolicinu, sacuvajZaKasnije, ukloniIzKorpe, useKorpa, useSacuvano, vratiUKorpu } from "@/lib/korpa";
import { redIzKljuca, redovi, rsd, zbir, type Red } from "@/lib/pregled";
import { svi } from "@/lib/proizvodi";

/*
 * Stranica korpe (Kupy CartPage): stavke levo bez kartica (linije line), pregled desno 380px zalepljen,
 * "Možda ti treba i ovo" ispod. Telefon: pregled ispod stavki, dugme sa ukupnim iznosom zalepljeno dole.
 */
const tekstDugme = "text-[14px] font-medium text-ink-secondary underline-offset-[3px] hover:text-ink hover:underline";

export function StranaKorpe() {
  const hidratisano = useHidratisano();
  const r = redovi(useKorpa());
  const sacuvano = useSacuvano()
    .map((k) => redIzKljuca(k))
    .filter((x): x is Red => x !== null);
  const z = zbir(r);
  const uKorpi = new Set(r.map((x) => x.p.slug));
  const predlozi = svi.filter((p) => !uKorpi.has(p.slug)).slice(0, 4);

  if (!hidratisano) return <main className="min-h-[60vh] flex-1" aria-busy="true" />;

  return (
    <main className="flex-1 pb-28 md:pb-24">
      <div className="kontejner pt-8 md:pt-14">
        <h1 className="text-[36px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink md:text-[40px]">
          Korpa {r.length > 0 && <span className="font-medium text-ink-muted tabular-nums">({z.komada})</span>}
        </h1>

        {r.length === 0 ? (
          <div className="mt-6 flex flex-col items-center rounded-[25px] bg-[linear-gradient(0deg,#def6ff_-3%,#fff_81.59%,#def6ff_105%)] px-6 py-14 text-center md:py-20">
            <ShoppingBag className="size-10 text-ink-faint" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-4 font-display text-[25px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">Korpa je prazna</p>
            <p className="mt-1 max-w-[320px] text-[15px] leading-[22px] text-ink-muted">Sve iz ponude je već u magacinu u Srbiji i stiže za 1–2 dana.</p>
            <Link href="/kategorija/sve" className={`${dugme.primary} mt-6`}>
              Pogledaj ponudu
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid gap-8 md:mt-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
            <ul className="space-y-2.5 rounded-[15px] bg-surface-subtle p-2.5">
              {r.map((x) => (
                <li key={x.kljuc} className="flex gap-4 rounded-[12px] bg-surface p-3 md:p-4">
                  <Link href={`/proizvod/${x.p.slug}`} className="shrink-0">
                    <SlikaProizvoda p={x.p} velicina="size-[88px] md:size-28" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:gap-6">
                    <div className="min-w-0 flex-1">
                      <Link href={`/proizvod/${x.p.slug}`} className="line-clamp-2 text-[15px] leading-[22px] font-medium text-ink hover:underline md:text-[16px]">
                        {x.p.naziv}
                      </Link>
                      {x.vrednosti.length > 0 && <p className="mt-0.5 text-[14px] leading-5 text-ink-muted">{x.opisVarijante}</p>}
                      <RokIsporuke className="mt-1" />
                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
                        <Kolicina mali vrednost={x.kolicina} promeni={(n) => postaviKolicinu(x.kljuc, n)} />
                        <button type="button" onClick={() => ukloniIzKorpe(x.kljuc)} className={tekstDugme}>
                          Ukloni
                        </button>
                        <button type="button" onClick={() => sacuvajZaKasnije(x.kljuc)} aria-label="Sačuvaj za kasnije" className={tekstDugme}>
                          <span className="sm:hidden">Za kasnije</span>
                          <span className="hidden sm:inline">Sačuvaj za kasnije</span>
                        </button>
                      </div>
                    </div>
                    <CenaRed
                      iznos={x.p.cena * x.kolicina}
                      stara={x.p.staraCena ? x.p.staraCena * x.kolicina : undefined}
                      className="order-first md:order-none md:flex-col md:items-end md:gap-0.5 md:text-right"
                    />
                  </div>
                </li>
              ))}
            </ul>

            <aside className="lg:row-span-2">
              <div className="lg:sticky lg:top-24">
                <PregledPorudzbine
                  z={z}
                  dugme={
                    <Link href="/porudzbina" className={`${dugme.primary} w-full`}>
                      Nastavi na porudžbinu
                    </Link>
                  }
                />
              </div>
            </aside>

            {sacuvano.length > 0 && (
              <section aria-labelledby="sacuvano-naslov">
                <h2 id="sacuvano-naslov" className="text-[22px] leading-[1.2] font-semibold text-ink">
                  Sačuvano za kasnije ({sacuvano.length})
                </h2>
                <ul className="mt-3 space-y-2.5 rounded-[15px] bg-surface-subtle p-2.5">
                  {sacuvano.map((x) => (
                    <li key={x.kljuc} className="flex items-center gap-4 rounded-[12px] bg-surface p-3">
                      <SlikaProizvoda p={x.p} velicina="size-16" sizes="64px" />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-[15px] text-ink">{x.p.naziv}</p>
                        {x.vrednosti.length > 0 && <p className="text-[13px] text-ink-muted">{x.opisVarijante}</p>}
                      </div>
                      <button type="button" onClick={() => vratiUKorpu(x.kljuc)} className={`${dugme.secondary} ${dugme.sm}`}>
                        Vrati u korpu
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>

      {predlozi.length > 0 && (
        <section aria-labelledby="predlozi-naslov" className="kontejner mt-16 md:mt-24">
          <h2 id="predlozi-naslov" className="mb-6 text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink md:mb-8 md:text-[40px]">
            Možda ti treba i ovo
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8 lg:grid-cols-4">
            {predlozi.map((p) => (
              <li key={p.slug}>
                <KarticaProizvoda p={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {r.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-line bg-white/85 px-4 backdrop-blur-[10px] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 lg:hidden">
          <div className="min-w-0">
            <p className="text-[12px] leading-4 text-ink-muted">Ukupno sa dostavom</p>
            <p className="font-display text-[20px] leading-6 font-semibold tracking-[-0.02em] text-ink tabular-nums">{rsd(z.ukupno)}</p>
          </div>
          <Link href="/porudzbina" className={`${dugme.primary} ml-auto !px-5`}>
            Nastavi na porudžbinu
          </Link>
        </div>
      )}
    </main>
  );
}
