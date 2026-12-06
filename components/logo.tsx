import { cn } from "@/lib/utils";

/** Znak: paket iz kontejnera (izometrijska kutija sa trakom) u plavom kvadratu. */
export function KupyZnak({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width="100" height="100" rx="26" fill="#2F5BFF" />
      <polygon points="50,20 81,35.5 50,51 19,35.5" fill="#C6FF3D" />
      <polygon points="19,35.5 50,51 50,84 19,68.5" fill="#FFFFFF" />
      <polygon points="50,51 81,35.5 81,68.5 50,84" fill="#C9D3FF" />
      <polygon points="38.2,25.9 41.9,24 72.9,39.5 69.2,41.4" fill="#2F5BFF" />
      <polygon points="69.2,41.4 72.9,39.5 72.9,48.5 69.2,50.4" fill="#2F5BFF" />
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
      <KupyZnak className={mali ? "size-7" : "size-9"} />
      <span
        className={cn(
          mali ? "text-[1.375rem]" : "text-[1.75rem]",
          "leading-none font-extrabold tracking-[-0.04em]",
          tamnaPodloga ? "text-white" : "text-tamna",
        )}
      >
        kup<span className={tamnaPodloga ? "text-limeta" : "text-plava"}>y</span>
      </span>
    </span>
  );
}
