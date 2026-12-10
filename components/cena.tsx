import { cn } from "@/lib/utils";

const broj = (n: number) => n.toLocaleString("sr-RS", { maximumFractionDigits: 0 });

/**
 * Cena (OneThing "$49.00"): Manrope 600, crna, tabelarne cifre, "1.890 RSD". "RSD" manji.
 */
export function Cena({ iznos, velika = false, className }: { iznos: number; velika?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "whitespace-nowrap font-display tracking-[-0.02em] text-ink tabular-nums",
        velika ? "text-price-lg md:text-price-lg-d" : "text-price md:text-price-d",
        className,
      )}
    >
      {broj(iznos)}
      {" "}
      <span className={cn("font-semibold tracking-normal", velika ? "text-[0.5em]" : "text-[12px]")}>RSD</span>
    </span>
  );
}

/** Stara cena (OneThing "$60.00"): Manrope 600, crna 30%, precrtana. */
export function StaraCena({ iznos, className }: { iznos: number; className?: string }) {
  return (
    <span className={cn("whitespace-nowrap font-display text-[13px] leading-[18px] font-semibold text-ink-faint line-through tabular-nums", className)}>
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

/** Bedž popusta: plava pilula (boja trake na vrhu), beli 12px 600, "−24%" pravim minusom. */
export function BedzPopusta({ procenat, className }: { procenat: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-full bg-deal px-2.5 text-[12px] leading-4 font-semibold text-white tabular-nums",
        className,
      )}
    >
      −{procenat}%
    </span>
  );
}

/** Rok isporuke: zeleno, 13px 500, kamion 16px (funkcionalna informacija, ostaje zelena). */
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
