"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Package } from "lucide-react";
import { KupyZnak } from "@/components/logo";
import { cn } from "@/lib/utils";

/*
 * Promo baner (Kupy PromoBanner): isto mesto i veličina, ali mirna surface-subtle podloga umesto pune plave.
 * Levo: zeleni nadnaslov, naslov ink + drugi red brand, tekst, Primary dugme i tekst-link. Desno slika.
 * Strelice: beli krugovi 40px + brojač "1 / 3". Tačke: aktivna crta 20×6 ink.
 * Slike: public/baneri/<ime>.jpg; dok slike nema, stoji Kupy znak.
 * Tekstovi o roku i pouzeću su nacrti iz konteksta ([POTVRDI]), ne konačna obećanja.
 */
type Slajd = {
  id: string;
  /** mali zeleni nadnaslov; akcijski slajd umesto njega nosi lime bedž */
  nadnaslov: string;
  akcija?: string;
  naslov: [string, string];
  tekst: string;
  dugme: string;
  href: string;
  link: { tekst: string; href: string };
  slika: string;
  /** tačka fokusa slike (CSS object-position) */
  fokus?: string;
};

const slajdovi: Slajd[] = [
  {
    id: "stize-sutra",
    nadnaslov: "Već je u Srbiji",
    naslov: ["Naručiš danas.", "Stiže sutra."],
    tekst: "Roba je već u magacinu u Srbiji. Naruči do 14h radnim danom i kurir je nosi isti dan.",
    dugme: "Pogledaj ponudu",
    href: "#u-trendu",
    link: { tekst: "Kako radi dostava", href: "#kako-radi" },
    slika: "/baneri/stize-sutra.jpg",
    fokus: "40% 65%",
  },
  {
    id: "pouzece",
    nadnaslov: "Plaćanje pouzećem",
    naslov: ["Plaćaš kad", "paket stigne."],
    tekst: "Pouzećem, kuriru na vratima. Cena na sajtu je cena na vratima, bez carine i doplata.",
    dugme: "Pogledaj ponudu",
    href: "#u-trendu",
    link: { tekst: "Kako kupovina radi", href: "#kako-radi" },
    slika: "/baneri/pouzece.jpg",
    fokus: "50% 30%",
  },
  {
    id: "akcije",
    nadnaslov: "",
    akcija: "do −28%",
    naslov: ["Akcije", "nedelje."],
    tekst: "Sniženja na kuhinju, dom i sezonsku robu. Nove akcije svake nedelje.",
    dugme: "Pogledaj akcije",
    href: "/kategorija/sve?ponuda=akcija",
    link: { tekst: "Sve kategorije", href: "/kategorija/sve" },
    slika: "/baneri/akcije.jpg",
    fokus: "55% 50%",
  },
];

const INTERVAL = 6000;

function SlikaSlajda({ s }: { s: Slajd }) {
  const [nema, setNema] = useState(false);
  if (nema)
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#e9ecf1]">
        <KupyZnak className="size-24 md:size-36" />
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
    "grid size-10 place-items-center rounded-full bg-white/[.92] text-ink transition-[background-color,transform] duration-150 ease-out hover:bg-white active:scale-[0.95]";

  return (
    <section
      aria-roledescription="karusel"
      aria-label="Ponuda i pogodnosti"
      className="mx-auto w-full max-w-[1288px] px-4 md:px-6"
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
          className="flex snap-x snap-mandatory overflow-x-auto rounded-[20px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slajdovi.map((s, i) => (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slajd"
              aria-label={`${i + 1} od ${slajdovi.length}`}
              aria-hidden={i !== aktivan}
              className="grid w-full shrink-0 snap-start grid-rows-[auto_1fr] bg-surface-subtle md:h-[400px] md:grid-cols-2 md:grid-rows-1"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#e9ecf1] md:order-2 md:aspect-auto md:h-full">
                <SlikaSlajda s={s} />
              </div>
              <div className="flex flex-col items-start justify-center gap-2.5 p-4 md:gap-4 md:p-12">
                {s.akcija ? (
                  <span className="inline-flex h-6 items-center rounded-[6px] bg-deal px-2 text-[12px] leading-4 font-bold text-ink">{s.akcija}</span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[13px] leading-[18px] font-semibold text-success">
                    <Package className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    {s.nadnaslov}
                  </span>
                )}
                <h2 className="text-display text-ink md:text-display-d">
                  <span className="block">{s.naslov[0]}</span>
                  <span className="block text-brand">{s.naslov[1]}</span>
                </h2>
                <p className="line-clamp-2 max-w-[40ch] text-[15px] leading-[22px] text-ink-secondary md:line-clamp-none md:text-[17px] md:leading-[26px]">{s.tekst}</p>
                <div className="mt-1 flex w-full flex-col gap-3 md:mt-2 md:w-auto md:flex-row md:items-center">
                  <a
                    href={s.href}
                    tabIndex={i === aktivan ? 0 : -1}
                    className="inline-flex h-12 items-center justify-center rounded-[10px] bg-brand px-[22px] text-button text-white transition-[background-color,transform] duration-150 ease-out hover:bg-brand-hover active:scale-[0.97]"
                  >
                    {s.dugme}
                  </a>
                  <a
                    href={s.link.href}
                    tabIndex={i === aktivan ? 0 : -1}
                    className="hidden items-center gap-1 text-[16px] font-medium text-brand underline-offset-[3px] hover:text-brand-hover hover:underline md:inline-flex"
                  >
                    {s.link.tekst}
                    <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute bottom-5 right-5 hidden items-center gap-2 md:flex">
          <span className="inline-flex h-10 items-center rounded-full bg-white/[.92] px-3.5 text-[13px] font-semibold text-ink tabular-nums" aria-live="polite">
            {aktivan + 1} / {slajdovi.length}
          </span>
          <button type="button" aria-label="Prethodni slajd" onClick={() => idiNa(aktivan - 1)} className={kontrola}>
            <ChevronLeft className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Sledeći slajd" onClick={() => idiNa(aktivan + 1)} className={kontrola}>
            <ChevronRight className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-3 flex justify-center gap-0.5">
        {slajdovi.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-label={`Slajd ${i + 1}`}
            aria-current={i === aktivan}
            onClick={() => idiNa(i)}
            className="grid h-6 place-items-center px-[3px]"
          >
            <span
              className={cn(
                "block h-1.5 rounded-[3px] transition-[width,background-color,opacity] duration-300 ease-out",
                i === aktivan ? "w-5 bg-ink" : "w-1.5 bg-line-strong opacity-50 hover:opacity-80",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
