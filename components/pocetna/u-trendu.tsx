import Link from "next/link";
import { dugme } from "@/components/dugme";
import { KarticaProizvoda } from "@/components/kartica-proizvoda";
import { Pojava } from "@/components/pojava";
import { svi } from "@/lib/proizvodi";

/*
 * Proizvodi u trendu, na mestu OneThing "Featured - Section": gradijent #FDFCFC → bela, naslov u sredini
 * (Manrope 40), tekst ispod, pa mreža kartica i crna pilula. Magazinske logotipe ne kopiramo.
 */
export function UTrendu() {
  return (
    <section id="u-trendu" className="scroll-mt-28 bg-[linear-gradient(#fdfcfc_68%,#fff_100%)] py-10 md:pb-[100px] md:pt-[60px]">
      <div className="kontejner">
        <div className="mx-auto flex max-w-[560px] flex-col items-center gap-4 text-center">
          <Pojava as="h2" className="text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
            Proizvodi u trendu
          </Pojava>
          <Pojava kasni={0.2} as="p" className="text-[15px] leading-[1.5] text-ink-secondary md:text-[16px]">
            Ono što se ove nedelje najviše naručuje. Sve je već u magacinu, pa stiže za 1–2 dana.
          </Pojava>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:mt-[60px] md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
          {svi.map((p, i) => (
            <Pojava as="li" key={p.slug} kasni={(i % 4) * 0.08}>
              <KarticaProizvoda p={p} />
            </Pojava>
          ))}
        </ul>
        <div className="mt-10 flex justify-center md:mt-14">
          <Link href="/kategorija/sve" className={dugme.primary}>
            Vidi svu ponudu
          </Link>
        </div>
      </div>
    </section>
  );
}
