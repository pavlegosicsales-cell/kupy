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
      <h3 className="text-[15px] leading-[22px] font-semibold">Akcije prvi na Viberu</h3>
      <p className="mt-1 text-[14px] leading-5 text-white/65">Jednom nedeljno, bez spama.</p>
      <label htmlFor="viber-tel" className="sr-only">
        Broj telefona za Viber
      </label>
      <div className="mt-3 flex gap-2">
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[15px] text-white/55">+381</span>
          <input
            id="viber-tel"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="64 123 4567"
            value={t}
            onChange={(e) => setT(e.target.value)}
            aria-invalid={stanje === "greska" || undefined}
            className="h-11 w-full rounded-[10px] border border-white/25 bg-white/8 pl-[58px] pr-3 text-[16px] text-white placeholder:text-white/40 focus:border-white focus:outline-none aria-[invalid=true]:border-[#ff8a8a]"
          />
        </div>
        <button type="submit" className="h-11 shrink-0 rounded-[10px] bg-white px-4 text-[15px] font-semibold text-ink transition-colors duration-150 hover:bg-white/90 active:scale-[0.98]">
          Prijavi me
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-[13px] leading-5 text-white/65">
        {stanje === "greska" && "Upiši broj mobilnog, na primer 64 123 4567."}
        {stanje === "uskoro" && "Hvala! Viber obaveštenja uključujemo uskoro."}
      </p>
    </form>
  );
}
