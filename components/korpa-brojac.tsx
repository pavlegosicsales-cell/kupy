"use client";

import { useBrojUKorpi } from "@/lib/korpa";

/** Limeta brojač na ikonici korpe u zaglavlju; kratko "skoči" kad se broj promeni. */
export function KorpaBrojac() {
  const broj = useBrojUKorpi();
  return (
    <span
      key={broj}
      className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-limeta px-1 text-[12px] leading-none font-extrabold text-tamna tabular-nums motion-safe:animate-[kupy-pop_300ms_cubic-bezier(0.23,1,0.32,1)]"
    >
      {broj > 99 ? "99+" : broj}
    </span>
  );
}
