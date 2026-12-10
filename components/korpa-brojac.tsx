"use client";

import { useBrojUKorpi } from "@/lib/korpa";

/** Brojač korpe: plavi krug na crnoj piluli Korpa; kratko "skoči" kad se broj promeni. */
export function KorpaBrojac() {
  const broj = useBrojUKorpi();
  if (broj === 0) return null;
  return (
    <span
      key={broj}
      className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] leading-none font-semibold text-white ring-2 ring-ink tabular-nums motion-safe:animate-[kupy-pop_300ms_cubic-bezier(0.23,1,0.32,1)]"
    >
      {broj > 99 ? "99+" : broj}
    </span>
  );
}
