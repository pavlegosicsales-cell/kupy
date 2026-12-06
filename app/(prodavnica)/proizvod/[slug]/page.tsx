import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, FileText, Store } from "lucide-react";
import { BedzPopusta } from "@/components/cena";
import { CestoZajedno } from "@/components/cesto-zajedno";
import { KupovinaProizvoda } from "@/components/kupovina-proizvoda";
import { TaboviProizvoda } from "@/components/tabovi-proizvoda";
import { TrakaProizvoda } from "@/components/traka-proizvoda";
import { nadjiProizvod, popust, slicni, svi } from "@/lib/proizvodi";

/*
 * Stranica proizvoda (Kupy ProductPage + ProductMobile): slika levo (zalepljena pri skrolu), sve za odluku
 * desno: bedž zalihe, h1, cena sa uštedom, varijante, količina + dugme, blok poverenja, deklaracija.
 * Ispod: često se kupuje zajedno, tabovi (telefon: harmonika), slični proizvodi.
 * Bez izmišljenih recenzija i bez srca za čuvanje (nema naloga).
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
  const pct = popust(p);
  const zajedno = slicni(p, 2);

  return (
    <main className="flex-1 pb-28 md:pb-24">
      <div className="mx-auto w-full max-w-[1288px] px-4 md:px-6">
        <nav aria-label="Putanja" className="py-3 md:py-5">
          <ol className="flex flex-wrap items-center gap-1 text-[13px] leading-5 text-ink-muted">
            <li>
              <Link href="/" className="hover:text-ink hover:underline">
                Početna
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5" strokeWidth={1.75} />
            </li>
            <li>
              <Link href={`/kategorija/${p.kategorijaSlug}`} className="hover:text-ink hover:underline">
                {p.kategorija}
              </Link>
            </li>
          </ol>
        </nav>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,440px)] md:gap-10 lg:grid-cols-[minmax(0,1fr)_480px] lg:gap-14">
          <div className="-mx-4 md:mx-0">
            <div className="md:sticky md:top-24">
              <div data-slika-proizvoda className="relative aspect-square overflow-hidden bg-surface-subtle md:rounded-[20px]">
                <Image
                  src={p.slika}
                  alt={p.naziv}
                  fill
                  priority
                  unoptimized={p.slika.endsWith(".svg")}
                  sizes="(min-width: 1024px) 720px, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  style={p.fokus ? { objectPosition: p.fokus } : undefined}
                />
                {pct > 0 && <BedzPopusta procenat={pct} className="absolute left-4 top-4" />}
                {p.primer && (
                  <span className="absolute bottom-4 right-4 rounded-[4px] bg-white/85 px-2 py-0.5 text-[13px] leading-5 font-semibold text-ink-muted">
                    Primer
                  </span>
                )}
              </div>
            </div>
          </div>

          <div>
            <p className="inline-flex h-6 items-center gap-1.5 rounded-[6px] bg-success-soft px-2 text-[12px] font-semibold text-success">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
              Na stanju u Srbiji
            </p>
            <h1 className="mt-3 text-[24px] leading-[30px] font-bold tracking-[-0.015em] text-ink md:text-[30px] md:leading-[38px]">{p.naziv}</h1>
            <a href="#recenzije" className="mt-2 inline-block text-[14px] text-ink-muted underline-offset-[3px] hover:text-ink hover:underline">
              Još nema recenzija
            </a>

            <KupovinaProizvoda p={p} />

            <ul className="mt-5 space-y-2 text-[14px] leading-5 text-ink-secondary">
              <li className="flex items-center gap-2">
                <FileText className="size-4 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                Deklaracija i uputstvo na srpskom
              </li>
              <li className="flex items-center gap-2">
                <Store className="size-4 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                Prodaje i šalje Kupy
              </li>
            </ul>
          </div>
        </div>

        <CestoZajedno p={p} uz={zajedno} />
        <TaboviProizvoda p={p} />
      </div>

      <div className="mt-14 md:mt-20">
        <TrakaProizvoda id="slicni" naslov="Slični proizvodi" proizvodi={slicni(p, 4)} vidiSve={`/kategorija/${p.kategorijaSlug}`} />
      </div>
    </main>
  );
}
