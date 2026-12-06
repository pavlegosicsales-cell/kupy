import { cn } from "@/lib/utils";

const broj = (n: number) => n.toLocaleString("sr-RS", { maximumFractionDigits: 0 });

/**
 * Cena po Kupy pravilima: "1.299 RSD", tabelarne cifre, broj 800, valuta ~60% u 600,
 * nedeljivi razmak pre RSD, boja tamna (nikad plava ni crvena).
 */
export function Cena({
  iznos,
  velika = false,
  className,
}: {
  iznos: number;
  velika?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "whitespace-nowrap text-tamna tabular-nums",
        velika ? "text-price-lg md:text-price-lg-d" : "text-price md:text-price-d",
        className,
      )}
    >
      {broj(iznos)}
      {" "}
      <span className="text-[0.6em] font-semibold tracking-normal">RSD</span>
    </span>
  );
}

/** Stara cena: 13px, 400, precrtana, siva #6B7194, uvek manja od nove. */
export function StaraCena({ iznos, className }: { iznos: number; className?: string }) {
  return (
    <span className={cn("whitespace-nowrap text-[13px] leading-[18px] font-normal text-siva line-through tabular-nums", className)}>
      {broj(iznos)}
      {" "}RSD
    </span>
  );
}

/**
 * Bedž popusta kao cenovna etiketa: šiljat levi kraj sa probušenom rupicom (kroz nju se vidi
 * podloga, pravi otvor preko maske), "−35%" 800 tamno na limeti. Senka ide na omot jer
 * clip-path seče senku samog elementa.
 */
export function BedzPopusta({ procenat, className }: { procenat: number; className?: string }) {
  return (
    <span className={cn("inline-flex drop-shadow-[0_1px_1.5px_rgba(14,19,48,0.28)]", className)}>
      <span
        className="inline-flex h-6 items-center rounded-r-[5px] bg-limeta pl-[17px] pr-2 text-[13px] leading-none font-extrabold text-tamna tabular-nums [clip-path:polygon(9px_0,100%_0,100%_100%,9px_100%,0_50%)] [mask:radial-gradient(circle_2.25px_at_10px_50%,transparent_92%,#000_100%)]"
      >
        −{procenat}%
      </span>
    </span>
  );
}
