"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { Cena } from "@/components/cena";
import { dugme } from "@/components/dugme";
import { SlikaProizvoda } from "@/components/slika-proizvoda";
import { dodajUKorpu } from "@/lib/korpa";
import { rsd } from "@/lib/pregled";
import { kljucStavke, podrazumevaneOpcije, type Proizvod } from "@/lib/proizvodi";
import { otvoriKorpu } from "@/lib/slojevi";

/* "Često se kupuje zajedno" (inspiracija Amazon): 3 proizvoda u okviru line, zbir i Secondary dugme. */
export function CestoZajedno({ p, uz }: { p: Proizvod; uz: Proizvod[] }) {
  const svi = [p, ...uz];
  const ukupno = svi.reduce((a, x) => a + x.cena, 0);
  return (
    <section aria-labelledby="zajedno-naslov" className="mt-14 rounded-[25px] bg-surface-subtle p-5 md:mt-20 md:p-8">
      <h2 id="zajedno-naslov" className="text-[22px] leading-[1.2] font-semibold md:text-[25px]">
        Često se kupuje zajedno
      </h2>
      <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
        <ul className="flex items-start gap-2 md:gap-3">
          {svi.map((x, i) => (
            <li key={x.slug} className="flex items-center gap-2 md:gap-3">
              {i > 0 && <Plus className="size-4 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />}
              <Link href={`/proizvod/${x.slug}`} className="group block w-[88px] md:w-[120px]">
                <SlikaProizvoda p={x} velicina="size-[84px] md:size-[120px]" sizes="120px" className="!bg-surface" />
                <p className="mt-2 line-clamp-2 text-[13px] leading-[18px] text-ink group-hover:underline">{i === 0 ? "Ovaj proizvod" : x.naziv}</p>
                <Cena iznos={x.cena} className="!text-[14px] !leading-5" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="md:w-[260px]">
          <p className="text-[14px] text-ink-secondary">
            Ukupno za {svi.length}: <span className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink tabular-nums">{rsd(ukupno)}</span>
          </p>
          <button
            type="button"
            onClick={() => {
              svi.forEach((x) => dodajUKorpu(kljucStavke(x, podrazumevaneOpcije(x))));
              otvoriKorpu(`${svi.length} proizvoda zajedno`);
            }}
            className={`${dugme.primary} mt-3 w-full`}
          >
            Dodaj sva {svi.length} u korpu
          </button>
        </div>
      </div>
    </section>
  );
}
