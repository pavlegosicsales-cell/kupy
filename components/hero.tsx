import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Banknote, RotateCcw, MessageCircle, Truck } from "lucide-react";
import { Isporuka, RokKratko } from "@/components/isporuka";
import { istaknuti, popust, type Proizvod } from "@/lib/primeri";
import { BedzPopusta, Cena, StaraCena } from "@/components/cena";
import { cn } from "@/lib/utils";

function Plocica({ p, velika = false, prioritet = false }: { p: Proizvod; velika?: boolean; prioritet?: boolean }) {
  const pct = popust(p);
  return (
    <Link
      href={`/proizvod/${p.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-[20px] bg-white transition-transform duration-200 hover:-translate-y-1 active:scale-[0.98]",
        velika && "sm:row-span-2",
      )}
    >
      <div className={cn("relative aspect-[4/3] overflow-hidden", velika && "sm:aspect-auto sm:flex-1")}>
        <Image
          src={p.slika}
          alt={p.naziv}
          fill
          priority={prioritet}
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 70vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {pct > 0 && (
          <BedzPopusta procenat={pct} className="absolute left-3 top-3" />
        )}
      </div>
      <div className="flex flex-col gap-1 p-4">
        <span className="line-clamp-2 text-card text-tamna md:text-card-d">{p.naziv}</span>
        <span className="mt-1 flex flex-wrap items-baseline gap-x-2">
          <Cena iznos={p.cena} />
          {p.staraCena && <StaraCena iznos={p.staraCena} />}
        </span>
        <RokKratko className="text-meta text-tamna" />
      </div>
    </Link>
  );
}

const obecanja = [
  { Ikona: Truck, naslov: "Stiže za 1 do 2 dana", tekst: "Roba čeka u magacinu u Srbiji." },
  { Ikona: Banknote, naslov: "Plaćaš pouzećem", tekst: "Kuriru, kad paket stigne." },
  { Ikona: RotateCcw, naslov: "Povraćaj 14 dana", tekst: "Bez pitanja i komplikacija." },
  { Ikona: MessageCircle, naslov: "Podrška na srpskom", tekst: "Pravi ljudi, brz odgovor." },
];

export function Hero() {
  const [prvi, ...ostali] = istaknuti;
  return (
    <section aria-labelledby="hero-naslov" className="mx-auto max-w-[1520px] px-2.5 pt-2 md:px-4 md:pt-4 lg:px-[52px]">
      <div className="grid gap-8 overflow-hidden rounded-[28px] bg-plava p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-12">
        <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
          <h1
            id="hero-naslov"
            className="text-display text-white md:text-display-d"
          >
            <span className="block">Naručiš danas,</span> <span className="block">stiže sutra.</span>
          </h1>
          <p className="mt-5 max-w-[70ch] text-body text-white md:text-h3-d md:font-normal">
            Stvari za dom, tehniku, modu i sport, već u našem magacinu u Srbiji. Plaćaš kuriru kad
            paket stigne.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#akcije"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-limeta px-6 text-button text-tamna transition-[background-color,transform] hover:bg-limeta-tamnija active:scale-[0.97]"
            >
              Pogledaj ponudu
              <ArrowRight className="size-5" aria-hidden="true" />
            </a>
            <a
              href="#kategorije"
              className="inline-flex h-12 items-center rounded-full px-5 text-button text-white transition-colors hover:bg-white/10"
            >
              Sve kategorije
            </a>
          </div>

          <Isporuka className="mt-8 max-w-[34rem] rounded-2xl bg-plava-tamnija px-5 py-4 text-body text-white" />
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:grid-rows-[auto_auto] sm:overflow-visible sm:px-0 sm:pb-0 [&>*]:w-[70vw] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto">
            <Plocica p={prvi} velika prioritet />
            {ostali.slice(0, 2).map((p) => (
              <Plocica key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 rounded-[28px] bg-svetla p-6 md:grid-cols-4 md:p-8">
        {obecanja.map(({ Ikona, naslov, tekst }) => (
          <li key={naslov} className="flex items-start gap-3">
            <Ikona className="mt-0.5 size-6 shrink-0 text-plava" aria-hidden="true" />
            <span>
              <span className="block text-card font-semibold text-tamna md:text-card-d md:font-semibold">{naslov}</span>
              <span className="block text-meta font-normal text-tamna">{tekst}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
