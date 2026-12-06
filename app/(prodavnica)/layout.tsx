import { Suspense } from "react";
import { DonjaNavigacija } from "@/components/donja-navigacija";
import { Futer } from "@/components/futer";
import { TrakaNaVrhu } from "@/components/traka-na-vrhu";
import { Zaglavlje } from "@/components/zaglavlje";

/* Prodavnica: traka na vrhu, header, sadržaj, futer, donja traka na telefonu. Porudžbina ima svoj svedeni header (app/(kasa)). */
export default function ProdavnicaLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <TrakaNaVrhu />
      <Zaglavlje />
      {children}
      <Futer />
      <Suspense fallback={null}>
        <DonjaNavigacija />
      </Suspense>
    </>
  );
}
