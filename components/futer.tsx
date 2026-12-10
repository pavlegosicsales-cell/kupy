import Link from "next/link";
import { Banknote, Package, Truck } from "lucide-react";
import { KupyLogo } from "@/components/logo";
import { MiniProizvod } from "@/components/mini-proizvod";
import { ViberPrijava } from "@/components/viber-prijava";
import { nadjiProizvod } from "@/lib/proizvodi";

/*
 * Futer (OneThing "Footer - Section"): beo, padding 60/25. Gore levo logo + rečenica + Viber prijava,
 * desno mini kartica proizvoda i okrugli bedževi ("Trusted By" → naša obećanja). Dole napomena sitnim
 * slovima, autorska prava, četiri kolone linkova. Strane za pomoć još ne postoje: tekst bez linka.
 */
type Stavka = { tekst: string; href?: string };
const kolone: { naslov: string; stavke: Stavka[] }[] = [
  {
    naslov: "Sekcije",
    stavke: [
      { tekst: "Kako stiže", href: "/#kako-radi" },
      { tekst: "U trendu", href: "/#u-trendu" },
      { tekst: "Akcije", href: "/#akcije" },
      { tekst: "Pitanja", href: "/#pitanja" },
    ],
  },
  {
    naslov: "Kupovina",
    stavke: [
      { tekst: "Sve kategorije", href: "/kategorija/sve" },
      { tekst: "Akcije", href: "/kategorija/sve?ponuda=akcija" },
      { tekst: "Korpa", href: "/korpa" },
      { tekst: "Prijava", href: "/prijava" },
    ],
  },
  { naslov: "Pomoć", stavke: [{ tekst: "Dostava" }, { tekst: "Plaćanje" }, { tekst: "Povrat i reklamacije" }] },
  { naslov: "Kupy", stavke: [{ tekst: "O nama" }, { tekst: "Uslovi kupovine" }, { tekst: "Privatnost" }] },
];

const bedzevi = [
  { Ikona: Truck, naziv: "Stiže za 1–2 dana" },
  { Ikona: Banknote, naziv: "Plaćanje pouzećem" },
  { Ikona: Package, naziv: "Roba u Srbiji" },
];

export function Futer() {
  const p = nadjiProizvod("staklene-posude");
  return (
    <footer className="mt-auto bg-surface py-10 md:py-[60px]">
      <div className="kontejner flex flex-col gap-[60px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex max-w-[400px] flex-col gap-4">
            <KupyLogo />
            <p className="text-[15px] leading-[1.5] text-ink-secondary">Srpska online prodavnica. Roba je već u našem magacinu u Srbiji, a plaćaš kad paket stigne.</p>
            <ViberPrijava />
          </div>
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            {p && <MiniProizvod p={p} className="md:w-[300px]" />}
            <div className="flex flex-col gap-2.5">
              <p className="text-[12px] text-ink-muted">Kupy obećava</p>
              <ul className="flex gap-2.5">
                {bedzevi.map(({ Ikona, naziv }) => (
                  <li key={naziv} title={naziv} className="grid size-12 place-items-center rounded-full border border-ink/70 text-ink">
                    <Ikona className="size-5" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only">{naziv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-10 lg:flex-row lg:justify-between">
          <div className="flex max-w-[380px] flex-col gap-4 text-[12px] leading-[1.4] text-ink-muted">
            <p>Rok, cena dostave i uslovi povrata su nacrt dok prodavnica ne počne sa radom. Slike označene sa „Primer“ su ilustracije.</p>
            <p>© 2026 Kupy. Sva prava zadržana. Naziv firme, adresa, PIB i matični broj dodajemo pre otvaranja.</p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-8 md:grid-cols-4 md:gap-x-16">
            {kolone.map((k) => (
              <div key={k.naslov} className="flex flex-col gap-[15px]">
                <p className="text-[14px] text-ink-muted">{k.naslov}</p>
                <ul className="flex flex-col gap-[15px]">
                  {k.stavke.map((s) => (
                    <li key={s.tekst}>
                      {s.href ? (
                        <Link href={s.href} className="text-[14px] text-ink transition-opacity duration-200 hover:opacity-60">
                          {s.tekst}
                        </Link>
                      ) : (
                        <span className="text-[14px] text-ink/40">{s.tekst}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
