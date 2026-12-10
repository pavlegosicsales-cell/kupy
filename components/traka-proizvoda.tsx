import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { KarticaProizvoda } from "@/components/kartica-proizvoda";
import type { Proizvod } from "@/lib/proizvodi";

/**
 * Sekcija proizvoda (Kupy section + grid): bela pozadina, naslov h2, desno "Vidi sve".
 * Mreža: 4 kolone desktop (24px / 32px), 3 tablet, 2 telefon (12px / 24px).
 */
export function TrakaProizvoda({
  naslov,
  proizvodi,
  id = "u-trendu",
  vidiSve = "/kategorija/sve",
}: {
  naslov: string;
  proizvodi: Proizvod[];
  id?: string;
  vidiSve?: string | null;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-naslov`} className="kontejner scroll-mt-32">
      <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
        <h2 id={`${id}-naslov`} className="text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
          {naslov}
        </h2>
        {vidiSve && (
        <Link href={vidiSve} className="inline-flex items-center gap-1 whitespace-nowrap text-[14px] font-medium text-ink hover:opacity-60 md:text-[15px]">
          Vidi sve
          <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
        {proizvodi.map((p) => (
          <li key={p.slug}>
            <KarticaProizvoda p={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
