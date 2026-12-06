"use client";

import { Minus, Plus } from "lucide-react";
import { NAJVISE_KOMADA } from "@/lib/korpa";
import { cn } from "@/lib/utils";

/** Birač količine (Kupy QuantityStepper): okvir line-strong, radius 10, visina 48 (mali 36). */
export function Kolicina({
  vrednost,
  promeni,
  mali,
  min = 1,
  oznaka = "Količina",
  className,
}: {
  vrednost: number;
  promeni: (n: number) => void;
  mali?: boolean;
  min?: number;
  oznaka?: string;
  className?: string;
}) {
  const dugme = cn(
    "grid place-items-center rounded-[9px] text-ink transition-colors duration-150 ease-out hover:bg-surface-muted disabled:text-ink-muted disabled:opacity-40 disabled:hover:bg-transparent",
    mali ? "size-[34px]" : "size-[46px]",
  );
  return (
    <div role="group" aria-label={oznaka} className={cn("inline-flex shrink-0 items-center rounded-[10px] border border-line-strong bg-surface", className)}>
      <button type="button" aria-label="Smanji količinu" disabled={vrednost <= min} onClick={() => promeni(vrednost - 1)} className={dugme}>
        <Minus className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
      <output aria-live="polite" className={cn("text-center font-semibold text-ink tabular-nums", mali ? "w-7 text-[15px]" : "w-8 text-[16px]")}>
        {vrednost}
      </output>
      <button type="button" aria-label="Povećaj količinu" disabled={vrednost >= NAJVISE_KOMADA} onClick={() => promeni(vrednost + 1)} className={dugme}>
        <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
