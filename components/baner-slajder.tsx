"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { KupyZnak } from "@/components/logo";
import { cn } from "@/lib/utils";

/*
 * Promo baner sa slajdovima (kao glavni baner na Ananasu / Shoppsteru), u Kupy bojama.
 * Slike: public/baneri/<ime>.jpg; dok slike nema, desno stoji veliki Kupy znak.
 * Tekstovi o roku i pouzeću su nacrti iz konteksta ([POTVRDI]), ne konačna obećanja.
 */
type Slajd = {
  id: string;
  naslov: [string, string];
  tekst: string;
  dugme: string;
  href: string;
  slika: string;
  /** tačka fokusa slike (CSS object-position) */
  fokus?: string;
  tema: "plava" | "tamna" | "limeta";
};

const slajdovi: Slajd[] = [
  {
    id: "stize-sutra",
    naslov: ["Naručiš danas.", "Stiže sutra."],
    tekst: "Roba je već u magacinu u Srbiji. Naruči do 14h radnim danom i kurir je nosi isti dan.",
    dugme: "Pogledaj ponudu",
    href: "#u-trendu",
    slika: "/baneri/stize-sutra.jpg",
    fokus: "40% 65%",
    tema: "plava",
  },
  {
    id: "pouzece",
    naslov: ["Plaćaš kad", "paket stigne."],
    tekst: "Pouzećem, kuriru na vratima. Cena na sajtu je cena na vratima, bez carine i doplata.",
    dugme: "Kako kupovina radi",
    href: "#kako-radi",
    slika: "/baneri/pouzece.jpg",
    fokus: "50% 30%",
    tema: "tamna",
  },
  {
    id: "akcije",
    naslov: ["Akcije", "nedelje."],
    tekst: "Sniženja na kuhinju, dom i sezonsku robu. Nove akcije svake nedelje.",
    dugme: "Pogledaj akcije",
    href: "#akcije",
    slika: "/baneri/akcije.jpg",
    fokus: "55% 50%",
    tema: "limeta",
  },
];

const teme = {
  plava: { pozadina: "bg-plava", tekst: "text-white", dugme: "bg-limeta text-tamna hover:bg-limeta-tamnija", polje: "bg-plava-tamnija" },
  tamna: { pozadina: "bg-tamna", tekst: "text-white", dugme: "bg-limeta text-tamna hover:bg-limeta-tamnija", polje: "bg-[#1a2150]" },
  limeta: { pozadina: "bg-limeta", tekst: "text-tamna", dugme: "bg-tamna text-white hover:bg-[#1a2150]", polje: "bg-limeta-tamnija" },
};

const INTERVAL = 6000;

function SlikaSlajda({ s }: { s: Slajd }) {
  const [nema, setNema] = useState(false);
  const t = teme[s.tema];
  if (nema)
    return (
      <div className={cn("flex h-full w-full items-center justify-center", t.polje)}>
        <KupyZnak className="size-32 md:size-48" />
      </div>
    );
  return (
    <Image
      src={s.slika}
      alt=""
      fill
      priority={s.id === "stize-sutra"}
      sizes="(min-width: 768px) 50vw, 100vw"
      className="object-cover"
      style={s.fokus ? { objectPosition: s.fokus } : undefined}
      onError={() => setNema(true)}
    />
  );
}

export function BanerSlajder() {
  const traka = useRef<HTMLDivElement>(null);
  const [aktivan, setAktivan] = useState(0);
  const [zadrzan, setZadrzan] = useState(false);

  const idiNa = useCallback((i: number) => {
    const el = traka.current;
    if (!el) return;
    const n = (i + slajdovi.length) % slajdovi.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: n * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, []);

  // koji slajd je vidljiv (radi i kad se prevlači prstom)
  useEffect(() => {
    const el = traka.current;
    if (!el) return;
    const naSkrol = () => setAktivan(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", naSkrol, { passive: true });
    return () => el.removeEventListener("scroll", naSkrol);
  }, []);

  // automatsko listanje; staje pod mišem, u fokusu, dok prst drži slajd i uz smanjeno kretanje
  useEffect(() => {
    if (zadrzan) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => idiNa(aktivan + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [aktivan, zadrzan, idiNa]);

  const kontrola =
    "grid size-10 place-items-center rounded-full bg-white text-tamna transition-[color,transform] duration-150 ease-out hover:text-plava active:scale-[0.95]";

  return (
    <section
      aria-roledescription="karusel"
      aria-label="Ponuda i pogodnosti"
      className="mx-auto max-w-[1520px] px-2.5 md:px-4 lg:px-[52px]"
    >
      <div
        className="relative"
        onMouseEnter={() => setZadrzan(true)}
        onMouseLeave={() => setZadrzan(false)}
        onFocusCapture={() => setZadrzan(true)}
        onBlurCapture={() => setZadrzan(false)}
        onTouchStart={() => setZadrzan(true)}
        onTouchEnd={() => setZadrzan(false)}
      >
        <div
          ref={traka}
          className="flex snap-x snap-mandatory overflow-x-auto rounded-[28px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slajdovi.map((s, i) => {
            const t = teme[s.tema];
            return (
              <div
                key={s.id}
                role="group"
                aria-roledescription="slajd"
                aria-label={`${i + 1} od ${slajdovi.length}`}
                aria-hidden={i !== aktivan}
                className={cn(
                  "grid w-full shrink-0 snap-start grid-rows-[auto_1fr] md:h-[400px] md:grid-cols-2 md:grid-rows-1",
                  t.pozadina,
                )}
              >
                <div className="relative aspect-[16/9] overflow-hidden md:order-2 md:aspect-auto md:h-full">
                  <SlikaSlajda s={s} />
                </div>
                <div className={cn("flex flex-col justify-center gap-4 px-6 py-7 md:px-14 md:py-10", t.tekst)}>
                  <h2 className="text-display md:text-display-d">
                    <span className="block">{s.naslov[0]}</span>
                    <span className="block">{s.naslov[1]}</span>
                  </h2>
                  <p className="max-w-[44ch] text-body md:text-h3-d md:font-normal">{s.tekst}</p>
                  <a
                    href={s.href}
                    tabIndex={i === aktivan ? 0 : -1}
                    className={cn(
                      "mt-2 inline-flex h-11 w-fit items-center gap-1.5 rounded-full px-5 text-[14px] leading-5 font-semibold transition-[background-color,transform] duration-150 ease-out active:scale-[0.97]",
                      t.dugme,
                    )}
                  >
                    {s.dugme}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-4 right-4 hidden gap-2 md:flex">
          <button type="button" aria-label="Prethodni slajd" onClick={() => idiNa(aktivan - 1)} className={kontrola}>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Sledeći slajd" onClick={() => idiNa(aktivan + 1)} className={kontrola}>
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex justify-center gap-1.5">
        {slajdovi.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Slajd ${i + 1}`}
            aria-current={i === aktivan}
            onClick={() => idiNa(i)}
            className="grid h-6 place-items-center px-0.5"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-[width,background-color] duration-300 ease-out",
                i === aktivan ? "w-8 bg-plava" : "w-2 bg-[#c9d3ff] hover:bg-plava/60",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
