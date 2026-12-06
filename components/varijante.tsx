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
      <legend className="mb-2.5 text-[14px] leading-5 text-ink">
        <span className="font-semibold">{o.naziv}:</span> {vrednost}
      </legend>
      <div className="flex flex-wrap gap-2">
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
                    aktivna ? "border-2 border-ink" : "border-line-strong hover:border-ink",
                    v.nemaNaStanju && "border-dashed opacity-50 hover:border-line-strong",
                  )}
                >
                  <span className="size-8 rounded-full shadow-[inset_0_0_0_1px_rgba(14,19,48,0.14)]" style={{ background: v.boja }} />
                  {v.nemaNaStanju && <span className="absolute h-px w-9 rotate-45 bg-ink/60" aria-hidden="true" />}
                </span>
              ) : (
                <span
                  className={cn(
                    "flex h-11 min-w-11 items-center justify-center rounded-[10px] border px-3.5 text-[15px] font-medium tabular-nums transition-colors duration-150 ease-out peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand",
                    aktivna ? "border-2 border-ink px-[13px] font-semibold text-ink" : "border-line-strong text-ink hover:border-ink",
                    v.nemaNaStanju && "border-dashed bg-surface-subtle text-ink-muted line-through hover:border-line-strong",
                  )}
                >
                  {v.oznaka}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
