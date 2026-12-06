"use client";

import { useState } from "react";
import { Info, Mail } from "lucide-react";
import { dugme } from "@/components/dugme";
import { ispravanTelefon, Polje } from "@/components/polje";
import { Sloj, SlojGlava } from "@/components/sloj";
import { useSlojevi, zatvoriPrijavu } from "@/lib/slojevi";

/*
 * Prijava telefonom (Kupy SignIn): prozor 440px, telefon +381 i "Pošalji kod" (Viber ili SMS), bez lozinke.
 * Google i email kao neutralna Secondary dugmad. Slanje koda još ne postoji (nema backenda): posle klika
 * kupac dobije pošten odgovor da prijava stiže uskoro i da za kupovinu nalog ne treba.
 */
export function Prijava() {
  const { prijava } = useSlojevi();
  return (
    <Sloj otvoren={prijava} naZatvoreno={zatvoriPrijavu} vrsta="prozor" naslovId="prijava-naslov">
      {(zatvori) => (
        <>
          <SlojGlava id="prijava-naslov" naslov="Prijavi se brojem telefona" zatvori={zatvori} bezLinije />
          <div className="overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:px-6 md:pb-6">
            <PrijavaForma />
          </div>
        </>
      )}
    </Sloj>
  );
}

export function PrijavaForma() {
  const [telefon, setTelefon] = useState("");
  const [dodirnuto, setDodirnuto] = useState(false);
  const [poslato, setPoslato] = useState<string | null>(null);
  const greska = dodirnuto && !ispravanTelefon(telefon) ? "Upiši broj mobilnog, na primer 64 123 4567." : null;

  return (
    <div>
      <p className="text-[15px] leading-[22px] text-ink-secondary">
        Pošaljemo ti kod na Viber ili SMS, bez lozinke. Nalog nije obavezan, možeš da naručiš i bez njega.
      </p>
      <form
        noValidate
        className="mt-5 space-y-3"
        onSubmit={(e) => {
          e.preventDefault();
          setDodirnuto(true);
          if (ispravanTelefon(telefon)) setPoslato("telefon");
        }}
      >
        <Polje
          labela="Broj telefona"
          prefiks="+381"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="64 123 4567"
          value={telefon}
          onChange={(e) => setTelefon(e.target.value)}
          onBlur={() => setDodirnuto(true)}
          greska={greska}
        />
        <button type="submit" className={`${dugme.primary} w-full`}>
          Pošalji kod
        </button>
      </form>

      {poslato && (
        <p role="status" className="mt-3 flex items-start gap-2 rounded-[10px] bg-surface-subtle px-3 py-2.5 text-[14px] leading-5 text-ink-secondary">
          <Info className="mt-0.5 size-4 shrink-0 text-ink-muted" strokeWidth={1.75} aria-hidden="true" />
          Prijava još nije uključena. Do tada naruči bez naloga, kurir te zove na broj iz porudžbine.
        </p>
      )}

      <div className="my-5 flex items-center gap-3 text-[13px] text-ink-muted">
        <span className="h-px flex-1 bg-line" />
        ili
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="space-y-3">
        <button type="button" onClick={() => setPoslato("google")} className={`${dugme.secondary} w-full`}>
          <GoogleZnak />
          Nastavi sa Google nalogom
        </button>
        <button type="button" onClick={() => setPoslato("email")} className={`${dugme.secondary} w-full`}>
          <Mail className="size-5" strokeWidth={1.75} aria-hidden="true" />
          Nastavi sa email adresom
        </button>
      </div>
      <p className="mt-5 text-center text-[13px] leading-[18px] text-ink-muted">Prijavom prihvataš uslove kupovine i politiku privatnosti.</p>
    </div>
  );
}

/** Jednobojni znak (bez boja brenda, po pravilu SignIn). */
function GoogleZnak() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true" fill="currentColor">
      <path d="M21.35 11.1H12v2.98h5.35c-.23 1.5-1.68 4.4-5.35 4.4-3.22 0-5.85-2.67-5.85-5.96S8.78 6.56 12 6.56c1.83 0 3.06.78 3.76 1.45l2.56-2.47C16.68 4 14.55 3 12 3 6.98 3 3 7.03 3 12.02S6.98 21 12 21c5.2 0 8.64-3.65 8.64-8.8 0-.6-.07-1.05-.15-1.1Z" />
    </svg>
  );
}
