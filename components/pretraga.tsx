"use client";

import { useId, useState } from "react";
import { Search } from "lucide-react";
import { BorderBeam } from "@/components/ui/border-beam-search";
import { cn } from "@/lib/utils";

/*
 * Pretraga: svetla traka, tanak "ice" snop kruži po ivici dok traka miruje.
 * Fokus (200 ms, ease-out): snop staje, traka pobeli, dobije plavu ivicu i blag plavi oreol.
 * Pavle 06.12.: ovaj izgled ostaje (ne Kupy Search iz dizajn sistema); jedino je radius 12px umesto 20px.
 */
export function Pretraga({ className }: { className?: string }) {
  const id = useId();
  const [aktivna, setAktivna] = useState(false);

  return (
    <form
      action="/kategorija/sve"
      role="search"
      className={cn("min-w-0", className)}
      onFocus={() => setAktivna(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setAktivna(false);
      }}
    >
      <label htmlFor={id} className="sr-only">
        Pretraži proizvode
      </label>

      <BorderBeam
        size="md"
        colorVariant="ice"
        theme="light"
        duration={3.1}
        borderRadius={12}
        glowSize={0.6}
        saturation={1.6}
        active={!aktivna}
        strength={aktivna ? 0 : 1}
        className={cn(
          "rounded-[12px] transition-shadow duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
          aktivna
            ? "shadow-[0_0_0_4px_rgba(47,91,255,0.12),0_8px_24px_-10px_rgba(47,91,255,0.4)]"
            : "shadow-[0_0_0_0_rgba(47,91,255,0),0_8px_24px_-10px_rgba(47,91,255,0)]",
        )}
      >
        <div
          className={cn(
            "flex h-10 items-center gap-2 rounded-[12px] pl-4 pr-1",
            "transition-[background-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
            aktivna
              ? "bg-white shadow-[inset_0_0_0_1.5px_#2F5BFF]"
              : "bg-svetla shadow-[inset_0_0_0_1.5px_rgba(47,91,255,0)]",
          )}
        >
          <input
            id={id}
            name="q"
            type="search"
            autoComplete="off"
            spellCheck={false}
            placeholder="Šta tražiš?"
            className="h-full w-full min-w-0 bg-transparent text-[16px] text-tamna [@media(pointer:fine)]:text-[14px] outline-none placeholder:text-siva focus:outline-none focus-visible:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="submit"
            aria-label="Traži"
            className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-plava text-white transition-[background-color,transform] duration-150 ease-out hover:bg-plava-tamnija active:scale-[0.95]"
          >
            <Search className="size-4" aria-hidden="true" />
          </button>
        </div>
      </BorderBeam>
    </form>
  );
}
