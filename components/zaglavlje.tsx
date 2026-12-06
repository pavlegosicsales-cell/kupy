"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { KorpaIkona } from "@/components/korpa-ikona";
import { AccountIcon } from "@/components/ui/account-icon";
import { Pretraga } from "@/components/pretraga";
import { KorpaBrojac } from "@/components/korpa-brojac";
import { KupyLogo } from "@/components/logo";
import { otvoriKorpu, otvoriPrijavu } from "@/lib/slojevi";
import { cn } from "@/lib/utils";

/*
 * Header. Veličine su kao pre dizajn sistema (Pavle 06.12.): visina 56/64px, logo mali, linkovi 14px,
 * ikonice 20px sa natpisom pored, pretraga popunjava prostor. Iz dizajn sistema ostaju linija ispod,
 * senka pri skrolu i lime kvadratić kod "Akcije".
 */
const linkovi = [
  { href: "/kategorija/sve", label: "Kategorije" },
  { href: "/kategorija/sve?ponuda=akcija", label: "Akcije", akcija: true },
  { href: "/kategorija/sve?sort=popust", label: "Najbolje cene" },
];

const link =
  "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[14px] font-medium text-ink transition-colors duration-150 ease-out hover:text-brand";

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
      <div className="mx-auto flex h-14 w-full max-w-[1288px] items-center gap-5 px-4 md:h-16 md:px-6">
        <Link href="/kategorija/sve" aria-label="Kategorije" className="-ml-1.5 -mr-3 grid size-9 place-items-center rounded-lg text-ink md:hidden">
          <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </Link>

        <Link href="/" aria-label="Kupy, početna" className="shrink-0 rounded-lg">
          <KupyLogo mali />
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {linkovi.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex items-center rounded-full px-3 py-1.5 text-[14px] font-medium text-ink transition-colors duration-150 ease-out hover:text-brand">
                  {l.akcija && <span aria-hidden="true" className="mr-1.5 size-2 rounded-[2px] bg-deal shadow-[inset_0_0_0_1px_rgba(14,19,48,.25)]" />}
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Pretraga className="hidden flex-1 md:block lg:mx-4" />

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <a
            href="/prijava"
            className={link}
            onClick={(e) => {
              e.preventDefault();
              otvoriPrijavu();
            }}
          >
            <AccountIcon size={20} aria-hidden="true" />
            <span className="hidden sm:inline">Prijavi se</span>
            <span className="sr-only sm:hidden">Prijavi se</span>
          </a>
          <a
            href="/korpa"
            className={link}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              otvoriKorpu();
            }}
          >
            <span className="relative">
              <KorpaIkona />
              <KorpaBrojac />
            </span>
            <span className="hidden sm:inline">Korpa</span>
            <span className="sr-only sm:hidden">Korpa</span>
          </a>
        </div>
      </div>
      <div className="px-4 pb-2.5 md:hidden">
        <Pretraga />
      </div>
    </header>
  );
}
