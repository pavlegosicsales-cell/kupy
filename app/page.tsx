import { Banner } from "@/components/ui/banner";
import { Zaglavlje } from "@/components/zaglavlje";
import { TrakaProizvoda } from "@/components/traka-proizvoda";
import { BanerSlajder } from "@/components/baner-slajder";
import { uTrendu } from "@/lib/proizvodi";

export default function Pocetna() {
  return (
    <>
      <Banner
        variant="rainbow"
        height="2.25rem"
        className="bg-tamna px-4 text-[13px] text-white"
        rainbowColors={[
          "rgba(47,91,255,0.95)",
          "transparent",
          "rgba(198,255,61,0.55)",
          "transparent",
          "rgba(47,91,255,0.95)",
          "transparent",
        ]}
      >
        <span>
          <strong className="font-bold text-limeta">Stiže za 1 do 2 dana</strong>, plaćaš pouzećem.
          <span className="hidden sm:inline"> Roba je već u magacinu u Srbiji.</span>
        </span>
      </Banner>
      <Zaglavlje />
      <main className="flex flex-1 flex-col pt-2 md:pt-4">
        <BanerSlajder />
        {/* od proizvoda nadole: svetlo siva pozadina do dna strane */}
        <div className="mt-8 flex-1 bg-pozadina pb-24 md:mt-12">
          <TrakaProizvoda naslov="Proizvodi u trendu" proizvodi={uTrendu} />
        </div>
      </main>
    </>
  );
}
