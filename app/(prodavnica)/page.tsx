import { Akcije } from "@/components/pocetna/akcije";
import { Hero } from "@/components/pocetna/hero";
import { InfoKartice } from "@/components/pocetna/info-kartice";
import { Izdvojeno } from "@/components/pocetna/izdvojeno";
import { KakoStize } from "@/components/pocetna/kako-stize";
import { KategorijeTraka } from "@/components/pocetna/kategorije-traka";
import { Pitanja } from "@/components/pocetna/pitanja";
import { Poziv } from "@/components/pocetna/poziv";
import { StaDobijas } from "@/components/pocetna/sta-dobijas";
import { TrakaSlika } from "@/components/pocetna/traka-slika";
import { UTrendu } from "@/components/pocetna/u-trendu";

/*
 * Početna po OneThing rasporedu (research/2026-12-10-onething-teardown.md):
 * hero → kategorije → kako stiže → u trendu → akcije → šta dobijaš → info kartice → proizvod nedelje
 * → pitanja → poziv → traka proizvoda (pa futer iz layouta).
 */
export default function Pocetna() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <KategorijeTraka />
      <KakoStize />
      <UTrendu />
      <Akcije />
      <StaDobijas />
      <InfoKartice />
      <Izdvojeno />
      <Pitanja />
      <Poziv />
      <TrakaSlika />
    </main>
  );
}
