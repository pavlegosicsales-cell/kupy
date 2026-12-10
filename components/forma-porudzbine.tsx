"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Banknote, Check, ChevronDown, CreditCard, QrCode } from "lucide-react";
import { dugme } from "@/components/dugme";
import { ispravanTelefon, Polje, poljeKlase } from "@/components/polje";
import { PregledPorudzbine } from "@/components/pregled-porudzbine";
import { SlikaProizvoda } from "@/components/slika-proizvoda";
import { useHidratisano } from "@/lib/hidratisano";
import { gradovi } from "@/lib/gradovi";
import { isprazniKorpu, useKorpa } from "@/lib/korpa";
import { noviBroj, sacuvajPorudzbinu } from "@/lib/porudzbina";
import { redovi, rsd, zbir } from "@/lib/pregled";
import { cn } from "@/lib/utils";

/*
 * Porudžbina na jednoj strani (Kupy Checkout), bez registracije. Labele iznad polja, greška tek kad kupac
 * napusti polje. Grad iz liste sam popuni poštanski broj. Plaćanje: pouzeće izabrano; kartica i IPS
 * prikazani kao "uskoro" dok Pavle ne potvrdi. Porudžbina se ZA SADA samo čuva u pregledaču.
 */
type Podaci = { ime: string; prezime: string; telefon: string; ulica: string; grad: string; postanski: string; napomena: string; email: string };
const prazno: Podaci = { ime: "", prezime: "", telefon: "", ulica: "", grad: "", postanski: "", napomena: "", email: "" };

const provere: Partial<Record<keyof Podaci, (v: string) => string | null>> = {
  ime: (v) => (v.trim().length < 2 ? "Upiši ime, da kurir zna koga traži." : null),
  prezime: (v) => (v.trim().length < 2 ? "Upiši prezime." : null),
  telefon: (v) => (!ispravanTelefon(v) ? "Upiši broj mobilnog, na primer 64 123 4567. Kurir zove pre dostave." : null),
  ulica: (v) => (!/\d/.test(v) || v.trim().length < 4 ? "Upiši ulicu i broj, na primer Bulevar oslobođenja 12." : null),
  grad: (v) => (v.trim().length < 2 ? "Izaberi ili upiši grad." : null),
  postanski: (v) => (!/^\d{5}$/.test(v.trim()) ? "Poštanski broj ima 5 cifara." : null),
  email: (v) => (v && !/^\S+@\S+\.\S+$/.test(v) ? "Proveri email, nešto nedostaje." : null),
};

export function FormaPorudzbine() {
  const hidratisano = useHidratisano();
  const router = useRouter();
  const stavke = useKorpa();
  const r = redovi(stavke);
  const z = zbir(r);
  const [d, setD] = useState<Podaci>(prazno);
  const [dodirnuto, setDodirnuto] = useState<Partial<Record<keyof Podaci, boolean>>>({});
  const [viber, setViber] = useState(true);
  const [salje, setSalje] = useState(false);

  const greska = (k: keyof Podaci) => (dodirnuto[k] ? (provere[k]?.(d[k]) ?? null) : null);
  const polje = (k: keyof Podaci) => ({
    name: k,
    value: d[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setD((s) => ({ ...s, [k]: e.target.value })),
    onBlur: () => setDodirnuto((s) => ({ ...s, [k]: true })),
    greska: greska(k),
  });

  if (!hidratisano) return <main className="min-h-[60vh] flex-1" aria-busy="true" />;

  if (r.length === 0)
    return (
      <main className="mx-auto w-full max-w-[560px] flex-1 px-4 py-16 text-center">
        <h1 className="text-[36px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink">Korpa je prazna</h1>
        <p className="mt-2 text-[15px] text-ink-muted">Dodaj proizvod u korpu pa se vrati na porudžbinu.</p>
        <Link href="/kategorija/sve" className={`${dugme.primary} mt-6`}>
          Pogledaj ponudu
        </Link>
      </main>
    );

  const posalji = (e: React.FormEvent) => {
    e.preventDefault();
    const sve = Object.fromEntries(Object.keys(provere).map((k) => [k, true]));
    setDodirnuto(sve);
    const prva = (Object.keys(provere) as (keyof Podaci)[]).find((k) => provere[k]?.(d[k]));
    if (prva) {
      document.querySelector<HTMLElement>(`[name="${prva}"]`)?.focus();
      return;
    }
    setSalje(true);
    sacuvajPorudzbinu({
      broj: noviBroj(),
      ...d,
      telefon: d.telefon.replace(/[\s\-/]/g, "").replace(/^0/, ""),
      napomena: d.napomena || undefined,
      email: d.email || undefined,
      viber,
      placanje: "pouzece",
      stavke,
      ukupno: z.ukupno,
      vreme: new Date().toISOString(),
    });
    isprazniKorpu();
    router.push("/porudzbina/primljena");
  };

  const naslovSekcije = "font-display text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink md:text-[25px]";

  return (
    <main className="flex-1 bg-surface pb-16">
      <form noValidate onSubmit={posalji} className="kontejner grid gap-8 pt-8 md:pt-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
        <div className="space-y-10">
          <h1 className="text-[36px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink md:text-[54px]">Dostava i plaćanje</h1>

          <section aria-labelledby="adresa-naslov">
            <h2 id="adresa-naslov" className={naslovSekcije}>
              Kome i gde šaljemo
            </h2>
            <p className="mt-1.5 text-[15px] leading-[1.5] text-ink-secondary">Nalog nije potreban. Kurir zove na ovaj broj pre dostave.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Polje labela="Ime" autoComplete="given-name" {...polje("ime")} />
              <Polje labela="Prezime" autoComplete="family-name" {...polje("prezime")} />
              <Polje labela="Telefon" prefiks="+381" type="tel" inputMode="tel" autoComplete="tel-national" placeholder="64 123 4567" {...polje("telefon")} className="sm:col-span-2" />
              <Polje labela="Ulica i broj" autoComplete="address-line1" placeholder="Bulevar oslobođenja 12" {...polje("ulica")} className="sm:col-span-2" />
              <div>
                <label htmlFor="grad" className="mb-1.5 block text-[14px] leading-5 font-medium text-ink">
                  Grad
                </label>
                <div className="relative">
                  <select
                    id="grad"
                    name={gradovi.some(([g]) => g === d.grad) || !d.grad ? "grad" : undefined}
                    value={gradovi.some(([g]) => g === d.grad) ? d.grad : d.grad ? "__drugi" : ""}
                    onChange={(e) => {
                      const g = gradovi.find(([n]) => n === e.target.value);
                      setD((s) => (g ? { ...s, grad: g[0], postanski: g[1] } : { ...s, grad: e.target.value === "__drugi" ? " " : "" }));
                      if (g) setDodirnuto((s) => ({ ...s, grad: true, postanski: true }));
                    }}
                    onBlur={() => setDodirnuto((s) => ({ ...s, grad: true }))}
                    aria-invalid={greska("grad") ? true : undefined}
                    className={cn(poljeKlase, "appearance-none pr-10")}
                  >
                    <option value="" disabled>
                      Izaberi grad
                    </option>
                    {gradovi.map(([g]) => (
                      <option key={g}>{g}</option>
                    ))}
                    <option value="__drugi">Drugo mesto…</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                </div>
                {greska("grad") && <p className="mt-1.5 text-[13px] leading-[18px] text-danger">{greska("grad")}</p>}
              </div>
              <Polje labela="Poštanski broj" inputMode="numeric" autoComplete="postal-code" maxLength={5} {...polje("postanski")} />
              {d.grad && !gradovi.some(([g]) => g === d.grad) && (
                <Polje labela="Naziv mesta" autoComplete="address-level2" {...polje("grad")} value={d.grad.trimStart()} className="sm:col-span-2" />
              )}
              <Polje labela="Napomena za kurira" neobavezno placeholder="Sprat, interfon, kad si kod kuće" {...polje("napomena")} className="sm:col-span-2" />
              <Polje labela="Email" neobavezno type="email" autoComplete="email" pomoc="Samo za potvrdu porudžbine." {...polje("email")} className="sm:col-span-2" />
            </div>
            <label className="mt-4 flex cursor-pointer items-start gap-3 text-[15px] leading-[22px] text-ink">
              <input type="checkbox" checked={viber} onChange={(e) => setViber(e.target.checked)} className="peer sr-only" />
              <span
                aria-hidden="true"
                className="mt-px grid size-5 shrink-0 place-items-center rounded-[6px] border border-line-strong bg-surface text-white peer-checked:border-ink peer-checked:bg-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand"
              >
                {viber && <Check className="size-3.5" strokeWidth={3} />}
              </span>
              Javi mi na Viber kad porudžbina krene
            </label>
          </section>

          <section aria-labelledby="placanje-naslov">
            <h2 id="placanje-naslov" className={naslovSekcije}>
              Način plaćanja
            </h2>
            <div className="mt-4 space-y-2.5 rounded-[15px] bg-surface-subtle p-2.5" role="radiogroup" aria-labelledby="placanje-naslov">
              <label className="flex cursor-pointer items-center gap-4 rounded-[12px] bg-surface p-[15px] shadow-[0_1px_2px_rgb(0_0_0/0.06)]">
                <input type="radio" name="placanje" defaultChecked className="peer sr-only" />
                <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center rounded-full border border-ink">
                  <span className="size-3 rounded-full bg-ink" />
                </span>
                <Banknote className="size-6 shrink-0 text-ink" strokeWidth={1.75} aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-[16px] font-semibold text-ink">Pouzećem</span>
                  <span className="block text-[14px] leading-5 text-ink-muted">Plaćaš kuriru gotovinom kad paket stigne.</span>
                </span>
              </label>
              {[
                { ikona: CreditCard, naslov: "Platnom karticom", opis: "Visa, Mastercard, Dina" },
                { ikona: QrCode, naslov: "IPS skeniraj i plati", opis: "Iz aplikacije tvoje banke" },
              ].map(({ ikona: Ikona, naslov, opis }) => (
                <div key={naslov} aria-disabled="true" className="flex items-center gap-4 rounded-[12px] p-[15px] opacity-70">
                  <span aria-hidden="true" className="size-5 shrink-0 rounded-full border border-line-strong bg-surface" />
                  <Ikona className="size-6 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] font-semibold text-ink-secondary">{naslov}</span>
                    <span className="block text-[14px] leading-5 text-ink-muted">{opis}</span>
                  </span>
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[12px] font-medium text-accent">Uskoro</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside>
          <div className="lg:sticky lg:top-6">
            <PregledPorudzbine
              z={z}
              napomena="Ovo je konačan iznos. Kurir neće tražiti ništa više."
              iznad={
                <ul className="mt-4 space-y-3 border-b border-white pb-4">
                  {r.map((x) => (
                    <li key={x.kljuc} className="flex items-center gap-3">
                      <div className="relative">
                        <SlikaProizvoda p={x.p} velicina="size-14" sizes="56px" />
                        <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] font-bold text-white tabular-nums">{x.kolicina}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-1 text-[14px] leading-5 text-ink">{x.p.naziv}</p>
                        {x.vrednosti.length > 0 && <p className="text-[13px] leading-[18px] text-ink-muted">{x.vrednosti.join(" · ")}</p>}
                      </div>
                      <span className="text-[14px] font-semibold text-ink tabular-nums">{rsd(x.p.cena * x.kolicina)}</span>
                    </li>
                  ))}
                </ul>
              }
              dugme={
                <>
                  <button type="submit" disabled={salje} className={`${dugme.primary} w-full`}>
                    Naruči, plati pouzećem
                  </button>
                  <p className="mt-2 text-center text-[13px] leading-[18px] text-ink-muted">Klikom na dugme prihvataš uslove kupovine.</p>
                </>
              }
            />
          </div>
        </aside>
      </form>
    </main>
  );
}
