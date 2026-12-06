import type { Metadata } from "next";
import { PotvrdaPorudzbine } from "@/components/potvrda-porudzbine";

export const metadata: Metadata = { title: "Porudžbina primljena · Kupy" };

export default function Primljena() {
  return <PotvrdaPorudzbine />;
}
