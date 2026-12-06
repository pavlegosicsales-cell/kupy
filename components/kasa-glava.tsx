"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Lock } from "lucide-react";
import { KupyLogo } from "@/components/logo";
import { cn } from "@/lib/utils";

/* Svedeni header porudžbine (Kupy Checkout): logo, koraci Korpa → Dostava i plaćanje → Potvrda, katanac. */
const koraci = ["Korpa", "Dostava i plaćanje", "Potvrda"];

export function KasaGlava() {
  const put = usePathname();
  const tren = put.endsWith("/primljena") ? 2 : 1;
  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex h-14 w-full max-w-[1288px] items-center gap-4 px-4 md:h-16 md:px-6">
        <Link href="/" aria-label="Kupy, početna" className="shrink-0 rounded-lg">
          <KupyLogo mali />
        </Link>
        <ol className="mx-auto hidden items-center gap-2 md:flex" aria-label="Koraci porudžbine">
          {koraci.map((k, i) => (
            <li key={k} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className={cn("h-px w-8", i <= tren ? "bg-ink" : "bg-line")} />}
              <span
                aria-current={i === tren ? "step" : undefined}
                className={cn("flex items-center gap-2 text-[14px] font-medium", i <= tren ? "text-ink" : "text-ink-muted")}
              >
                <span
                  className={cn(
                    "grid size-6 place-items-center rounded-full text-[12px] font-bold tabular-nums",
                    i < tren ? "bg-ink text-white" : i === tren ? "bg-brand text-white" : "border border-line-strong text-ink-muted",
                  )}
                >
                  {i < tren ? <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" /> : i + 1}
                </span>
                {i === 0 && tren < 2 ? <Link href="/korpa" className="hover:underline">{k}</Link> : k}
              </span>
            </li>
          ))}
        </ol>
        <p className="ml-auto flex items-center gap-1.5 text-[13px] font-medium text-ink-secondary md:ml-0">
          <Lock className="size-4 text-success" strokeWidth={1.75} aria-hidden="true" />
          Podaci su zaštićeni
        </p>
      </div>
    </header>
  );
}
