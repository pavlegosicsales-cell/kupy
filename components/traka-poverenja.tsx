import { Banknote, RotateCcw, Tag, Truck } from "lucide-react";

/*
 * Traka poverenja (Kupy TrustStrip): 4 kolone u okviru line, radius 14; telefon 2×2.
 * Ikonica 24px ink, naslov 14px 600, opis 13px ink-muted. Tekstovi su nacrti dok Pavle ne potvrdi uslove.
 */
const stavke = [
  { Ikona: Truck, naslov: "Stiže za 1–2 dana", opis: "Roba je već u Srbiji" },
  { Ikona: Banknote, naslov: "Plaćaš pouzećem", opis: "Kad paket stigne na vrata" },
  { Ikona: Tag, naslov: "Konačna cena", opis: "PDV uračunat, bez doplate" },
  { Ikona: RotateCcw, naslov: "Vraćaš lako", opis: "14 dana za odustanak" },
];

export function TrakaPoverenja() {
  return (
    <section id="kako-radi" aria-label="Zašto Kupy" className="scroll-mt-32 mx-auto w-full max-w-[1288px] px-4 md:px-6">
      <ul className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-line lg:grid-cols-4">
        {stavke.map(({ Ikona, naslov, opis }, i) => (
          <li
            key={naslov}
            className={[
              "flex items-start gap-3 px-3 py-3.5 md:px-6 md:py-4",
              i % 2 === 1 ? "border-l border-line" : "",
              i >= 2 ? "border-t border-line lg:border-t-0" : "",
              i === 2 ? "lg:border-l" : "",
            ].join(" ")}
          >
            <Ikona className="mt-px size-6 shrink-0 text-ink" strokeWidth={1.75} aria-hidden="true" />
            <span className="min-w-0">
              <span className="block text-[14px] leading-5 font-semibold text-ink">{naslov}</span>
              <span className="block text-[13px] leading-[18px] text-ink-muted">{opis}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
