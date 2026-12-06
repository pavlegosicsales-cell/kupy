import type { Metadata } from "next";
import { StranaKorpe } from "@/components/strana-korpe";

export const metadata: Metadata = { title: "Korpa · Kupy" };

export default function Korpa() {
  return <StranaKorpe />;
}
