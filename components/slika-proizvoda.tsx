"use client";

import Image from "next/image";
import { useState } from "react";
import { KupyZnak } from "@/components/logo";
import type { Proizvod } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/** Pločica slike proizvoda na surface-subtle (za mini redove u korpi, panelima i sažetku). */
export function SlikaProizvoda({ p, velicina, className, sizes = "112px" }: { p: Proizvod; velicina?: string; className?: string; sizes?: string }) {
  const [nema, setNema] = useState(false);
  return (
    <div className={cn("relative shrink-0 overflow-hidden rounded-[12px] bg-surface-subtle", velicina, className)}>
      {nema ? (
        <div className="grid h-full place-items-center">
          <KupyZnak className="size-1/2 opacity-80" />
        </div>
      ) : (
        <Image
          src={p.slika}
          alt=""
          fill
          sizes={sizes}
          unoptimized={p.slika.endsWith(".svg")}
          className="object-cover"
          style={p.fokus ? { objectPosition: p.fokus } : undefined}
          onError={() => setNema(true)}
        />
      )}
    </div>
  );
}
