import Image from "next/image";
import Link from "next/link";
import { BeskonacnaTraka } from "@/components/beskonacna-traka";
import { svi } from "@/lib/proizvodi";

/*
 * Traka proizvoda iznad futera (OneThing "Reviews Ticker"): kartice 320×320 (260 telefon) radius 15,
 * gradijent transparent 50% → rgba(0,0,0,.6), beli tekst dole. Umesto izmišljenih recenzija: naziv i cena.
 */
export function TrakaSlika() {
  return (
    <section className="pt-10 md:pt-[60px]">
      <BeskonacnaTraka trajanje={60} razmak="gap-[25px]">
        {svi.map((p) => (
          <Link key={p.slug} href={`/proizvod/${p.slug}`} className="group relative block size-[260px] shrink-0 overflow-hidden rounded-[15px] bg-surface-subtle md:size-[320px]">
            <Image src={p.slika} alt="" fill sizes="320px" unoptimized={p.slika.endsWith(".svg")} className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" style={p.fokus ? { objectPosition: p.fokus } : undefined} />
            <span className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0)_50%,rgb(0_0_0/0.6)_100%)]" />
            <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 text-white">
              <span className="text-[16px] leading-[1.3] font-medium">{p.naziv}</span>
              <span className="text-[14px] text-white/80 tabular-nums">{p.cena.toLocaleString("sr-RS")} RSD</span>
            </span>
          </Link>
        ))}
      </BeskonacnaTraka>
    </section>
  );
}
