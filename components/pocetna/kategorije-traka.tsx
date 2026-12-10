import Image from "next/image";
import Link from "next/link";
import { BeskonacnaTraka } from "@/components/beskonacna-traka";
import { dugme } from "@/components/dugme";
import { Pojava } from "@/components/pojava";
import { svi } from "@/lib/proizvodi";

/*
 * Kategorije (OneThing "Benefits - Section"): naslov levo + crna pilula desno, ispod beskonačna traka
 * kartica 220×275 radius 15 sa naslovom 16px i opisom 16px/70%. Padding 80/60 desktop, 40/25 telefon.
 */
const opis: Record<string, string> = {
  "kuhinja-i-dom": "Tegle, posude, sitnice za kuhinju",
  organizacija: "Kutije i police, red bez muke",
  "alat-i-auto": "Za kuću, garažu i auto",
  sport: "Prostirke, tegovi, oprema",
  igracke: "Bezbedne, sa CE oznakom",
  "telefon-i-oprema": "Slušalice, punjači, futrole",
  ljubimci: "Krevetići, činije, igračke",
  "sezonska-roba": "Lampice i ukrasi za praznike",
};

export function KategorijeTraka() {
  return (
    <section className="py-10 md:pb-[60px] md:pt-20">
      <div className="kontejner flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Pojava as="h2" className="max-w-[560px] text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
          Jedna prodavnica, sve što ti treba za kuću
        </Pojava>
        <Pojava kasni={0.2}>
          <Link href="/kategorija/sve" className={dugme.primary}>
            Pogledaj ponudu
          </Link>
        </Pojava>
      </div>
      <Pojava kasni={0.2} className="mt-10 md:mt-[60px]">
        <BeskonacnaTraka trajanje={50}>
          {svi.map((p) => (
            <Link key={p.slug} href={`/kategorija/${p.kategorijaSlug}`} className="group w-[220px] shrink-0">
              <span className="relative block h-[275px] overflow-hidden rounded-[15px] bg-surface-subtle">
                <Image
                  src={p.slika}
                  alt=""
                  fill
                  sizes="220px"
                  unoptimized={p.slika.endsWith(".svg")}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={p.fokus ? { objectPosition: p.fokus } : undefined}
                />
              </span>
              <span className="mt-4 block text-[16px] leading-[1.2] font-medium text-ink">{p.kategorija}</span>
              <span className="mt-1.5 block text-[15px] leading-[1.5] text-ink-secondary md:text-[16px]">{opis[p.kategorijaSlug]}</span>
            </Link>
          ))}
        </BeskonacnaTraka>
      </Pojava>
    </section>
  );
}
