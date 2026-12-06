import Link from "next/link";
import { KorpaIkona } from "@/components/korpa-ikona";
import { AccountIcon } from "@/components/ui/account-icon";
import { Pretraga } from "@/components/pretraga";
import { KorpaBrojac } from "@/components/korpa-brojac";
import { KupyLogo } from "@/components/logo";

const linkovi = [
  { href: "#kategorije", label: "Kategorije" },
  { href: "#akcije", label: "Akcije" },
  { href: "#novo", label: "Novo" },
];

export function Zaglavlje() {
  return (
    <header className="sticky top-[var(--fd-banner-height,0px)] z-30 bg-white">
      <div className="mx-auto flex h-14 max-w-[1520px] items-center gap-5 md:h-16 px-2.5 md:px-4 lg:px-[52px]">
        <Link href="/" aria-label="Kupy, početna" className="shrink-0 rounded-lg">
          <KupyLogo mali />
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {linkovi.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-1.5 text-[14px] font-medium text-tamna transition-colors duration-150 ease-out hover:text-plava"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Pretraga className="hidden flex-1 md:block lg:mx-4" />

        <div className="ml-auto flex items-center gap-1 md:ml-0">
        <a
          href="/prijava"
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[14px] font-medium text-tamna transition-colors duration-150 ease-out hover:text-plava"
        >
          <AccountIcon size={20} aria-hidden="true" />
          <span className="hidden sm:inline">Prijavi se</span>
          <span className="sr-only sm:hidden">Prijavi se</span>
        </a>
        <a
          href="/korpa"
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[14px] font-medium text-tamna transition-colors duration-150 ease-out hover:text-plava"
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
      <div className="px-2.5 pb-2.5 md:hidden">
        <Pretraga />
      </div>
    </header>
  );
}
