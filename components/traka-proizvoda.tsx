import { KarticaProizvoda } from "@/components/kartica-proizvoda";
import type { Proizvod } from "@/lib/proizvodi";

/**
 * Traka proizvoda (kao "Proizvodi u trendu").
 * Telefon: red koji se prevlači prstom (2 kartice u kadru). Tablet i računar: mreža 3 / 4 kolone.
 */
export function TrakaProizvoda({ naslov, proizvodi }: { naslov: string; proizvodi: Proizvod[] }) {
  return (
    <section id="u-trendu" aria-labelledby="traka-naslov" className="mx-auto scroll-mt-28 max-w-[1520px] px-2.5 md:px-4 lg:px-[52px]">
      <div className="py-8 md:py-10">
        <h2 id="traka-naslov" className="mb-5 px-1 text-h2 text-tamna md:text-h2-d">
          {naslov}
        </h2>

        <ul className="grid snap-x snap-mandatory auto-cols-[calc((100%-0.75rem)/2)] grid-flow-col gap-3 overflow-x-auto pb-1 [scrollbar-width:none] md:snap-none md:grid-flow-row md:auto-cols-auto md:grid-cols-3 md:gap-4 md:overflow-visible md:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {proizvodi.map((p) => (
            <li key={p.slug} className="snap-start">
              <KarticaProizvoda p={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
