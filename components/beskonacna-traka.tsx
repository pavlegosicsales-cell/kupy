import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/*
 * Beskonačna traka (OneThing Ticker): sadržaj se ponavlja dva puta i klizi ulevo za pola širine.
 * trajanje = sekunde za jedan krug. Staje na hover. Sa smanjenim kretanjem stoji (globalno pravilo).
 */
export function BeskonacnaTraka({
  children,
  trajanje = 40,
  razmak = "gap-6",
  maska = false,
  className,
}: {
  children: ReactNode;
  trajanje?: number;
  razmak?: string;
  maska?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("group/traka overflow-hidden", className)}
      style={maska ? { maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" } : undefined}
    >
      <div
        className={cn("flex w-max animate-[kupy-traka_var(--trajanje)_linear_infinite] group-hover/traka:[animation-play-state:paused]", razmak)}
        style={{ "--trajanje": `${trajanje}s` } as React.CSSProperties}
      >
        <div className={cn("flex shrink-0", razmak)}>{children}</div>
        <div className={cn("flex shrink-0", razmak)} aria-hidden="true" inert>
          {children}
        </div>
      </div>
    </div>
  );
}
