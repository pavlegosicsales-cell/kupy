import { Futer } from "@/components/futer";
import { TrakaNaVrhu } from "@/components/traka-na-vrhu";
import { Zaglavlje } from "@/components/zaglavlje";

/* Prodavnica: traka na vrhu, header, sadržaj, futer. Porudžbina ima svoj svedeni header (app/(kasa)). */
export default function ProdavnicaLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <TrakaNaVrhu />
      <Zaglavlje />
      {children}
      <Futer />
    </>
  );
}
