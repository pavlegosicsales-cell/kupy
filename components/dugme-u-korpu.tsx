"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import { otvoriIzbor } from "@/lib/izbor";
import { DOGADJAJ_DODATO } from "@/lib/korpa";
import { smanjenoKretanje } from "@/lib/leti-u-korpu";
import type { Proizvod } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/*
 * Dugme korpe na kartici: crni krug 36px sa belim "+" (OneThing crni krug sa strelicom na mini kartici).
 * Klik: kratak pritisak pa panel "Izaberi opcije".
 * Kad se proizvod doda u korpu: 1,5 s zeleno sa kvačicom, pa nazad.
 */
export function DugmeUKorpu({ p, className }: { p: Proizvod; className?: string }) {
  const dugme = useRef<HTMLButtonElement>(null);
  const [dodato, setDodato] = useState(false);

  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const naDodato = (e: Event) => {
      if ((e as CustomEvent<{ slug: string }>).detail?.slug !== p.slug) return;
      setDodato(true);
      clearTimeout(t);
      t = setTimeout(() => setDodato(false), 1500);
    };
    window.addEventListener(DOGADJAJ_DODATO, naDodato);
    return () => {
      window.removeEventListener(DOGADJAJ_DODATO, naDodato);
      clearTimeout(t);
    };
  }, [p.slug]);

  const klik = () => {
    const izvor = dugme.current?.closest("article") as HTMLElement | null;
    if (smanjenoKretanje()) {
      otvoriIzbor(p, izvor);
      return;
    }
    dugme.current?.animate(
      [{ transform: "scale(1)" }, { transform: "scale(0.9)", offset: 0.35 }, { transform: "scale(1)" }],
      { duration: 220, easing: "cubic-bezier(0.23,1,0.32,1)" },
    );
    setTimeout(() => otvoriIzbor(p, izvor), 90);
  };

  return (
    <button
      ref={dugme}
      type="button"
      aria-label={dodato ? `Dodato u korpu: ${p.naziv}` : `Dodaj u korpu: ${p.naziv}`}
      aria-haspopup="dialog"
      onClick={klik}
      className={cn(
        "grid size-9 place-items-center rounded-full transition-[background-color,color,transform] duration-200 ease-out",
        dodato
          ? "bg-success text-white"
          : "bg-ink text-white hover:scale-105 hover:bg-ink/80",
        className,
      )}
    >
      {dodato ? (
        <Check className="size-[18px]" strokeWidth={2} aria-hidden="true" />
      ) : (
        <Plus className="size-[18px]" strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
