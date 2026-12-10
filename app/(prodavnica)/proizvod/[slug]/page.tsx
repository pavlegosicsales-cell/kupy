import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CestoZajedno } from "@/components/cesto-zajedno";
import { KupovniBlok } from "@/components/kupovni-blok";
import { Pitanja } from "@/components/pocetna/pitanja";
import { TrakaProizvoda } from "@/components/traka-proizvoda";
import { nadjiProizvod, slicni, svi } from "@/lib/proizvodi";

/*
 * Stranica proizvoda (OneThing "Buy - Section"): putanja, kupovni blok (slika 590 radius 25, birač,
 * crna pilula, tri prednosti, harmonika), često se kupuje zajedno, slični proizvodi, pitanja.
 * Bez izmišljenih recenzija. Na telefonu dole zalepljena traka sa cenom i dugmetom.
 */
export function generateStaticParams() {
  return svi.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proizvod/[slug]">): Promise<Metadata> {
  const p = nadjiProizvod((await params).slug);
  return p ? { title: `${p.naziv} · Kupy`, description: p.opis } : {};
}

export default async function ProizvodStrana({ params }: PageProps<"/proizvod/[slug]">) {
  const p = nadjiProizvod((await params).slug);
  if (!p) notFound();

  return (
    <main className="flex-1 pb-24 md:pb-0">
      <div className="kontejner">
        <nav aria-label="Putanja" className="py-4 md:py-6">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] leading-5 text-ink-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" strokeWidth={1.75} />
            </li>
            <li>
              <Link href={`/kategorija/${p.kategorijaSlug}`} className="hover:text-ink">
                {p.kategorija}
              </Link>
            </li>
          </ol>
        </nav>

        <KupovniBlok p={p} lepljivaTraka />
        <CestoZajedno p={p} uz={slicni(p, 2)} />
      </div>

      <div className="mt-14 md:mt-20">
        <TrakaProizvoda id="slicni" naslov="Slični proizvodi" proizvodi={slicni(p, 4)} vidiSve={`/kategorija/${p.kategorijaSlug}`} />
      </div>
      <div className="mt-6 md:mt-10">
        <Pitanja />
      </div>
    </main>
  );
}
