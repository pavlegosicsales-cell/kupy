"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, User } from "lucide-react";
import { KorpaIkona } from "@/components/korpa-ikona";
import { Pretraga } from "@/components/pretraga";
import { KorpaBrojac } from "@/components/korpa-brojac";
import { KupyLogo } from "@/components/logo";
import { cn } from "@/lib/utils";

/*
 * Header (Kupy Header): beo, 72px, linija line ispod; senka shadow-sticky tek kad se skroluje.
 * Linkovi 15px 500 ink-secondary, hover ink + linija 2px; "Akcije" ima lime kvadratić 8px.
 * Nalog i Korpa: ikonica 22px iznad labele 12px. Telefon: meni, logo, nalog i korpa u redu 56px, pretraga ispod.
 */
const linkovi = [
  { href: "#kategorije", label: "Kategorije" },
  { href: "#akcije", label: "Akcije", akcija: true },
  { href: "#novo", label: "Novo" },
];

const dugmeGlave =
  "relative inline-flex min-w-10 flex-col md:min-w-14 items-center gap-0.5 rounded-[10px] px-2 py-1.5 text-[12px] leading-4 font-medium text-ink transition-colors duration-150 ease-out hover:bg-surface-muted";

export function Zaglavlje() {
  const [skrolovano, setSkrolovano] = useState(false);
  useEffect(() => {
    const naSkrol = () => setSkrolovano(window.scrollY > 4);
    naSkrol();
    window.addEventListener("scroll", naSkrol, { passive: true });
    return () => window.removeEventListener("scroll", naSkrol);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b border-line bg-surface transition-shadow duration-200 ease-out",
        skrolovano && "shadow-sticky",
      )}
    >
      <div className="mx-auto flex h-14 w-full max-w-[1288px] items-center gap-2 px-4 md:h-[72px] md:gap-6 md:px-6">
        <a href="#kategorije" aria-label="Kategorije" className="-ml-2 grid size-10 place-items-center rounded-[10px] text-ink hover:bg-surface-muted md:hidden">
          <Menu className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
        </a>

        <Link href="/" aria-label="Kupy, početna" className="shrink-0 rounded-[10px]">
          <KupyLogo mali />
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {linkovi.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="inline-flex items-center border-b-2 border-transparent py-1.5 text-[15px] font-medium text-ink-secondary transition-colors duration-150 ease-out hover:border-ink hover:text-ink"
                >
                  {l.akcija && <span aria-hidden="true" className="mr-1.5 size-2 rounded-[2px] bg-deal shadow-[inset_0_0_0_1px_rgba(14,19,48,.25)]" />}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Pretraga className="hidden max-w-[560px] flex-1 md:block" />

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <a href="/prijava" className={dugmeGlave}>
            <User className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden md:inline">Prijavi se</span>
            <span className="sr-only md:hidden">Prijavi se</span>
          </a>
          <a href="/korpa" className={dugmeGlave}>
            <KorpaIkona />
            <KorpaBrojac />
            <span className="hidden md:inline">Korpa</span>
            <span className="sr-only md:hidden">Korpa</span>
          </a>
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden">
        <Pretraga />
      </div>
    </header>
  );
}
