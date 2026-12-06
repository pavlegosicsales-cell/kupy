"use client";

import { useBrojUKorpi } from "@/lib/korpa";

/** Brojač korpe (Kupy k-count): ink krug 18px sa belim brojem i belim okvirom 2px; kratko "skoči" kad se broj promeni. */
export function KorpaBrojac() {
  const broj = useBrojUKorpi();
  if (broj === 0) return null;
  return (
    <span
      key={broj}
      className="absolute left-1/2 top-0.5 ml-1 box-content h-[18px] min-w-[18px] rounded-full border-2 border-surface bg-ink px-[5px] text-center text-[11px] leading-[18px] font-bold text-white tabular-nums motion-safe:animate-[kupy-pop_300ms_cubic-bezier(0.23,1,0.32,1)]"
    >
      {broj > 99 ? "99+" : broj}
    </span>
  );
}
