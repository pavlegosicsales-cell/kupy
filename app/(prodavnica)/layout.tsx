import { Suspense } from "react";
import { DonjaNavigacija } from "@/components/donja-navigacija";
import { Futer } from "@/components/futer";
import { Zaglavlje } from "@/components/zaglavlje";

/* Prodavnica: header (sa trakom na vrhu), sadržaj, futer, donja traka na telefonu. Porudžbina ima svoj svedeni header (app/(kasa)). */
export default function ProdavnicaLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Zaglavlje />
      {children}
      <Futer />
      <Suspense fallback={null}>
        <DonjaNavigacija />
      </Suspense>
    </>
  );
}
