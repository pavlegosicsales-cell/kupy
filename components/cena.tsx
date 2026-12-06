import { cn } from "@/lib/utils";

const broj = (n: number) => n.toLocaleString("sr-RS", { maximumFractionDigits: 0 });

/**
 * Cena (Kupy Price): uvek ink, 800, tabelarne cifre, "1.890 RSD" sa nedeljivim razmakom.
 * "RSD" ~60% veličine u 600. Nikad plava ni crvena.
 */
export function Cena({ iznos, velika = false, className }: { iznos: number; velika?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap text-ink tabular-nums",
        velika ? "text-price-lg md:text-price-lg-d" : "text-price md:text-price-d",
        className,
      )}
    >
      {broj(iznos)}
      {" "}
      <span className={cn("font-semibold tracking-normal", velika ? "text-[0.56em]" : "text-[12px]")}>RSD</span>
    </span>
  );
}

/** Stara cena: 13px 500, precrtana, ink-faint. Samo na beloj podlozi. */
export function StaraCena({ iznos, className }: { iznos: number; className?: string }) {
  return (
    <span className={cn("whitespace-nowrap text-[13px] leading-[18px] font-medium text-ink-faint line-through tabular-nums", className)}>
      {broj(iznos)}
      {" "}RSD
    </span>
  );
}

/** Cena + stara cena u jednom redu (prelama se kad nema mesta), poravnate po osnovi. */
export function CenaRed({ iznos, stara, className }: { iznos: number; stara?: number; className?: string }) {
  return (
    <span className={cn("flex flex-wrap items-baseline gap-x-2", className)}>
      <Cena iznos={iznos} />
      {stara ? <StaraCena iznos={stara} /> : null}
    </span>
  );
}

/** Bedž popusta (Kupy Badge "deal"): 24px, radius 6, 12px 700, "−24%" pravim minusom. Bez tačkice, bez pilule. */
export function BedzPopusta({ procenat, className }: { procenat: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-[6px] bg-deal px-2 text-[12px] leading-4 font-bold tracking-[0.01em] text-ink tabular-nums",
        className,
      )}
    >
      −{procenat}%
    </span>
  );
}

/** Rok isporuke (Kupy eta): zeleno, 13px 500, kamion 16px. */
export function RokIsporuke({ className, children = "Stiže za 1–2 dana" }: { className?: string; children?: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[13px] leading-[18px] font-medium text-success", className)}>
      <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" />
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" />
        <circle cx="7" cy="18" r="2" />
      </svg>
      {children}
    </span>
  );
}
