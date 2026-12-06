"use client";

import { useEffect, useRef } from "react";
import { ShoppingCartIcon } from "@/components/ui/shopping-cart-icon";
import { DOGADJAJ_SLETANJE } from "@/lib/leti-u-korpu";

/** Ikona korpe u zaglavlju: cilj leta ([data-korpa-cilj]); kad proizvod sleti, korpa se zaklati. */
export function KorpaIkona() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const naSletanje = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      ref.current?.animate(
        [
          { transform: "scale(1) rotate(0)" },
          { transform: "scale(1.22) rotate(-14deg)", offset: 0.25 },
          { transform: "scale(1.1) rotate(10deg)", offset: 0.5 },
          { transform: "scale(1.04) rotate(-5deg)", offset: 0.75 },
          { transform: "scale(1) rotate(0)" },
        ],
        { duration: 520, easing: "cubic-bezier(0.23,1,0.32,1)" },
      );
    };
    window.addEventListener(DOGADJAJ_SLETANJE, naSletanje);
    return () => window.removeEventListener(DOGADJAJ_SLETANJE, naSletanje);
  }, []);

  return (
    <span ref={ref} data-korpa-cilj className="inline-grid origin-bottom">
      <ShoppingCartIcon size={20} aria-hidden="true" />
    </span>
  );
}
