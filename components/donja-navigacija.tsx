"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid, ShoppingCart, UserRound } from "lucide-react";
import { useBrojUKorpi } from "@/lib/korpa";
import { otvoriKorpu, otvoriPrijavu } from "@/lib/slojevi";
import { cn } from "@/lib/utils";

/*
 * Donja traka na telefonu (kao Zalando, Temu, AliExpress mobilni web): Početna, Kategorije, Korpa, Nalog
 * uvek pod palcem. 56px + sigurna zona. Skrivena na proizvodu i korpi, gde dole stoji traka sa dugmetom.
 */
export function DonjaNavigacija() {
  const put = usePathname();
  const broj = useBrojUKorpi();
  if (put.startsWith("/proizvod/") || put === "/korpa") return null;

  const stavka = (aktivna: boolean) =>
    cn(
      "flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] leading-[14px] transition-colors duration-150",
      aktivna ? "font-semibold text-ink" : "font-medium text-ink-muted",
    );
  const ikona = "size-[22px]";

  return (
    <>
      <div aria-hidden="true" className="h-[calc(56px+env(safe-area-inset-bottom))] bg-surface md:hidden" />
      <nav
        aria-label="Brza navigacija"
        className="fixed inset-x-0 bottom-0 z-30 flex h-[calc(56px+env(safe-area-inset-bottom))] border-t border-line bg-white/80 pb-[env(safe-area-inset-bottom)] backdrop-blur-[10px] md:hidden"
      >
        <Link href="/" className={stavka(put === "/")} aria-current={put === "/" ? "page" : undefined}>
          <House className={ikona} strokeWidth={put === "/" ? 2 : 1.75} aria-hidden="true" />
          Početna
        </Link>
        <Link href="/kategorija/sve" className={stavka(put.startsWith("/kategorija"))} aria-current={put.startsWith("/kategorija") ? "page" : undefined}>
          <LayoutGrid className={ikona} strokeWidth={put.startsWith("/kategorija") ? 2 : 1.75} aria-hidden="true" />
          Kategorije
        </Link>
        <button type="button" onClick={() => otvoriKorpu()} className={stavka(false)}>
          <span className="relative">
            <ShoppingCart className={ikona} strokeWidth={1.75} aria-hidden="true" />
            {broj > 0 && (
              <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] leading-none font-semibold text-white ring-2 ring-white tabular-nums">
                {broj}
              </span>
            )}
          </span>
          Korpa
        </button>
        <button type="button" onClick={otvoriPrijavu} className={stavka(put === "/prijava")}>
          <UserRound className={ikona} strokeWidth={1.75} aria-hidden="true" />
          Nalog
        </button>
      </nav>
    </>
  );
}
