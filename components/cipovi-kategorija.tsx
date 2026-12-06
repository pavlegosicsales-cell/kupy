import { Blocks, Package, PawPrint, Smartphone, Snowflake, UtensilsCrossed, Volleyball, Wrench } from "lucide-react";

/*
 * Čipovi kategorija (Kupy CategoryChips): 40px, rounded-full, surface-subtle, levo beli krug 28px sa ikonicom.
 * Desktop se prelama u redove, telefon skroluje vodoravno. Kategorije su iz profila proizvoda (pretpostavka, čeka partnera).
 */
const kategorije = [
  { slug: "kuhinja-i-dom", naziv: "Kuhinja i dom", Ikona: UtensilsCrossed },
  { slug: "organizacija", naziv: "Organizacija", Ikona: Package },
  { slug: "alat-i-auto", naziv: "Alat i auto", Ikona: Wrench },
  { slug: "sport", naziv: "Sport", Ikona: Volleyball },
  { slug: "igracke", naziv: "Igračke", Ikona: Blocks },
  { slug: "telefon-i-oprema", naziv: "Telefon i oprema", Ikona: Smartphone },
  { slug: "ljubimci", naziv: "Ljubimci", Ikona: PawPrint },
  { slug: "sezonska-roba", naziv: "Sezonska roba", Ikona: Snowflake },
];

export function CipoviKategorija() {
  return (
    <nav id="kategorije" aria-label="Kategorije" className="mx-auto w-full max-w-[1288px] scroll-mt-32 md:px-6">
      <ul className="flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {kategorije.map(({ slug, naziv, Ikona }) => (
          <li key={slug} className="shrink-0">
            <a
              href={`/kategorija/${slug}`}
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-surface-subtle pl-1.5 pr-4 text-[14px] font-medium text-ink transition-colors duration-150 ease-out hover:bg-surface-muted"
            >
              <span className="grid size-7 place-items-center rounded-full bg-surface text-ink-secondary">
                <Ikona className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              {naziv}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
