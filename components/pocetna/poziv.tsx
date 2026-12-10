import Image from "next/image";
import Link from "next/link";
import { dugme } from "@/components/dugme";
import { Pojava } from "@/components/pojava";

/*
 * Poziv na kraju (OneThing "CTA - Section"): slika preko cele širine, gradijent transparent 56% → rgba(0,0,0,.3),
 * beli naslov dole levo, belo dugme + stakleno dugme (blur 10). Telefon: dugmad pune širine.
 */
export function Poziv() {
  return (
    <section className="relative overflow-hidden px-[25px] pb-20 pt-[260px] md:px-[60px] md:pb-[60px] md:pt-[240px] lg:pr-[100px]">
      <Image src="/baneri/stize-sutra.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0.1),rgb(0_0_0/0)_25%,rgb(0_0_0/0.3)_50%,rgb(0_0_0/0.7)_100%)] md:bg-[linear-gradient(90deg,rgb(0_0_0/0.6),rgb(0_0_0/0.25)_45%,rgb(0_0_0/0)_70%)]" />
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-6">
        <Pojava as="h2" className="max-w-[560px] text-[28px] leading-[1.2] font-semibold text-white md:text-[36px] lg:text-[40px]">
          Prestani da čekaš pakete. Naruči danas.
        </Pojava>
        <Pojava kasni={0.2} className="flex flex-col gap-2.5 md:flex-row">
          <Link href="/kategorija/sve" className={dugme.svetlo}>
            Pogledaj ponudu
          </Link>
          <Link href="/kategorija/sve?ponuda=akcija" className={dugme.staklo}>
            Akcije nedelje
          </Link>
        </Pojava>
      </div>
    </section>
  );
}
