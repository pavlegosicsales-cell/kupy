"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { KupyZnak } from "@/components/logo";
import { Pojava } from "@/components/pojava";

/*
 * Kako stiže (OneThing "Timeline - Section"): levo naslov + dve preklopljene slike sa okruglim plavim
 * bedžom koji se vrti; desno traka 5px (rgba(0,147,252,.1)) koja se puni plavom #008BFC dok skroluješ,
 * pored nje koraci: etiketa pilula ("Danas"), naslov Manrope 25/18, tekst 16/70%.
 */
const koraci = [
  { oznaka: "Danas", naslov: "Naručiš za minut", tekst: "Bez naloga i bez kartice. Upišeš ime, telefon i adresu i to je sve." },
  { oznaka: "Dan 1", naslov: "Pakujemo u Srbiji", tekst: "Roba ne putuje iz inostranstva. Pakujemo je u našem magacinu i predajemo kuriru." },
  { oznaka: "Dan 1–2", naslov: "Stiže na tvoja vrata", tekst: "Kurir te zove pre dostave. Plaćaš gotovinom kad paket stigne, ništa unapred." },
];

export function KakoStize() {
  const traka = useRef<HTMLDivElement>(null);
  const [udeo, setUdeo] = useState(0);

  useEffect(() => {
    const el = traka.current;
    if (!el) return;
    let okvir = 0;
    const racunaj = () => {
      okvir = 0;
      const r = el.getBoundingClientRect();
      const cilj = innerHeight * 0.6; // punjenje prati tačku na 60% visine ekrana
      setUdeo(Math.min(1, Math.max(0, (cilj - r.top) / r.height)));
    };
    const naSkrol = () => {
      if (!okvir) okvir = requestAnimationFrame(racunaj);
    };
    racunaj();
    addEventListener("scroll", naSkrol, { passive: true });
    addEventListener("resize", naSkrol);
    return () => {
      removeEventListener("scroll", naSkrol);
      removeEventListener("resize", naSkrol);
      cancelAnimationFrame(okvir);
    };
  }, []);

  return (
    <section id="kako-radi" className="scroll-mt-28 py-10 md:pb-[100px] md:pt-20">
      <div className="kontejner grid gap-10 md:grid-cols-2 md:gap-20">
        <div className="flex flex-col gap-10 md:gap-[100px]">
          <Pojava as="h2" className="max-w-[460px] text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
            Šta se dešava kad naručiš?
          </Pojava>
          <Pojava kasni={0.2} className="relative mx-auto h-[366px] w-full max-w-[500px]">
            <span className="absolute left-0 top-0 h-[230px] w-[62%] overflow-hidden rounded-[15px] bg-surface-subtle md:h-[250px]">
              <Image src="/baneri/pouzece.jpg" alt="" fill sizes="320px" className="object-cover" />
            </span>
            <span className="absolute bottom-0 right-0 h-[250px] w-[55%] overflow-hidden rounded-[15px] bg-surface-subtle shadow-[0_20px_40px_rgb(0_0_0/0.12)] md:h-[270px]">
              <Image src="/baneri/stize-sutra.jpg" alt="" fill sizes="280px" className="object-cover" />
            </span>
            <OkrugliBedz className="absolute left-[54%] top-[40%] -translate-x-1/2 -translate-y-1/2" />
          </Pojava>
        </div>

        <div className="relative flex gap-6 pt-[15px] md:gap-10">
          <div ref={traka} className="relative w-[5px] shrink-0 overflow-hidden rounded-full bg-accent-soft">
            <div className="absolute inset-x-0 top-0 rounded-full bg-accent" style={{ height: `${udeo * 100}%` }} />
          </div>
          <ol className="flex flex-col gap-10">
            {koraci.map((k, i) => (
              <Pojava as="li" key={k.oznaka} kasni={i * 0.1} className="flex max-w-[500px] flex-col gap-4">
                <span className="w-fit rounded-full bg-accent-soft px-3 py-2 text-[14px] leading-[1.1] font-medium text-accent md:px-[15px] md:py-2.5">{k.oznaka}</span>
                <div className="flex flex-col gap-3">
                  <h3 className="text-[18px] leading-[1.2] font-semibold md:text-[22px] lg:text-[25px]">{k.naslov}</h3>
                  <p className="text-[15px] leading-[1.5] text-ink-secondary md:text-[16px]">{k.tekst}</p>
                </div>
              </Pojava>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* okrugli plavi bedž sa tekstom u krugu koji se sporo vrti (OneThing "ONE GUMMY" pečat) */
function OkrugliBedz({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-[104px] place-items-center rounded-full bg-brand text-white shadow-[0_12px_30px_rgb(1_90_253/0.35)] ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-[spin_18s_linear_infinite]">
        <defs>
          <path id="krug-bedza" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fill="currentColor" fontSize="9.2" fontWeight="600" letterSpacing="1.6">
          <textPath href="#krug-bedza">NARUČIŠ DANAS • STIŽE ZA 1–2 DANA •</textPath>
        </text>
      </svg>
      <KupyZnak className="size-9" />
    </span>
  );
}
