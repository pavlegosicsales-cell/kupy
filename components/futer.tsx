import Link from "next/link";
import { Banknote, Package, RotateCcw, Truck } from "lucide-react";
import { KupyLogo } from "@/components/logo";
import { ViberPrijava } from "@/components/viber-prijava";

/*
 * Futer (Kupy Footer): ink pozadina, četiri obećanja sa lime ikonicom (lime samo kao ikonica na tamnom),
 * kolone linkova, Viber prijava telefonom, podaci firme i način plaćanja kao tekstualna oznaka.
 * Strane za pomoć još ne postoje: te stavke su tekst bez linka dok ih ne napišemo (bez mrtvih linkova).
 * Na telefonu kolone postaju harmonika.
 */
const obecanja = [
  { ikona: Truck, naslov: "Stiže za 1–2 dana", tekst: "Roba je već u magacinu u Srbiji." },
  { ikona: Banknote, naslov: "Plaćaš pouzećem", tekst: "Kuriru, kad paket stigne." },
  { ikona: Package, naslov: "Bez carine i čekanja", tekst: "Ništa ne putuje iz inostranstva." },
  { ikona: RotateCcw, naslov: "14 dana za odustanak", tekst: "Po Zakonu o zaštiti potrošača." },
];

type Stavka = { tekst: string; href?: string };
const kolone: { naslov: string; stavke: Stavka[] }[] = [
  {
    naslov: "Kupovina",
    stavke: [
      { tekst: "Sve kategorije", href: "/kategorija/sve" },
      { tekst: "Akcije", href: "/kategorija/sve?ponuda=akcija" },
      { tekst: "Korpa", href: "/korpa" },
    ],
  },
  { naslov: "Pomoć", stavke: [{ tekst: "Dostava" }, { tekst: "Plaćanje" }, { tekst: "Povrat i reklamacije" }, { tekst: "Česta pitanja" }] },
  { naslov: "Kupy", stavke: [{ tekst: "O nama" }, { tekst: "Kako biramo robu" }, { tekst: "Uslovi kupovine" }, { tekst: "Privatnost" }] },
];

const linkKlasa = "text-[14px] leading-5 text-white/78 underline-offset-[3px] hover:text-white hover:underline";

function Lista({ stavke }: { stavke: Stavka[] }) {
  return (
    <ul className="space-y-2.5">
      {stavke.map((s) => (
        <li key={s.tekst}>
          {s.href ? (
            <Link href={s.href} className={linkKlasa}>
              {s.tekst}
            </Link>
          ) : (
            <span className="text-[14px] leading-5 text-white/55">{s.tekst}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function Futer() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="mx-auto w-full max-w-[1288px] px-4 md:px-6">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 border-b border-white/12 py-8 md:grid-cols-4 md:gap-6 md:py-10">
          {obecanja.map(({ ikona: Ikona, naslov, tekst }) => (
            <li key={naslov} className="flex flex-col gap-2 md:flex-row md:gap-3">
              <Ikona className="size-6 shrink-0 text-deal" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="text-[15px] leading-[22px] font-semibold">{naslov}</p>
                <p className="mt-0.5 text-[13px] leading-[18px] text-white/65">{tekst}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid gap-8 py-8 md:grid-cols-[1.3fr_1fr_1fr_1fr_1.5fr] md:gap-8 md:py-12">
          <div>
            <KupyLogo mali tamnaPodloga />
            <p className="mt-3 max-w-[260px] text-[14px] leading-[22px] text-white/78">
              Srpska online prodavnica. Roba je već u našem magacinu u Srbiji.
            </p>
            <p className="mt-3 text-[13px] leading-5 text-white/55">Telefon i Viber: radnim danima (broj dodajemo uskoro)</p>
          </div>

          {/* desktop: kolone; telefon: harmonika */}
          {kolone.map((k) => (
            <div key={k.naslov} className="hidden md:block">
              <h3 className="mb-4 text-[13px] leading-[18px] font-semibold uppercase tracking-[0.06em] text-white/55">{k.naslov}</h3>
              <Lista stavke={k.stavke} />
            </div>
          ))}
          <div className="-my-2 divide-y divide-white/12 border-y border-white/12 md:hidden">
            {kolone.map((k) => (
              <details key={k.naslov} className="group py-1">
                <summary className="flex h-11 cursor-pointer list-none items-center justify-between text-[15px] font-semibold [&::-webkit-details-marker]:hidden">
                  {k.naslov}
                  <span aria-hidden="true" className="text-[20px] font-normal text-white/65 transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="pb-4 pt-1">
                  <Lista stavke={k.stavke} />
                </div>
              </details>
            ))}
          </div>

          <ViberPrijava />
        </div>

        <div className="flex flex-col gap-3 border-t border-white/12 py-6 text-[13px] leading-5 text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Kupy · Naziv firme, adresa, PIB i matični broj (dodajemo pre otvaranja)</p>
          <span className="w-fit rounded-[6px] border border-white/25 px-2 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-white/78">POUZEĆE</span>
        </div>
      </div>
    </footer>
  );
}
