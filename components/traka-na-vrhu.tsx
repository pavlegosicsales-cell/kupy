import { Fragment } from "react";
import { BeskonacnaTraka } from "@/components/beskonacna-traka";

/*
 * Traka na vrhu (OneThing "Offer Text"): plava #015AFD, visina 39px, Switzer 14px beli,
 * poruke odvojene tačkom, beskonačno klize ulevo.
 */
const poruke = ["Stiže za 1–2 dana", "Plaćaš pouzećem, kad paket stigne", "Roba je već u magacinu u Srbiji", "Bez carine i čekanja", "14 dana za odustanak"];

export function TrakaNaVrhu() {
  return (
    <div className="h-[39px] bg-brand text-[14px] leading-[39px] text-white">
      <BeskonacnaTraka trajanje={45} razmak="gap-10" className="h-full">
        {poruke.map((p) => (
          <Fragment key={p}>
            <span className="whitespace-nowrap">{p}</span>
            <span aria-hidden="true" className="font-medium">
              •
            </span>
          </Fragment>
        ))}
      </BeskonacnaTraka>
    </div>
  );
}
