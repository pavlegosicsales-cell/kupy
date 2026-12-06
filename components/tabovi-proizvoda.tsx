"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import type { Proizvod } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/*
 * Opis, Specifikacije, Dostava i povrat, Recenzije. Desktop: tabovi sa ink podvlakom.
 * Telefon: harmonika (grid 0fr → 1fr). Specifikacije u tabeli sa sivom levom kolonom.
 * Recenzije: prazno stanje dok nema pravih kupaca (bez izmišljenih ocena).
 */
export function TaboviProizvoda({ p }: { p: Proizvod }) {
  const delovi: { id: string; naslov: string; sadrzaj: ReactNode }[] = [
    { id: "opis", naslov: "Opis", sadrzaj: <p className="max-w-[68ch] text-[16px] leading-[26px] text-ink-secondary">{p.opis}</p> },
    {
      id: "specifikacije",
      naslov: "Specifikacije",
      sadrzaj: (
        <table className="w-full max-w-[720px] overflow-hidden rounded-[10px] border border-line text-[14px] leading-5">
          <tbody className="divide-y divide-line">
            {p.specifikacije.map(([k, v]) => (
              <tr key={k}>
                <th scope="row" className="w-2/5 bg-surface-subtle px-4 py-3 text-left font-medium text-ink-secondary">
                  {k}
                </th>
                <td className="px-4 py-3 text-ink">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    },
    {
      id: "dostava",
      naslov: "Dostava i povrat",
      sadrzaj: (
        <ul className="max-w-[68ch] list-disc space-y-2 pl-5 text-[16px] leading-[26px] text-ink-secondary marker:text-ink-faint">
          <li>Roba je u magacinu u Srbiji, kurir je donosi za 1 do 2 radna dana.</li>
          <li>Plaćaš kuriru gotovinom kad paket stigne.</li>
          <li>Imaš 14 dana da odustaneš od kupovine, po Zakonu o zaštiti potrošača.</li>
          <li className="text-[14px] text-ink-muted">Cena dostave i tačan rok slanja biće potvrđeni pre otvaranja prodavnice.</li>
        </ul>
      ),
    },
    {
      id: "recenzije",
      naslov: "Recenzije",
      sadrzaj: (
        <div className="max-w-[520px] rounded-[14px] bg-surface-subtle p-6">
          <p className="text-[16px] font-semibold text-ink">Još nema recenzija</p>
          <p className="mt-1 text-[14px] leading-[22px] text-ink-muted">Ocene ostavljaju samo kupci koji su proizvod primili. Prve stižu posle prvih isporuka.</p>
        </div>
      ),
    },
  ];
  const [tab, setTab] = useState("opis");
  const [otvoreno, setOtvoreno] = useState<string | null>("opis");

  // link "Još nema recenzija" ispod naslova otvara tab Recenzije
  useEffect(() => {
    const naHash = () => {
      if (location.hash === "#recenzije") {
        setTab("recenzije");
        setOtvoreno("recenzije");
      }
    };
    naHash();
    window.addEventListener("hashchange", naHash);
    return () => window.removeEventListener("hashchange", naHash);
  }, []);

  return (
    <section id="recenzije" className="mt-12 scroll-mt-24 md:mt-16">
      {/* desktop */}
      <div className="hidden md:block">
        <div role="tablist" aria-label="Detalji proizvoda" className="flex gap-8 border-b border-line">
          {delovi.map((d) => (
            <button
              key={d.id}
              role="tab"
              id={`tab-${d.id}`}
              aria-selected={tab === d.id}
              aria-controls={`panel-${d.id}`}
              onClick={() => setTab(d.id)}
              className={cn(
                "-mb-px border-b-2 pb-3 text-[16px] font-semibold transition-colors duration-150",
                tab === d.id ? "border-ink text-ink" : "border-transparent text-ink-muted hover:text-ink",
              )}
            >
              {d.naslov}
            </button>
          ))}
        </div>
        {delovi.map((d) => (
          <div key={d.id} role="tabpanel" id={`panel-${d.id}`} aria-labelledby={`tab-${d.id}`} hidden={tab !== d.id} className="pt-6">
            {d.sadrzaj}
          </div>
        ))}
      </div>

      {/* telefon */}
      <div className="divide-y divide-line border-y border-line md:hidden">
        {delovi.map((d) => {
          const o = otvoreno === d.id;
          return (
            <div key={d.id}>
              <h2>
                <button
                  type="button"
                  aria-expanded={o}
                  onClick={() => setOtvoreno(o ? null : d.id)}
                  className="flex h-14 w-full items-center justify-between text-left text-[16px] font-semibold text-ink"
                >
                  {d.naslov}
                  <ChevronDown className={cn("size-5 text-ink-muted transition-transform duration-200", o && "rotate-180")} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </h2>
              <div className={cn("grid transition-[grid-template-rows] duration-200 ease-out", o ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                <div className="overflow-hidden" inert={!o}>
                  <div className="pb-5">{d.sadrzaj}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
