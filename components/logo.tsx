import { cn } from "@/lib/utils";

/** Znak "Paket" (Kupy/assets/Logos/kupy-ikonica.svg): izometrijska kutija sa trakom u plavom kvadratu. Boje se ne menjaju. */
export function KupyZnak({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 144 144" className={className} aria-hidden="true">
      <rect width="144" height="144" rx="38" fill="#2F5BFF" />
      <path d="M72 22 L118 46 L72 70 L26 46 Z" fill="#C6FF3D" />
      <path d="M26 46 L72 70 V122 L26 98 Z" fill="#FFFFFF" />
      <path d="M118 46 L72 70 V122 L118 98 Z" fill="#C9D5FF" />
      <path d="M49 34 L95 58 V74" stroke="#2F5BFF" strokeWidth="7" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

/** Pun logo: znak + natpis "kupy" (Inter ExtraBold, "y" u boji). */
export function KupyLogo({
  tamnaPodloga = false,
  mali = false,
  className,
}: {
  tamnaPodloga?: boolean;
  mali?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center", mali ? "gap-1.5" : "gap-2", className)}>
      <KupyZnak className={mali ? "size-[30px]" : "size-9"} />
      <span
        className={cn(
          mali ? "text-[26px]" : "text-[1.75rem]",
          "leading-none font-extrabold tracking-[-0.04em]",
          tamnaPodloga ? "text-white" : "text-tamna",
        )}
      >
        kup<span className={tamnaPodloga ? "text-deal" : "text-brand"}>y</span>
      </span>
    </span>
  );
}
