"use client";

import Link from "next/link";
import { UserRound } from "lucide-react";
import { KorpaBrojac } from "@/components/korpa-brojac";
import { KorpaIkona } from "@/components/korpa-ikona";
import { KupyLogo } from "@/components/logo";
import { Pretraga } from "@/components/pretraga";
import { TrakaNaVrhu } from "@/components/traka-na-vrhu";
import { otvoriKorpu, otvoriPrijavu } from "@/lib/slojevi";

/*
 * Header (OneThing "Offer & Nav"): plava traka 39px + providan meni 65px sa blur(5px), oba zalepljena.
 * Na telefonu traka odlazi gore (top -39px), meni i pretraga ostaju. Meni: logo, linkovi 14px na 24px,
 * pretraga (ista kao ranije, Pavle 10.12.), "Prijavi se" i crna pilula Korpa (OneThing "Buy Now").
 */
const linkovi = [
  { href: "/kategorija/sve", label: "Kategorije" },
  { href: "/kategorija/sve?ponuda=akcija", label: "Akcije" },
  { href: "/kategorija/sve?sort=popust", label: "Najbolje cene" },
];

export function Zaglavlje() {
  return (
    <header className="sticky -top-[39px] z-30 md:top-0">
      <TrakaNaVrhu />
      <div className="bg-white/75 backdrop-blur-[5px]">
        <div className="kontejner flex h-[65px] items-center gap-6 lg:gap-10">
          <Link href="/" aria-label="Kupy, početna" className="shrink-0 rounded-lg">
            <KupyLogo mali />
          </Link>

          <nav aria-label="Glavna navigacija" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {linkovi.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="whitespace-nowrap text-[14px] text-ink transition-opacity duration-200 hover:opacity-60">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Pretraga className="hidden flex-1 md:block" />

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <a
              href="/prijava"
              onClick={(e) => {
                e.preventDefault();
                otvoriPrijavu();
              }}
              className="flex h-[35px] items-center gap-1.5 rounded-full px-3 text-[14px] text-ink transition-colors duration-200 hover:bg-black/5"
            >
              <UserRound className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">Prijavi se</span>
              <span className="sr-only sm:hidden">Prijavi se</span>
            </a>
            <a
              href="/korpa"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                otvoriKorpu();
              }}
              className="flex h-[35px] items-center gap-2 rounded-full bg-ink pl-3.5 pr-4 text-[14px] text-white transition-colors duration-200 hover:bg-ink/80"
            >
              <span className="relative [&_svg]:size-[18px]">
                <KorpaIkona />
                <KorpaBrojac />
              </span>
              Korpa
            </a>
          </div>
        </div>
        <div className="kontejner pb-2.5 md:hidden">
          <Pretraga />
        </div>
      </div>
    </header>
  );
}
