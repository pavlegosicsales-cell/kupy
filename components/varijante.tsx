"use client";

import type { Opcija } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/*
 * Birač varijanti (Kupy VariantPicker): boja kao krugovi 44px, ostalo kao pravougaonici 44px.
 * Izabrano: okvir 2px ink (ne plavo). Nema na stanju: isprekidano, precrtano, ne može da se izabere.
 */
export function Varijante({
  o,
  vrednost,
  promeni,
  className,
}: {
  o: Opcija;
  vrednost: string;
  promeni: (v: string) => void;
  className?: string;
}) {
  const jeBoja = o.vrednosti.some((v) => v.boja);
  return (
    <fieldset className={className}>
      <legend className="mb-2.5 text-[15px] leading-5 text-ink">
        <span className="font-semibold">{o.naziv}:</span> {vrednost}
      </legend>
      <div className={cn(jeBoja ? "flex flex-wrap gap-2" : "flex flex-col gap-2 rounded-[15px] bg-surface-subtle p-2.5")}>
        {o.vrednosti.map((v) => {
          const aktivna = v.oznaka === vrednost;
          return (
            <label key={v.oznaka} title={v.nemaNaStanju ? `${v.oznaka} (nema na stanju)` : v.oznaka} className={cn("relative", v.nemaNaStanju ? "cursor-not-allowed" : "cursor-pointer")}>
              <input
                type="radio"
                name={o.naziv}
                value={v.oznaka}
                checked={aktivna}
                disabled={v.nemaNaStanju}
                onChange={() => promeni(v.oznaka)}
                className="peer sr-only"
                aria-label={v.nemaNaStanju ? `${v.oznaka}, nema na stanju` : v.oznaka}
              />
              {jeBoja ? (
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full border bg-surface transition-colors duration-150 ease-out peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand",
                    aktivna ? "border-2 border-ink" : "border-line hover:border-ink/40",
                    v.nemaNaStanju && "border-dashed opacity-50 hover:border-line",
                  )}
                >
                  <span className="size-8 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.1)]" style={{ background: v.boja }} />
                  {v.nemaNaStanju && <span className="absolute h-px w-9 rotate-45 bg-ink/60" aria-hidden="true" />}
                </span>
              ) : (
                /* OneThing birač: izabrano belo (radius 12) sa crnom tačkom, ostalo providno */
                <span
                  className={cn(
                    "flex items-center gap-4 rounded-[12px] p-[15px] text-[16px] transition-colors duration-200 ease-out peer-focus-visible:outline-2 peer-focus-visible:outline-brand",
                    aktivna ? "bg-surface font-medium text-ink" : "bg-transparent text-ink-secondary hover:bg-white/60",
                    v.nemaNaStanju && "text-ink-faint hover:bg-transparent",
                  )}
                >
                  <span aria-hidden="true" className={cn("grid size-5 shrink-0 place-items-center rounded-full border", aktivna ? "border-ink" : "border-ink/25 bg-surface")}>
                    {aktivna && <span className="size-3 rounded-full bg-ink" />}
                  </span>
                  <span className="flex-1">{v.oznaka}</span>
                  {v.nemaNaStanju && <span className="text-[13px]">Nema na stanju</span>}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
