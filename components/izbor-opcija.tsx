"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { BlokPoverenja } from "@/components/blok-poverenja";
import { CenaRed } from "@/components/cena";
import { dugme, link } from "@/components/dugme";
import { Kolicina } from "@/components/kolicina";
import { SlikaProizvoda } from "@/components/slika-proizvoda";
import { Sloj, SlojGlava, type Zatvori } from "@/components/sloj";
import { Varijante } from "@/components/varijante";
import { ocistiIzbor, useIzbor, type Izbor } from "@/lib/izbor";
import { dodajUKorpu } from "@/lib/korpa";
import { letiUKorpu, smanjenoKretanje } from "@/lib/leti-u-korpu";
import { rsd } from "@/lib/pregled";
import { kljucStavke, podrazumevaneOpcije } from "@/lib/proizvodi";
import { otvoriKorpu } from "@/lib/slojevi";

/*
 * Panel "Izaberi opcije" (Kupy OptionsDrawer): mini proizvod, varijante, blok poverenja, link na detalje;
 * dno: količina 48px + "Dodaj u korpu · cena" (prati količinu). Posle dodavanja: panel se zatvori,
 * slika odleti do korpe u zaglavlju, otvori se bočna korpa sa porukom "Dodato u korpu".
 */
export function IzborOpcija() {
  const izbor = useIzbor();
  return (
    <Sloj otvoren={izbor?.br ?? null} naZatvoreno={ocistiIzbor} naslovId="izbor-naslov">
      {(zatvori) => izbor && <Sadrzaj izbor={izbor} zatvori={zatvori} />}
    </Sloj>
  );
}

function Sadrzaj({ izbor, zatvori }: { izbor: Izbor; zatvori: Zatvori }) {
  const { p } = izbor;
  const [izabrano, setIzabrano] = useState(() => podrazumevaneOpcije(p));
  const [kolicina, setKolicina] = useState(1);
  const [dodato, setDodato] = useState(false);

  const dodaj = () => {
    if (dodato) return;
    setDodato(true);
    const kljuc = kljucStavke(p, izabrano);
    const kol = kolicina;
    const opis = [p.naziv, ...Object.values(izabrano)].join(", ");
    const izvor = izbor.izvor?.querySelector<HTMLElement>("[data-izvor-slika]") ?? izbor.izvor;
    setTimeout(
      () =>
        zatvori(() =>
          letiUKorpu(izvor, p.slika, () => {
            dodajUKorpu(kljuc, kol);
            otvoriKorpu(opis);
          }),
        ),
      smanjenoKretanje() ? 0 : 120,
    );
  };

  return (
    <>
      <SlojGlava id="izbor-naslov" naslov="Izaberi opcije" zatvori={zatvori} />

      <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 md:px-6 md:py-6">
        <div className="flex gap-4">
          <SlikaProizvoda p={p} velicina="size-[88px]" sizes="88px" />
          <div className="min-w-0 pt-0.5">
            <p className="line-clamp-2 text-[15px] leading-[22px] font-medium text-ink">{p.naziv}</p>
            <p className="mt-0.5 text-[13px] leading-[18px] text-ink-muted">Na stanju · Stiže za 1–2 dana</p>
            <CenaRed iznos={p.cena} stara={p.staraCena} className="mt-1" />
          </div>
        </div>

        {(p.opcije ?? []).map((o) => (
          <Varijante key={o.naziv} o={o} vrednost={izabrano[o.naziv]} promeni={(v) => setIzabrano((s) => ({ ...s, [o.naziv]: v }))} />
        ))}

        <BlokPoverenja />

        <Link href={`/proizvod/${p.slug}`} onClick={() => zatvori()} className={`${link} text-[15px]`}>
          Pogledaj sve detalje proizvoda
          <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>

      <div className="flex shrink-0 gap-3 border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 md:px-6 md:pb-6">
        <Kolicina vrednost={kolicina} promeni={setKolicina} />
        <button type="button" onClick={dodaj} disabled={dodato} className={`${dugme.primary} min-w-0 flex-1 px-4 disabled:!bg-success disabled:!text-white`}>
          {dodato ? (
            "Dodato u korpu"
          ) : (
            <>
              Dodaj u korpu<span className="hidden min-[420px]:inline"> · {rsd(p.cena * kolicina)}</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
