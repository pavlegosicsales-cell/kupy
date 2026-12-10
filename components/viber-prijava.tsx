"use client";

import { useState } from "react";
import { ispravanTelefon } from "@/components/polje";

/* Viber prijava u futeru: telefon umesto emaila. Ništa se još ne šalje, kupac dobije pošten odgovor. */
export function ViberPrijava() {
  const [t, setT] = useState("");
  const [stanje, setStanje] = useState<"" | "greska" | "uskoro">("");
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setStanje(ispravanTelefon(t) ? "uskoro" : "greska");
      }}
    >
      <p className="text-[14px] font-medium text-ink">Akcije prvi na Viberu <span className="font-normal text-ink-muted">· jednom nedeljno</span></p>
      <label htmlFor="viber-tel" className="sr-only">
        Broj telefona za Viber
      </label>
      <div className="mt-3 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[15px] text-ink-muted">+381</span>
          <input
            id="viber-tel"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="64 123 4567"
            value={t}
            onChange={(e) => setT(e.target.value)}
            aria-invalid={stanje === "greska" || undefined}
            className="h-[45px] w-full rounded-full border border-transparent bg-surface-subtle pl-[62px] pr-4 text-[16px] text-ink placeholder:text-ink-faint focus:border-ink focus:bg-surface focus:outline-none aria-[invalid=true]:border-danger"
          />
        </div>
        <button type="submit" className="h-[45px] shrink-0 rounded-full bg-ink px-5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-ink/80 active:scale-[0.97]">
          Prijavi me
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-[13px] leading-5 text-ink-muted">
        {stanje === "greska" && "Upiši broj mobilnog, na primer 64 123 4567."}
        {stanje === "uskoro" && "Hvala! Viber obaveštenja uključujemo uskoro."}
      </p>
    </form>
  );
}
