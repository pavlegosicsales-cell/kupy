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
    <section id={id} aria-labelledby={`${id}-naslov`} className="mx-auto w-full max-w-[1288px] scroll-mt-32 px-4 md:px-6">
      <div className="mb-4 flex items-baseline justify-between gap-4 md:mb-6">
        <h2 id={`${id}-naslov`} className="text-h2 text-ink md:text-h2-d">
          {naslov}
        </h2>
        {vidiSve && (
        <Link href={vidiSve} className="inline-flex items-center gap-1 text-[14px] font-medium text-brand underline-offset-[3px] hover:text-brand-hover hover:underline md:text-[16px]">
          Vidi sve
          <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8 lg:grid-cols-4">
        {proizvodi.map((p) => (
          <li key={p.slug}>
            <KarticaProizvoda p={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
