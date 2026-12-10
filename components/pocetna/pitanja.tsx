import { Harmonika } from "@/components/harmonika";
import { Pojava } from "@/components/pojava";

/*
 * Pitanja (OneThing "FAQ - Section"): naslov u sredini, siva kartica 600px sa belim redovima.
 * Odgovori prate pravila: nepotvrđeni rokovi i cene su označeni kao nacrt.
 */
const pitanja = [
  { pitanje: "Kako plaćam?", odgovor: "Gotovinom kuriru, kad paket stigne. Ništa ne plaćaš unapred i ne treba ti kartica." },
  { pitanje: "Koliko čekam paket?", odgovor: "Roba je već u našem magacinu u Srbiji, pa kurir donosi za 1 do 2 radna dana. Pre dostave te zove." },
  { pitanje: "Da li plaćam carinu?", odgovor: "Ne. Roba je već uvezena i nalazi se u Srbiji, pa nema carine ni doplate na vratima." },
  { pitanje: "Šta ako mi proizvod ne odgovara?", odgovor: "Imaš 14 dana da odustaneš od kupovine, po Zakonu o zaštiti potrošača. Tačan postupak povrata objavljujemo pre otvaranja." },
  { pitanje: "Da li mi treba nalog?", odgovor: "Ne. Naručiš sa imenom, telefonom i adresom. Nalog će biti opcija za praćenje porudžbina." },
  { pitanje: "Koliko košta dostava?", odgovor: "Cenu dostave vidiš u korpi pre nego što naručiš. Konačan cenovnik dostave potvrđujemo pre otvaranja." },
];

export function Pitanja() {
  return (
    <section id="pitanja" className="scroll-mt-28 rounded-b-[20px] py-10 md:pb-[100px] md:pt-[60px]">
      <div className="kontejner flex flex-col items-center gap-[60px]">
        <div className="flex max-w-[560px] flex-col items-center gap-4 text-center">
          <Pojava as="h2" className="text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
            Imaš pitanje? Tu smo.
          </Pojava>
          <Pojava kasni={0.2} as="p" className="text-[15px] leading-[1.5] text-ink-secondary md:text-[16px]">
            Najčešća pitanja pre prve porudžbine.
          </Pojava>
        </div>
        <Pojava kasni={0.2} className="w-full max-w-[600px]">
          <Harmonika stavke={pitanja} />
        </Pojava>
      </div>
    </section>
  );
}
