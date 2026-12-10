import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Cena } from "@/components/cena";
import type { Proizvod } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/*
 * Mini kartica proizvoda (OneThing "Small Grey" / "Small Gradient"): 360×86, siva #F7F7F7 radius 18,
 * bela pločica 70×70 radius 15 sa slikom, naziv + cena, crni krug sa strelicom desno.
 */
export function MiniProizvod({ p, staklo, className }: { p: Proizvod; staklo?: boolean; className?: string }) {
  return (
    <Link
      href={`/proizvod/${p.slug}`}
      className={cn(
        "group flex w-full max-w-[360px] items-center gap-5 rounded-[18px] py-2 pl-2 pr-[15px] backdrop-blur-[5px] transition-transform duration-300 ease-out hover:-translate-y-0.5",
        staklo ? "bg-[linear-gradient(#f7f7f7,rgb(255_255_255/0.8))]" : "bg-surface-subtle",
        className,
      )}
    >
      <span className="relative size-[70px] shrink-0 overflow-hidden rounded-[15px] bg-surface">
        <Image src={p.slika} alt="" fill sizes="70px" unoptimized={p.slika.endsWith(".svg")} className="object-cover" style={p.fokus ? { objectPosition: p.fokus } : undefined} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-1 text-[16px] leading-5 font-medium text-ink">{p.naziv}</span>
        <Cena iznos={p.cena} className="mt-1 block !text-[15px] !font-medium" />
      </span>
      <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-0.5">
        <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
      </span>
    </Link>
  );
}
