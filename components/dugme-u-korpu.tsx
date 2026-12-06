"use client";

import { useRef } from "react";
import { ShoppingCart } from "lucide-react";
import { otvoriIzbor } from "@/lib/izbor";
import { smanjenoKretanje } from "@/lib/leti-u-korpu";
import type { Proizvod } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/*
 * Okruglo dugme za korpu na kartici. Klik: dugme se stisne i odskoči (opruga), iz njega izađe
 * plavi talas, korpa se klatne; posle 140ms se otvara panel "Izaberi opcije".
 */
export function DugmeUKorpu({ p, className }: { p: Proizvod; className?: string }) {
  const dugme = useRef<HTMLButtonElement>(null);
  const talas = useRef<HTMLSpanElement>(null);
  const ikona = useRef<SVGSVGElement>(null);

  const klik = () => {
    const izvor = dugme.current?.closest("article") as HTMLElement | null;
    if (smanjenoKretanje()) {
      otvoriIzbor(p, izvor);
      return;
    }
    dugme.current?.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(0.84)", offset: 0.25 },
        { transform: "scale(1.1)", offset: 0.6 },
        { transform: "scale(0.97)", offset: 0.82 },
        { transform: "scale(1)" },
      ],
      { duration: 460, easing: "cubic-bezier(0.23,1,0.32,1)" },
    );
    talas.current?.animate(
      [
        { transform: "scale(1)", opacity: 0.5 },
        { transform: "scale(2.1)", opacity: 0 },
      ],
      { duration: 520, easing: "cubic-bezier(0.23,1,0.32,1)" },
    );
    ikona.current?.animate(
      [
        { transform: "rotate(0) translateY(0)" },
        { transform: "rotate(-16deg) translateY(-1px)", offset: 0.3 },
        { transform: "rotate(10deg) translateY(0)", offset: 0.6 },
        { transform: "rotate(0) translateY(0)" },
      ],
      { duration: 460, easing: "ease-out" },
    );
    setTimeout(() => otvoriIzbor(p, izvor), 140);
  };

  return (
    <button
      ref={dugme}
      type="button"
      aria-label={`Dodaj u korpu: ${p.naziv}`}
      aria-haspopup="dialog"
      onClick={klik}
      className={cn(
        "relative grid size-10 place-items-center rounded-full bg-plava text-white",
        "transition-[background-color] duration-150 ease-out hover:bg-plava-tamnija",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plava",
        className,
      )}
    >
      <span ref={talas} aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-plava opacity-0" />
      <ShoppingCart ref={ikona} className="relative size-[18px]" aria-hidden="true" />
    </button>
  );
}
