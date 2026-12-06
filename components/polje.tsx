"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Polje forme (Kupy FormField): labela iznad, polje 48px sa okvirom line-strong, font 16px (iOS ne zumira).
 * Fokus: okvir ink + prsten 3px brand-soft. Greška: okvir danger + rečenica šta da uradi.
 */
export const poljeKlase =
  "h-12 w-full rounded-[10px] border border-line-strong bg-surface px-3.5 text-[16px] text-ink placeholder:text-ink-faint transition-[border-color,box-shadow] duration-150 ease-out focus:border-ink focus:shadow-[0_0_0_3px_var(--color-brand-soft)] focus:outline-none aria-[invalid=true]:border-danger";

export function Polje({
  labela,
  greska,
  pomoc,
  prefiks,
  neobavezno,
  className,
  ...input
}: InputHTMLAttributes<HTMLInputElement> & {
  labela: string;
  greska?: string | null;
  pomoc?: ReactNode;
  prefiks?: string;
  neobavezno?: boolean;
}) {
  const id = useId();
  const opis = greska ? `${id}-g` : pomoc ? `${id}-p` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[14px] leading-5 font-medium text-ink">
        {labela}
        {neobavezno && <span className="font-normal text-ink-muted"> (nije obavezno)</span>}
      </label>
      <div className="relative">
        {prefiks && (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-line pl-3.5 pr-3 text-[16px] text-ink-secondary tabular-nums">
            {prefiks}
          </span>
        )}
        <input
          id={id}
          aria-invalid={greska ? true : undefined}
          aria-describedby={opis}
          className={cn(poljeKlase, prefiks && "pl-[76px]")}
          {...input}
        />
      </div>
      {greska ? (
        <p id={`${id}-g`} className="mt-1.5 flex items-start gap-1.5 text-[13px] leading-[18px] text-danger">
          <CircleAlert className="mt-px size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
          {greska}
        </p>
      ) : (
        pomoc && (
          <p id={`${id}-p`} className="mt-1.5 text-[13px] leading-[18px] text-ink-muted">
            {pomoc}
          </p>
        )
      )}
    </div>
  );
}

/** Srpski mobilni broj bez +381: 6x xxx xxxx (sa ili bez vodeće nule). */
export const ispravanTelefon = (t: string) => /^0?6\d{7,8}$/.test(t.replace(/[\s\-/]/g, ""));
