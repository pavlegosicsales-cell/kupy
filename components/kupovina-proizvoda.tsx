"use client";

import { useEffect, useRef, useState } from "react";
import { BlokPoverenja } from "@/components/blok-poverenja";
import { Cena, StaraCena } from "@/components/cena";
import { dugme } from "@/components/dugme";
import { Kolicina } from "@/components/kolicina";
import { Varijante } from "@/components/varijante";
import { dodajUKorpu } from "@/lib/korpa";
import { letiUKorpu } from "@/lib/leti-u-korpu";
import { rsd } from "@/lib/pregled";
import { kljucStavke, podrazumevaneOpcije, type Proizvod } from "@/lib/proizvodi";
import { otvoriKorpu } from "@/lib/slojevi";
import { cn } from "@/lib/utils";

/*
 * Odluka na stranici proizvoda: cena (price-lg) sa uštedom, varijante, količina + "Dodaj u korpu",
 * blok poverenja. Na telefonu, kad glavno dugme izađe iz ekrana, dole se zalepi traka 72px sa cenom i dugmetom.
 */
export function KupovinaProizvoda({ p }: { p: Proizvod }) {
  const [izabrano, setIzabrano] = useState(() => podrazumevaneOpcije(p));
  const [kolicina, setKolicina] = useState(1);
  const [dodato, setDodato] = useState(false);
  const [trakaVidljiva, setTrakaVidljiva] = useState(false);
  const glavno = useRef<HTMLDivElement>(null);
  const usteda = p.staraCena ? p.staraCena - p.cena : 0;

  useEffect(() => {
    const el = glavno.current;
    if (!el) return;
    // koren produžen daleko nadole: "seče se" dok je dugme ispod vrha ekrana, pa i skok skrola (link, povratak) okine promenu
    const io = new IntersectionObserver(([e]) => setTrakaVidljiva(!e.isIntersecting), { rootMargin: "0px 0px 100000px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dodaj = () => {
    if (dodato) return;
    setDodato(true);
    const kljuc = kljucStavke(p, izabrano);
    const kol = kolicina;
    const opis = [p.naziv, ...Object.values(izabrano)].join(", ");
    letiUKorpu(document.querySelector<HTMLElement>("[data-slika-proizvoda]"), p.slika, () => {
      dodajUKorpu(kljuc, kol);
      otvoriKorpu(opis);
      setTimeout(() => setDodato(false), 1500);
    });
  };

  const natpis = dodato ? "Dodato u korpu" : "Dodaj u korpu";

  return (
    <>
      <div className="mt-5 border-t border-line pt-5">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Cena iznos={p.cena} velika />
          {p.staraCena && <StaraCena iznos={p.staraCena} className="!text-[15px]" />}
          {usteda > 0 && (
            <span className="inline-flex h-6 items-center rounded-[6px] bg-deal px-2 text-[12px] font-bold text-ink">Ušteda {rsd(usteda)}</span>
          )}
        </div>
        <p className="mt-1 text-[13px] leading-[18px] text-ink-muted">Konačna cena sa PDV-om</p>
      </div>

      {(p.opcije ?? []).map((o) => (
        <Varijante key={o.naziv} o={o} vrednost={izabrano[o.naziv]} promeni={(v) => setIzabrano((s) => ({ ...s, [o.naziv]: v }))} className="mt-5" />
      ))}

      <div ref={glavno} className="mt-6 flex gap-3">
        <Kolicina vrednost={kolicina} promeni={setKolicina} />
        <button type="button" onClick={dodaj} className={cn(dugme.primary, "flex-1", dodato && "!bg-success")}>
          {natpis}
        </button>
      </div>

      <BlokPoverenja className="mt-5" />

      {/* telefon: zalepljena traka na dnu */}
      <div
        aria-hidden={!trakaVidljiva}
        inert={!trakaVidljiva}
        className={cn(
          "fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-line bg-surface px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-200 ease-out md:hidden",
          trakaVidljiva ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="min-w-0 flex-1">
          <Cena iznos={p.cena * kolicina} />
          {p.staraCena && <StaraCena iznos={p.staraCena * kolicina} className="ml-2" />}
        </div>
        <button type="button" onClick={dodaj} className={cn(dugme.primary, "px-5", dodato && "!bg-success")}>
          {natpis}
        </button>
      </div>
    </>
  );
}
