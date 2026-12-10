import type { Metadata } from "next";
import { PrijavaForma } from "@/components/prijava";

export const metadata: Metadata = { title: "Prijava · Kupy" };

/* Prijava kao strana (za direktan link); iz headera se otvara isti sadržaj u prozoru. */
export default function PrijavaStrana() {
  return (
    <main className="flex-1 px-4 py-10 md:py-16">
      <div className="mx-auto w-full max-w-[440px] rounded-[25px] border border-line bg-surface p-5 md:p-[30px]">
        <h1 className="mb-2 text-[25px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">Prijavi se brojem telefona</h1>
        <PrijavaForma />
      </div>
    </main>
  );
}
