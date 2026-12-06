import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Pretraga (Kupy Search): 44px, radius 10, lupa levo u polju, bez okruglog dugmeta.
 * Mirno: surface-subtle bez okvira. Hover: okvir line. Fokus: belo, okvir ink, prsten 3px brand-soft.
 * Font 16px (manje zumira iPhone).
 */
export function Pretraga({ className }: { className?: string }) {
  return (
    <form action="/pretraga" role="search" className={cn("relative min-w-0", className)}>
      <label className="relative block">
        <span className="sr-only">Pretraži proizvode</span>
        <Search className="pointer-events-none absolute left-3.5 top-3 size-5 text-ink-secondary" strokeWidth={1.75} aria-hidden="true" />
        <input
          type="search"
          name="q"
          placeholder="Šta tražiš?"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          className="h-11 w-full rounded-[10px] border border-transparent bg-surface-subtle pl-11 pr-4 text-[16px] text-ink outline-none transition-[background-color,border-color,box-shadow] duration-150 ease-out placeholder:text-ink-muted hover:border-line focus:border-ink focus:bg-surface focus:shadow-[0_0_0_3px_var(--color-brand-soft)] [&::-webkit-search-cancel-button]:hidden"
        />
      </label>
    </form>
  );
}
