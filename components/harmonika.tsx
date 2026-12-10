"use client";

import { useState, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Harmonika (OneThing "Faq Stack" i detalji proizvoda): siva kartica #F7F7F7 radius 15, padding 10, razmak 10;
 * redovi beli radius 10, pitanje 15px 500, "+" se okrene u "×". Otvara se glatko (grid 0fr → 1fr).
 */
export type Stavka = { pitanje: string; odgovor: ReactNode; ikona?: ReactNode };

export function Harmonika({ stavke, className, prvaOtvorena }: { stavke: Stavka[]; className?: string; prvaOtvorena?: boolean }) {
  const [otvoreno, setOtvoreno] = useState<number | null>(prvaOtvorena ? 0 : null);
  return (
    <div className={cn("flex flex-col gap-2.5 rounded-[15px] bg-surface-subtle p-2.5", className)}>
      {stavke.map((s, i) => {
        const o = otvoreno === i;
        return (
          <div key={s.pitanje} className="rounded-[10px] bg-surface">
            <h3 className="font-sans tracking-normal">
              <button
                type="button"
                aria-expanded={o}
                onClick={() => setOtvoreno(o ? null : i)}
                className="flex w-full items-center gap-2.5 px-5 py-[18px] text-left text-[15px] leading-[1.4] font-medium text-ink"
              >
                {s.ikona}
                <span className="flex-1">{s.pitanje}</span>
                <Plus className={cn("size-[18px] shrink-0 text-ink/60 transition-transform duration-300 ease-out", o && "rotate-45")} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </h3>
            <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", o ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden" inert={!o}>
                <div className="px-5 pb-5 text-[15px] leading-[1.5] text-ink-secondary">{s.odgovor}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
