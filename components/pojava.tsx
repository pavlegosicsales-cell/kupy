"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/*
 * Ulazna animacija (OneThing appear): element se pojavi odozdo kad uđe u ekran, jednom.
 * kasni = sekunde (OneThing koristi .2–.5). Server crta data-pojava="ne"; bez JS-a (noscript u layoutu)
 * i sa smanjenim kretanjem (globals.css) sadržaj je odmah vidljiv.
 */
export function Pojava({
  children,
  kasni = 0,
  od = 40,
  as: Tag = "div",
  className,
  style,
}: {
  children: ReactNode;
  kasni?: number;
  /** odakle dolazi, px po y (OneThing: 40 i 50 odozdo, -80 odozgo za bombone) */
  od?: number;
  style?: React.CSSProperties;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.pojava = "da";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-pojava="ne" className={className} style={{ ...style, ...(kasni ? { "--kasni": `${kasni}s` } : {}), ...(od !== 40 ? { "--od": `${od}px` } : {}) } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
