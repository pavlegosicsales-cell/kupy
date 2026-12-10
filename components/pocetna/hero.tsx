import Link from "next/link";
import { dugme } from "@/components/dugme";
import { KupyPaket } from "@/components/logo";
import { Pojava } from "@/components/pojava";

/*
 * Hero (OneThing "Hero - Section"): gradijent #DEF6FF → bela → #DEF6FF, visina 900 (800 telefon),
 * naslov Manrope 65/36, lead 20/16, crna pilula. Umesto bombona lebde Kupy paketići: iste pozicije,
 * veličine, rotacije i blur kao Gummy 1–7 (research/2026-12-10-onething-teardown.md), a dole u sredini
 * veliki paket umesto tegle. Ulaz paketića: odozgo 80px, delay .5.
 * Pozicije: centar predmeta u sloju 1100px (desktop) i u procentima širine (telefon).
 */
const desktop = [
  { x: 140, y: 163, w: 219, r: 47, b: 3 },
  { x: 45, y: 532, w: 250, r: -50, b: 3 },
  { x: 250, y: 414, w: 167, r: 285, b: 0 },
  { x: 774, y: 318, w: 180, r: 145, b: 0 },
  { x: 745, y: 564, w: 136, r: -32, b: 0 },
  { x: 981, y: 181, w: 150, r: 53, b: 5 },
  { x: 973, y: 510, w: 83, r: -59, b: 5 },
];
const telefon = [
  { x: -2, y: 523, w: 120, r: 47, b: 3 },
  { x: 12, y: 659, w: 92, r: 240, b: 0 },
  { x: 94, y: 504, w: 100, r: 145, b: 0 },
  { x: 85, y: 728, w: 86, r: -25, b: 0 },
  { x: 98, y: 688, w: 48, r: -37, b: 5 },
];

export function Hero() {
  return (
    <section className="relative -mt-[115px] h-[800px] overflow-hidden bg-[linear-gradient(0deg,#def6ff_-3%,#fff_81.59%,#def6ff_105%)] px-[25px] pt-[190px] md:-mt-[65px] md:h-[900px] md:pt-[170px]">
      <div className="relative z-10 mx-auto flex max-w-[640px] flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-4">
          <Pojava kasni={0.2} as="h1" className="text-[36px] leading-[1.1] font-bold tracking-[-0.03em] md:text-[54px] lg:text-[65px]">
            Sve za kuću,
            <br />
            već u Srbiji
          </Pojava>
          <Pojava kasni={0.3} as="p" className="max-w-[460px] text-[16px] leading-[1.4] md:text-[20px] md:leading-[1.6]">
            Roba je u našem magacinu u Srbiji. Stiže za 1–2 dana, a plaćaš kuriru kad paket stigne.
          </Pojava>
        </div>
        <Pojava kasni={0.4} od={50}>
          <Link href="/kategorija/sve" className={`${dugme.primary} !text-[15px] md:!text-[16px]`}>
            Pogledaj ponudu
          </Link>
        </Pojava>
      </div>

      {/* lebdeći paketići */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[260px] hidden h-[1100px] w-[1100px] -translate-x-1/2 md:block">
        {desktop.map((g, i) => (
          <Pojava key={i} kasni={0.5} od={-80} className="absolute" style={{ left: g.x - g.w / 2, top: g.y - g.w / 2, width: g.w }}>
            <KupyPaket className="w-full drop-shadow-[0_24px_30px_rgba(1,90,253,0.16)]" style={{ rotate: `${g.r}deg`, filter: g.b ? `blur(${g.b}px)` : undefined }} />
          </Pojava>
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full md:hidden">
        {telefon.map((g, i) => (
          <Pojava key={i} kasni={0.5} od={-80} className="absolute" style={{ left: `calc(${g.x}% - ${g.w / 2}px)`, top: g.y - g.w / 2, width: g.w }}>
            <KupyPaket className="w-full drop-shadow-[0_18px_24px_rgba(1,90,253,0.16)]" style={{ rotate: `${g.r}deg`, filter: g.b ? `blur(${g.b}px)` : undefined }} />
          </Pojava>
        ))}
      </div>

      {/* veliki paket dole (OneThing tegla) */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[440px] w-[300px] -translate-x-1/2 md:top-[520px] md:w-[400px]">
        <Pojava kasni={0.35} od={80}>
          <KupyPaket className="w-full -rotate-[8deg] drop-shadow-[0_40px_50px_rgba(1,90,253,0.22)]" />
        </Pojava>
      </div>
    </section>
  );
}
