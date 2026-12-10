import Image from "next/image";
import { MiniProizvod } from "@/components/mini-proizvod";
import { Pojava } from "@/components/pojava";
import { popust, svi } from "@/lib/proizvodi";

/*
 * Akcije (OneThing "All in one - Section"): slika preko cele širine 815px (600 telefon), beli naslov gore u sredini,
 * stakleni natpis sa tačkom i linijom, dole beli tekst i mini kartica proizvoda (gradijent).
 */
export function Akcije() {
  const najveci = [...svi].sort((a, b) => popust(b) - popust(a))[0];
  const najvise = popust(najveci);
  return (
    <section id="akcije" className="relative h-[640px] scroll-mt-28 overflow-hidden md:h-[815px]">
      <Image src="/baneri/akcije.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0.25),rgb(0_0_0/0)_35%,rgb(0_0_0/0)_55%,rgb(0_0_0/0.45))]" />
      <div className="kontejner relative flex h-full flex-col items-center justify-between py-[60px] text-white md:py-20">
        <Pojava as="h2" className="text-center text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
          Akcije nedelje
        </Pojava>

        <Pojava kasni={0.3} className="absolute right-[25px] top-[42%] flex items-center gap-2.5 md:right-[18%]">
          <span className="relative flex w-[29px] items-center md:w-[100px]">
            <span className="size-[7px] shrink-0 rounded-full bg-white" />
            <span className="h-px flex-1 bg-white" />
          </span>
          <span className="max-w-[140px] rounded-[10px] bg-white/15 px-3 py-2 text-[13px] leading-[1.3] font-medium backdrop-blur-[10px] md:max-w-none md:text-[14px]">
            do −{najvise}% na kuhinju, dom i sezonsku robu
          </span>
        </Pojava>

        <div className="flex w-full flex-col items-center gap-8">
          <Pojava as="p" className="max-w-[520px] text-center text-[15px] leading-[1.5] md:text-[16px]">
            Sniženja se menjaju svake nedelje. Cena koju vidiš je konačna, sa PDV-om i bez carine.
          </Pojava>
          <Pojava kasni={0.2} className="flex w-full justify-center">
            <MiniProizvod p={najveci} staklo />
          </Pojava>
        </div>
      </div>
    </section>
  );
}
