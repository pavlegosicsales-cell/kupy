import { KupovniBlok } from "@/components/kupovni-blok";
import { KupyPaket } from "@/components/logo";
import { Pojava } from "@/components/pojava";
import { nadjiProizvod } from "@/lib/proizvodi";

/*
 * Izdvojeno (OneThing "Introduce - Section" + "Buy - Section"): veliki naslov u sredini, ispod razmaknuta
 * slova (Manrope 700, razmak 0.94em) i nekoliko lebdećih paketića, pa kupovni blok proizvoda nedelje.
 */
export function Izdvojeno() {
  const p = nadjiProizvod("staklene-posude");
  if (!p) return null;
  return (
    <section id="izdvojeno" className="scroll-mt-28 pb-10 md:pb-[60px]">
      <div className="relative overflow-hidden px-[25px] pb-16 pt-16 text-center md:pb-24 md:pt-28">
        <Pojava as="h2" className="text-[36px] leading-[1.1] font-bold tracking-[-0.03em] md:text-[54px] lg:text-[65px]">
          Proizvod
          <br />
          nedelje
        </Pojava>
        <Pojava kasni={0.2} as="p" className="mt-4 pl-[0.94em] font-display text-[18px] leading-[1.1] font-bold tracking-[0.94em] md:text-[24px] lg:text-[26px]">
          TEGLE
        </Pojava>
        {[
          { l: "8%", t: "20%", w: 120, r: 47, b: 3 },
          { l: "78%", t: "10%", w: 90, r: -32, b: 0 },
          { l: "86%", t: "58%", w: 130, r: 145, b: 5 },
          { l: "14%", t: "62%", w: 70, r: 285, b: 0 },
        ].map((g, i) => (
          <Pojava key={i} kasni={0.4} od={-80} className="pointer-events-none absolute hidden md:block" style={{ left: g.l, top: g.t, width: g.w }}>
            <KupyPaket className="w-full drop-shadow-[0_20px_26px_rgba(1,90,253,0.16)]" style={{ rotate: `${g.r}deg`, filter: g.b ? `blur(${g.b}px)` : undefined }} />
          </Pojava>
        ))}
      </div>
      <div className="kontejner">
        <KupovniBlok p={p} naslov="h2" linkNaDetalje />
      </div>
    </section>
  );
}
