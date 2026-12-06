import { TrakaNaVrhu } from "@/components/traka-na-vrhu";
import { Zaglavlje } from "@/components/zaglavlje";
import { BanerSlajder } from "@/components/baner-slajder";
import { CipoviKategorija } from "@/components/cipovi-kategorija";
import { TrakaPoverenja } from "@/components/traka-poverenja";
import { TrakaProizvoda } from "@/components/traka-proizvoda";
import { uTrendu } from "@/lib/proizvodi";

/* Početna (Kupy HomePage): traka → header → baner → čipovi → poverenje → proizvodi. Cela strana je bela. */
export default function Pocetna() {
  return (
    <>
      <TrakaNaVrhu />
      <Zaglavlje />
      <main className="flex flex-1 flex-col pb-16 pt-4 md:pb-24 md:pt-6">
        <BanerSlajder />
        <div className="mt-6 md:mt-8">
          <CipoviKategorija />
        </div>
        <div className="mt-6 md:mt-8">
          <TrakaPoverenja />
        </div>
        <div className="mt-10 md:mt-14">
          <TrakaProizvoda naslov="Proizvodi u trendu" proizvodi={uTrendu} />
        </div>
      </main>
    </>
  );
}
