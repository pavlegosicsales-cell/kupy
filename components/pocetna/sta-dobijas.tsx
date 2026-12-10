import { Banknote, FileText, Package, ReceiptText, RotateCcw, Truck } from "lucide-react";
import { KupyPaket } from "@/components/logo";
import { Pojava } from "@/components/pojava";

/*
 * Šta dobijaš (OneThing "Ingredients"): pozadina #D9F7FF, naslov levo i tekst desno, ispod tri stavke levo,
 * veliki paket u sredini (umesto bombone), tri stavke desno. Ikonica 18px, naslov stavke Switzer 18/500, opis 15/70%.
 */
const levo = [
  { Ikona: Truck, naslov: "Stiže za 1–2 dana", tekst: "Roba je već u magacinu u Srbiji, ne čeka se brod iz Kine." },
  { Ikona: Banknote, naslov: "Plaćaš pouzećem", tekst: "Gotovinom kuriru, tek kad paket stigne na vrata." },
  { Ikona: ReceiptText, naslov: "Konačna cena", tekst: "PDV je uračunat, nema carine ni doplate na vratima." },
];
const desno = [
  { Ikona: RotateCcw, naslov: "14 dana za odustanak", tekst: "Predomisliš se? Imaš pravo da vratiš robu po zakonu." },
  { Ikona: FileText, naslov: "Deklaracija na srpskom", tekst: "Uz svaki proizvod ide uputstvo koje možeš da pročitaš." },
  { Ikona: Package, naslov: "Bez naloga", tekst: "Naručiš sa imenom, telefonom i adresom. Lozinka ne treba." },
];

function Stavka({ Ikona, naslov, tekst, kasni }: (typeof levo)[number] & { kasni: number }) {
  return (
    <Pojava kasni={kasni} className="flex max-w-[250px] flex-col gap-3">
      <Ikona className="size-[18px]" strokeWidth={1.5} aria-hidden="true" />
      <div className="flex flex-col gap-2">
        <p className="text-[18px] leading-[1.2] font-medium tracking-[-0.02em]">{naslov}</p>
        <p className="text-[15px] leading-[1.5] text-ink-secondary">{tekst}</p>
      </div>
    </Pojava>
  );
}

export function StaDobijas() {
  return (
    <section className="bg-sky pb-10 pt-10 md:pb-40 md:pt-20">
      <div className="mx-auto flex max-w-[1015px] flex-col gap-[60px] px-[25px] md:gap-20 lg:px-[30px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <Pojava as="h2" className="max-w-[400px] text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
            Šta dobijaš uz svaku porudžbinu?
          </Pojava>
          <Pojava kasni={0.2} as="p" className="max-w-[400px] text-[15px] leading-[1.5] text-ink-secondary md:pt-2 md:text-[16px]">
            Kupovina kao u radnji pored kuće, samo bez odlaska. Isto pravilo važi za svaki proizvod u ponudi.
          </Pojava>
        </div>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-8">
          <div className="flex flex-col gap-10 md:gap-14">
            {levo.map((s, i) => (
              <Stavka key={s.naslov} {...s} kasni={i * 0.1} />
            ))}
          </div>
          <Pojava kasni={0.2} className="order-first mx-auto w-[220px] md:order-none md:w-[300px]">
            <KupyPaket className="w-full -rotate-[10deg] drop-shadow-[0_40px_50px_rgba(1,90,253,0.25)]" />
          </Pojava>
          <div className="flex flex-col gap-10 md:items-end md:gap-14 [&>*]:md:w-[250px]">
            {desno.map((s, i) => (
              <Stavka key={s.naslov} {...s} kasni={i * 0.1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
