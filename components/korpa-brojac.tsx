"use client";

import { useBrojUKorpi } from "@/lib/korpa";

/** Brojač korpe: ink krug sa belim brojem (dizajn sistem), veličina i mesto kao ranije; kratko "skoči" kad se broj promeni. */
export function KorpaBrojac() {
  const broj = useBrojUKorpi();
  if (broj === 0) return null;
  return (
    <span
      key={broj}
      className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[11px] leading-none font-bold text-white tabular-nums motion-safe:animate-[kupy-pop_300ms_cubic-bezier(0.23,1,0.32,1)]"
    >
      {broj > 99 ? "99+" : broj}
    </span>
  );
}
