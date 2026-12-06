import type { Metadata } from "next";
import { PrijavaForma } from "@/components/prijava";

export const metadata: Metadata = { title: "Prijava · Kupy" };

/* Prijava kao strana (za direktan link); iz headera se otvara isti sadržaj u prozoru. */
export default function PrijavaStrana() {
  return (
    <main className="flex-1 px-4 py-10 md:py-16">
      <div className="mx-auto w-full max-w-[440px] rounded-[20px] border border-line p-5 md:p-8">
        <h1 className="mb-2 text-[22px] leading-7 font-bold text-ink">Prijavi se brojem telefona</h1>
        <PrijavaForma />
      </div>
    </main>
  );
}
