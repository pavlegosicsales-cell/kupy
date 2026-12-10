import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { rsd, type zbir } from "@/lib/pregled";
import { cn } from "@/lib/utils";

/*
 * Pregled porudžbine (Kupy OrderSummary): surface-subtle panel, proizvodi, popust, dostava, ukupno 24px 800,
 * napomena, dugme (dolazi spolja), tri kratke garancije. Dostava je uvek broj (350 RSD je NACRT).
 */
export function PregledPorudzbine({
  z,
  dugme,
  napomena = "PDV je uračunat u cenu.",
  iznad,
  className,
}: {
  z: ReturnType<typeof zbir>;
  dugme?: ReactNode;
  napomena?: string;
  iznad?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[25px] bg-surface-subtle p-5 md:p-[30px]", className)}>
      <h2 className="text-[22px] leading-[1.2] font-semibold text-ink md:text-[25px]">Pregled porudžbine</h2>
      {iznad}
      <dl className="mt-4 space-y-2 text-[15px] leading-[22px]">
        <div className="flex justify-between text-ink-secondary">
          <dt>Proizvodi ({z.komada})</dt>
          <dd className="tabular-nums text-ink">{rsd(z.bezPopusta)}</dd>
        </div>
        {z.popust > 0 && (
          <div className="flex justify-between text-ink-secondary">
            <dt>Popust</dt>
            <dd className="tabular-nums font-semibold text-success">−{rsd(z.popust)}</dd>
          </div>
        )}
        <div className="flex justify-between text-ink-secondary">
          <dt>Dostava</dt>
          <dd className="tabular-nums text-ink">{rsd(z.dostava)}</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-white pt-3">
          <dt className="text-[16px] font-semibold text-ink">Ukupno</dt>
          <dd className="font-display text-[25px] leading-[30px] font-semibold tracking-[-0.02em] text-ink tabular-nums">{rsd(z.ukupno)}</dd>
        </div>
      </dl>
      <p className="mt-1 text-right text-[13px] leading-[18px] text-ink-muted">{napomena}</p>
      {dugme && <div className="mt-5">{dugme}</div>}
      <ul className="mt-5 space-y-2 text-[14px] leading-5 text-ink-secondary">
        {["Plaćaš kuriru kad paket stigne", "Roba je već u Srbiji, bez carine", "14 dana za odustanak"].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <span className="grid size-[18px] shrink-0 place-items-center rounded-full bg-ink text-white"><Check className="size-3" strokeWidth={2.5} aria-hidden="true" /></span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
