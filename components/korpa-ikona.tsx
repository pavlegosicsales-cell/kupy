"use client";

import { useEffect, useRef } from "react";
import { ShoppingCart } from "lucide-react";
import { DOGADJAJ_SLETANJE } from "@/lib/leti-u-korpu";

/** Ikona korpe u zaglavlju (Lucide 22px, stroke 1.75): cilj leta ([data-korpa-cilj]); kad proizvod sleti, korpa se zaklati. */
export function KorpaIkona() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const naSletanje = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      ref.current?.animate(
        [
          { transform: "scale(1) rotate(0)" },
          { transform: "scale(1.18) rotate(-12deg)", offset: 0.25 },
          { transform: "scale(1.08) rotate(8deg)", offset: 0.5 },
          { transform: "scale(1.03) rotate(-4deg)", offset: 0.75 },
          { transform: "scale(1) rotate(0)" },
        ],
        { duration: 480, easing: "cubic-bezier(0.23,1,0.32,1)" },
      );
    };
    window.addEventListener(DOGADJAJ_SLETANJE, naSletanje);
    return () => window.removeEventListener(DOGADJAJ_SLETANJE, naSletanje);
  }, []);

  return (
    <span ref={ref} data-korpa-cilj className="inline-grid origin-bottom">
      <ShoppingCart className="size-[22px]" strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}
