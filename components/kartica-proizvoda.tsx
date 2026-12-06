"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BedzPopusta, Cena, StaraCena } from "@/components/cena";
import { DugmeUKorpu } from "@/components/dugme-u-korpu";
import { KupyZnak } from "@/components/logo";
import { popust, type Proizvod } from "@/lib/proizvodi";

/** Kartica proizvoda: slika (ili znak dok slike nema), popust, naziv, cena, dugme za korpu. */
export function KarticaProizvoda({ p }: { p: Proizvod }) {
  const [nemaSlike, setNemaSlike] = useState(false);
  const pct = popust(p);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg bg-white">
      <div data-izvor-slika className="relative aspect-square overflow-hidden bg-white">
        {nemaSlike ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-white">
            <KupyZnak className="size-14 opacity-90" />
            <span className="text-meta text-siva">{p.kategorija}</span>
          </div>
        ) : (
          <Image
            src={p.slika}
            alt={p.naziv}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.06]"
            style={p.fokus ? { objectPosition: p.fokus } : undefined}
            onError={() => setNemaSlike(true)}
          />
        )}
        {pct > 0 && <BedzPopusta procenat={pct} className="absolute left-3 top-3" />}
      </div>

      <Link href={`/proizvod/${p.slug}`} className="flex flex-1 flex-col gap-1 p-4 after:absolute after:inset-0 after:content-['']">
        <h3 className="line-clamp-2 min-h-10 text-card text-tamna md:min-h-11 md:text-card-d">{p.naziv}</h3>
        {/* prava cena krupno gore, stara precrtana ispod; red za staru se čuva i kad je nema, da kartice budu poravnate */}
        <span className="mt-auto flex flex-col pt-1 pr-11">
          <Cena iznos={p.cena} />
          <span className="block h-[18px] leading-[18px]">{p.staraCena && <StaraCena iznos={p.staraCena} />}</span>
        </span>
      </Link>

      <DugmeUKorpu p={p} className="absolute bottom-4 right-4 z-10" />
    </article>
  );
}
