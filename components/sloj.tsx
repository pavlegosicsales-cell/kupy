"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { smanjenoKretanje } from "@/lib/leti-u-korpu";
import { cn } from "@/lib/utils";

/*
 * Sloj (Kupy slojevi): bočni panel 440px desno ili prozor na sredini (radius 20), oba shadow-pop,
 * zatamnjenje rgb(14 19 48 / .48). Na telefonu oba postaju donji list (radius 20 gore, do 90% visine).
 * Zatvaranje: X, Esc, klik na zatamnjeno. Fokus ostaje unutra (native <dialog> showModal).
 * Ulaz 340ms (iOS kriva), izlaz 200ms.
 */
let zakljucano = 0;
let sacuvano: { overflow: string; paddingRight: string } | null = null;
function zakljucajSkrol() {
  if (zakljucano++ > 0) return;
  const traka = window.innerWidth - document.documentElement.clientWidth;
  sacuvano = { overflow: document.body.style.overflow, paddingRight: document.body.style.paddingRight };
  document.body.style.overflow = "hidden";
  if (traka > 0) document.body.style.paddingRight = `${traka}px`;
}
function otkljucajSkrol() {
  if (--zakljucano > 0 || !sacuvano) return;
  zakljucano = 0;
  document.body.style.overflow = sacuvano.overflow;
  document.body.style.paddingRight = sacuvano.paddingRight;
  sacuvano = null;
}

export type Zatvori = (posle?: () => void) => void;

export function Sloj({
  otvoren,
  naZatvoreno,
  vrsta = "panel",
  naslovId,
  sirina = "md:w-[440px]",
  children,
}: {
  /** promena ključa (npr. broj otvaranja) otvara sloj iznova */
  otvoren: number | null;
  naZatvoreno: () => void;
  vrsta?: "panel" | "prozor";
  naslovId: string;
  sirina?: string;
  children: (zatvori: Zatvori) => ReactNode;
}) {
  // dialog u stanju (callback ref), da zatvori() ne čita ref tokom rendera
  const [dlg, setDlg] = useState<HTMLDialogElement | null>(null);
  const [zatvara, setZatvara] = useState(false);

  useEffect(() => {
    const d = dlg;
    if (otvoren !== null && d && !d.open) {
      zakljucajSkrol();
      d.showModal();
    }
  }, [otvoren, dlg]);

  const zatvori = useCallback<Zatvori>(
    (posle) => {
      setZatvara(true);
      setTimeout(() => {
        if (dlg?.open) {
          dlg.close();
          otkljucajSkrol();
        }
        setZatvara(false);
        naZatvoreno();
        posle?.();
      }, smanjenoKretanje() ? 0 : 200);
    },
    [naZatvoreno, dlg],
  );

  return (
    <dialog
      ref={setDlg}
      aria-labelledby={naslovId}
      data-zatvara={zatvara}
      onCancel={(e) => {
        e.preventDefault();
        zatvori();
      }}
      className="group fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
    >
      <div
        aria-hidden="true"
        onClick={() => zatvori()}
        className="absolute inset-0 bg-[rgb(14_19_48/0.48)] transition-opacity duration-300 ease-out starting:opacity-0 group-data-[zatvara=true]:opacity-0 group-data-[zatvara=true]:duration-200"
      />
      {otvoren !== null && (
        <div
          key={otvoren}
          className={cn(
            "absolute inset-x-0 bottom-0 flex max-h-[90dvh] flex-col rounded-t-[25px] bg-surface shadow-pop",
            "transition-[translate,scale,opacity] duration-[340ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
            "starting:translate-y-full group-data-[zatvara=true]:translate-y-full group-data-[zatvara=true]:duration-200",
            vrsta === "panel"
              ? cn(
                  "md:inset-y-2.5 md:left-auto md:right-2.5 md:max-h-none md:rounded-[25px]",
                  "md:starting:translate-x-full md:starting:translate-y-0 md:group-data-[zatvara=true]:translate-x-full md:group-data-[zatvara=true]:translate-y-0",
                  sirina,
                )
              : cn(
                  "md:inset-auto md:left-1/2 md:top-1/2 md:max-h-[90dvh] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[25px]",
                  "md:starting:-translate-y-1/2 md:starting:scale-95 md:starting:opacity-0 md:group-data-[zatvara=true]:-translate-y-1/2 md:group-data-[zatvara=true]:scale-95 md:group-data-[zatvara=true]:opacity-0",
                  sirina,
                ),
          )}
        >
          <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-line md:hidden" />
          {children(zatvori)}
        </div>
      )}
    </dialog>
  );
}

/** Zaglavlje sloja: naslov 18px 700 + okrugli X 40px, linija ispod (bez linije za prozor). */
export function SlojGlava({ id, naslov, zatvori, podnaslov, bezLinije }: { id: string; naslov: ReactNode; zatvori: Zatvori; podnaslov?: ReactNode; bezLinije?: boolean }) {
  return (
    <div className={cn("flex shrink-0 items-start justify-between gap-4 px-5 py-3 md:px-6 md:py-4", !bezLinije && "border-b border-line")}>
      <div className="min-w-0 pt-1.5">
        <h2 id={id} className="text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink">
          {naslov}
        </h2>
        {podnaslov && <p className="mt-0.5 text-[14px] leading-5 text-ink-muted">{podnaslov}</p>}
      </div>
      <button
        type="button"
        aria-label="Zatvori"
        onClick={() => zatvori()}
        className="-mr-1 grid size-10 shrink-0 place-items-center rounded-full bg-surface-subtle text-ink transition-colors duration-150 ease-out hover:bg-surface-muted"
      >
        <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
