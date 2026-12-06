"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Minus, Plus, X } from "lucide-react";
import { ArrowGoBackLineIcon } from "@/components/ui/arrow-go-back-line-icon";
import { CashBanknoteIcon } from "@/components/ui/cash-banknote-icon";
import { InfoIcon, type InfoIconHandle } from "@/components/ui/info-icon";
import { BedzPopusta, Cena, StaraCena } from "@/components/cena";
import { ocistiIzbor, useIzbor, type Izbor } from "@/lib/izbor";
import { dodajUKorpu } from "@/lib/korpa";
import { letiUKorpu, smanjenoKretanje } from "@/lib/leti-u-korpu";
import { popust, type Opcija } from "@/lib/proizvodi";
import { cn } from "@/lib/utils";

/*
 * Panel "Izaberi opcije" (kao na Ananasu): desno na računaru, odozdo na telefonu.
 * Ulaz 340ms (iOS kriva), izlaz 200ms. Sadržaj ulazi u kaskadi. Posle "Dodaj u korpu":
 * dugme pređe u "Dodato", panel se zatvori, slika odleti od kartice do korpe u zaglavlju.
 */
const KRIVA = "ease-[cubic-bezier(0.32,0.72,0,1)]";
const broj = (n: number) => n.toLocaleString("sr-RS");

let sacuvano: { overflow: string; paddingRight: string } | null = null;
function zakljucajSkrol() {
  const sirinaTrake = window.innerWidth - document.documentElement.clientWidth;
  sacuvano = { overflow: document.body.style.overflow, paddingRight: document.body.style.paddingRight };
  document.body.style.overflow = "hidden";
  if (sirinaTrake > 0) document.body.style.paddingRight = `${sirinaTrake}px`;
}
function otkljucajSkrol() {
  if (!sacuvano) return;
  document.body.style.overflow = sacuvano.overflow;
  document.body.style.paddingRight = sacuvano.paddingRight;
  sacuvano = null;
}

export function IzborOpcija() {
  const izbor = useIzbor();
  const dlg = useRef<HTMLDialogElement>(null);
  const [zatvara, setZatvara] = useState(false);

  useEffect(() => {
    const d = dlg.current;
    if (izbor && d && !d.open) {
      zakljucajSkrol();
      d.showModal();
    }
  }, [izbor]);

  const zatvori = useCallback((posle?: () => void) => {
    setZatvara(true);
    setTimeout(() => {
      dlg.current?.close();
      otkljucajSkrol();
      setZatvara(false);
      ocistiIzbor();
      posle?.();
    }, smanjenoKretanje() ? 0 : 200);
  }, []);

  return (
    <dialog
      ref={dlg}
      aria-labelledby="izbor-naslov"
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
        className="absolute inset-0 bg-tamna/50 transition-opacity duration-300 ease-out starting:opacity-0 group-data-[zatvara=true]:opacity-0 group-data-[zatvara=true]:duration-200"
      />
      {izbor && <Panel key={izbor.br} izbor={izbor} zatvori={zatvori} />}
    </dialog>
  );
}

function Panel({ izbor, zatvori }: { izbor: Izbor; zatvori: (posle?: () => void) => void }) {
  const { p } = izbor;
  const [izabrano, setIzabrano] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      (p.opcije ?? []).map((o) => [o.naziv, (o.vrednosti.find((v) => !v.nemaNaStanju) ?? o.vrednosti[0]).oznaka]),
    ),
  );
  const [kolicina, setKolicina] = useState(1);
  const [dodato, setDodato] = useState(false);
  const pct = popust(p);

  const ulaz = (kasnjenje: string) =>
    cn(
      "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] starting:translate-y-2 starting:opacity-0",
      kasnjenje,
    );

  const dodaj = () => {
    if (dodato) return;
    setDodato(true);
    const kljuc = [p.slug, ...Object.values(izabrano)].join("|");
    const kol = kolicina;
    const izvor = izbor.izvor?.querySelector<HTMLElement>("[data-izvor-slika]") ?? izbor.izvor;
    setTimeout(
      () => zatvori(() => letiUKorpu(izvor, p.slika, () => dodajUKorpu(kljuc, kol))),
      smanjenoKretanje() ? 150 : 450,
    );
  };

  return (
    <div
      className={cn(
        "absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-2xl bg-white transition-transform duration-[340ms]",
        KRIVA,
        "starting:translate-y-full group-data-[zatvara=true]:translate-y-full group-data-[zatvara=true]:duration-200",
        "md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[440px] md:rounded-none md:rounded-l-2xl",
        "md:starting:translate-x-full md:starting:translate-y-0 md:group-data-[zatvara=true]:translate-x-full md:group-data-[zatvara=true]:translate-y-0",
      )}
    >
      <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 rounded-full bg-[#d9deea] md:hidden" />

      <div className="flex items-center justify-between px-5 pb-3 pt-3 md:px-6 md:pt-5">
        <h2 id="izbor-naslov" className="text-h3 text-tamna md:text-h3-d">
          Izaberi opcije
        </h2>
        <button
          type="button"
          aria-label="Zatvori"
          onClick={() => zatvori()}
          className="grid size-10 place-items-center rounded-full text-tamna transition-[color,transform] duration-150 ease-out hover:text-plava active:scale-[0.92]"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 pb-5 md:px-6">
        <div className={cn("flex gap-4 rounded-lg bg-pozadina p-3", ulaz("delay-[40ms]"))}>
          <div className="relative size-24 shrink-0 overflow-hidden rounded-md bg-white">
            <Image src={p.slika} alt="" fill sizes="96px" className="object-cover" style={p.fokus ? { objectPosition: p.fokus } : undefined} />
          </div>
          <div className="flex min-w-0 flex-col justify-center gap-1.5">
            <p className="line-clamp-3 text-card text-tamna md:text-card-d">{p.naziv}</p>
            <span className="flex flex-col items-start">
              <Cena iznos={p.cena} />
              {p.staraCena && (
                <span className="flex items-center gap-2">
                  <StaraCena iznos={p.staraCena} />
                  {pct > 0 && <BedzPopusta procenat={pct} />}
                </span>
              )}
            </span>
          </div>
        </div>

        {(p.opcije ?? []).map((o, i) => (
          <IzborOpcije
            key={o.naziv}
            o={o}
            vrednost={izabrano[o.naziv]}
            promeni={(v) => setIzabrano((s) => ({ ...s, [o.naziv]: v }))}
            className={ulaz(i === 0 ? "delay-[90ms]" : "delay-[130ms]")}
          />
        ))}

        <div className={cn("relative mt-6 rounded-lg bg-pozadina p-4 pr-12", ulaz("delay-[170ms]"))}>
        <InfoVise />
        <ul className="space-y-3">
          <li className="flex items-center gap-3">
            <CashBanknoteIcon size={20} className="shrink-0 text-plava" aria-hidden="true" />
            <span className="text-meta text-tamna">
              <strong className="font-semibold">Plaćaš pouzećem,</strong> kuriru kad paket stigne.
            </span>
          </li>
          <li className="flex items-center gap-3">
            <ArrowGoBackLineIcon size={20} className="shrink-0 text-plava" aria-hidden="true" />
            <span className="text-meta text-tamna">
              <strong className="font-semibold">Povraćaj 14 dana,</strong> kurir dolazi po paket.
            </span>
          </li>
        </ul>
        </div>
      </div>

      <div className={cn("flex gap-3 bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-3 md:px-6 md:pb-6", ulaz("delay-[200ms]"))}>
        <div className="flex h-12 items-center rounded-full bg-pozadina">
          <button
            type="button"
            aria-label="Smanji količinu"
            disabled={kolicina <= 1}
            onClick={() => setKolicina((k) => Math.max(1, k - 1))}
            className="grid size-12 place-items-center rounded-full text-tamna transition-[color,transform] duration-150 ease-out hover:text-plava active:scale-[0.9] disabled:opacity-30"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span className="w-6 text-center text-[16px] font-semibold text-tamna tabular-nums" aria-live="polite">
            {kolicina}
          </span>
          <button
            type="button"
            aria-label="Povećaj količinu"
            disabled={kolicina >= 10}
            onClick={() => setKolicina((k) => Math.min(10, k + 1))}
            className="grid size-12 place-items-center rounded-full text-tamna transition-[color,transform] duration-150 ease-out hover:text-plava active:scale-[0.9] disabled:opacity-30"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={dodaj}
          className="relative h-12 flex-1 overflow-hidden rounded-full bg-plava text-[15px] font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-plava-tamnija active:scale-[0.98]"
        >
          <span
            className={cn(
              "absolute inset-0 flex items-center justify-center gap-1 transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
              dodato ? "-translate-y-3 opacity-0 blur-[2px]" : "translate-y-0 opacity-100",
            )}
          >
            Dodaj u korpu
            <span className="font-normal opacity-80 tabular-nums">· {broj(p.cena * kolicina)}&nbsp;RSD</span>
          </span>
          <span
            aria-hidden={!dodato}
            className={cn(
              "absolute inset-0 flex items-center justify-center gap-2 transition-[opacity,transform,filter] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
              dodato ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 blur-[2px]",
            )}
          >
            <Check className="size-5" strokeWidth={3} aria-hidden="true" />
            Dodato u korpu
          </span>
        </button>
      </div>
    </div>
  );
}

function IzborOpcije({
  o,
  vrednost,
  promeni,
  className,
}: {
  o: Opcija;
  vrednost: string;
  promeni: (v: string) => void;
  className?: string;
}) {
  const jeBoja = o.vrednosti.some((v) => v.boja);
  return (
    <fieldset className={cn("mt-6", className)}>
      <legend className="mb-3 text-[15px] text-tamna">
        <span className="font-semibold">{o.naziv}:</span> {vrednost}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {o.vrednosti.map((v) => {
          const aktivna = v.oznaka === vrednost;
          return (
            <label
              key={v.oznaka}
              title={v.nemaNaStanju ? `${v.oznaka} (nema na stanju)` : v.oznaka}
              className={cn("relative", v.nemaNaStanju ? "cursor-not-allowed" : "cursor-pointer")}
            >
              <input
                type="radio"
                name={o.naziv}
                value={v.oznaka}
                checked={aktivna}
                disabled={v.nemaNaStanju}
                onChange={() => promeni(v.oznaka)}
                className="peer sr-only"
                aria-label={v.nemaNaStanju ? `${v.oznaka}, nema na stanju` : v.oznaka}
              />
              {jeBoja ? (
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full transition-shadow duration-150 ease-out peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plava",
                    aktivna ? "shadow-[0_0_0_2px_#2F5BFF]" : "shadow-[0_0_0_1px_#dfe3ee] hover:shadow-[0_0_0_1px_#0E1330]",
                    v.nemaNaStanju && "opacity-40",
                  )}
                >
                  <span className="size-8 rounded-full shadow-[inset_0_0_0_1px_rgba(14,19,48,0.12)]" style={{ background: v.boja }} />
                  {v.nemaNaStanju && <span className="absolute h-px w-9 rotate-45 bg-tamna/60" aria-hidden="true" />}
                </span>
              ) : (
                <span
                  className={cn(
                    "flex h-11 min-w-14 items-center justify-center rounded-lg px-4 text-[15px] tabular-nums transition-[box-shadow,color] duration-150 ease-out peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plava",
                    aktivna
                      ? "font-semibold text-plava shadow-[inset_0_0_0_2px_#2F5BFF]"
                      : "text-tamna shadow-[inset_0_0_0_1px_#dfe3ee] hover:shadow-[inset_0_0_0_1px_#0E1330]",
                    v.nemaNaStanju && "text-siva line-through opacity-50 hover:shadow-[inset_0_0_0_1px_#dfe3ee]",
                  )}
                >
                  {v.oznaka}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** "i" gore desno u okviru za plaćanje i povraćaj: vodi na objašnjenje, ikona se iscrta na hover/fokus. */
function InfoVise() {
  const ikona = useRef<InfoIconHandle>(null);
  const kreni = () => ikona.current?.startAnimation();
  const stani = () => ikona.current?.stopAnimation();
  return (
    <Link
      href="/dostava-i-povracaj"
      aria-label="Više o plaćanju pouzećem i povraćaju"
      title="Više o plaćanju i povraćaju"
      onMouseEnter={kreni}
      onMouseLeave={stani}
      onFocus={kreni}
      onBlur={stani}
      className="absolute right-2 top-2 grid size-9 place-items-center rounded-full text-siva transition-colors duration-150 ease-out hover:text-plava focus-visible:outline-2 focus-visible:outline-plava"
    >
      <InfoIcon ref={ikona} size={18} aria-hidden="true" />
    </Link>
  );
}
