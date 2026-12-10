"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BedzPopusta, CenaRed, RokIsporuke } from "@/components/cena";
import { DugmeUKorpu } from "@/components/dugme-u-korpu";
import { KupyZnak } from "@/components/logo";
import { popust, type Proizvod } from "@/lib/proizvodi";

/*
 * Kartica proizvoda (OneThing jezik): slika na #F7F7F7 radius 15, naziv Switzer 16/500, cena Manrope,
 * crni krug "+" desno, ispod zeleni rok isporuke. Hover: slika se polako uveća.
 */
export function KarticaProizvoda({ p }: { p: Proizvod }) {
  const [nemaSlike, setNemaSlike] = useState(false);
  const pct = popust(p);

  return (
    <article className="group relative flex h-full flex-col gap-3">
      <div data-izvor-slika className="relative aspect-square overflow-hidden rounded-[15px] bg-surface-subtle">
        {nemaSlike ? (
          <div className="flex h-full flex-col items-center justify-center gap-3">
            <KupyZnak className="size-14 opacity-90" />
            <span className="text-[13px] text-ink-muted">{p.kategorija}</span>
          </div>
        ) : (
          <Image
            src={p.slika}
            alt={p.naziv}
            fill
            unoptimized={p.slika.endsWith(".svg")}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            style={p.fokus ? { objectPosition: p.fokus } : undefined}
            onError={() => setNemaSlike(true)}
          />
        )}
        {pct > 0 && <BedzPopusta procenat={pct} className="absolute left-2.5 top-2.5" />}
        {p.primer && (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[12px] leading-4 font-medium text-ink-muted">
            Primer
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 px-0.5">
        <h3 className="line-clamp-2 min-h-10 font-sans text-[15px] leading-[1.3] font-medium tracking-normal text-ink md:min-h-[42px] md:text-[16px]">
          <Link href={`/proizvod/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {p.naziv}
          </Link>
        </h3>
        <div className="mt-auto flex items-end justify-between gap-2">
          <CenaRed iznos={p.cena} stara={p.staraCena} className="min-w-0" />
          <DugmeUKorpu p={p} className="relative z-10 shrink-0" />
        </div>
        <RokIsporuke />
      </div>
    </article>
  );
}
