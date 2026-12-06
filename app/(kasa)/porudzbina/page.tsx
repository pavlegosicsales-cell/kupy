import type { Metadata } from "next";
import { FormaPorudzbine } from "@/components/forma-porudzbine";

export const metadata: Metadata = { title: "Porudžbina · Kupy" };

export default function Porudzbina() {
  return <FormaPorudzbine />;
}
