import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ListaKategorije } from "@/components/lista-kategorije";
import { kategorije, nazivKategorije } from "@/lib/kategorije";

/* Kategorija (Kupy CategoryPage). "sve" = cela ponuda i rezultati pretrage (?q=). Filteri žive u URL-u. */
export function generateStaticParams() {
  return [{ slug: "sve" }, ...kategorije.map((k) => ({ slug: k.slug }))];
}

const naslov = (slug: string) => (slug === "sve" ? "Sva ponuda" : nazivKategorije(slug));

export async function generateMetadata({ params }: PageProps<"/kategorija/[slug]">): Promise<Metadata> {
  const n = naslov((await params).slug);
  return n ? { title: `${n} · Kupy` } : {};
}

export default async function Kategorija({ params }: PageProps<"/kategorija/[slug]">) {
  const { slug } = await params;
  const n = naslov(slug);
  if (!n) notFound();
  return (
    <Suspense fallback={<main className="min-h-[60vh] flex-1" aria-busy="true" />}>
      <ListaKategorije slug={slug} naslov={n} />
    </Suspense>
  );
}
