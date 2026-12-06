import { Banknote, Package, Truck } from "lucide-react";

/*
 * Traka na vrhu (Kupy AnnouncementBar): puna ink, 32px, tri obećanja sa ikonicom 15px.
 * Bez gradijenta i bez limete. Na telefonu samo prva stavka. Ne lepi se (sticky je samo header).
 */
const stavke = [
  { Ikona: Truck, tekst: "Stiže za 1–2 dana" },
  { Ikona: Banknote, tekst: "Plaćaš pouzećem" },
  { Ikona: Package, tekst: "Roba je već u magacinu u Srbiji" },
];

export function TrakaNaVrhu() {
  return (
    <div className="bg-ink text-[13px] leading-[18px] font-medium text-white">
      <ul className="mx-auto flex h-8 items-center justify-center gap-6 px-4">
        {stavke.map(({ Ikona, tekst }, i) => (
          <li key={tekst} className={i === 0 ? "inline-flex items-center gap-1.5 opacity-[.92]" : "hidden items-center gap-1.5 opacity-[.92] md:inline-flex"}>
            <Ikona className="size-[15px]" strokeWidth={1.75} aria-hidden="true" />
            {tekst}
          </li>
        ))}
      </ul>
    </div>
  );
}
