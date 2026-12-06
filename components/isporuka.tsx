"use client";

import { useEffect, useState } from "react";

/*
 * Rok isporuke uživo. Pretpostavke (potvrditi sa partnerom i kurirskom službom):
 * - porudžbine do 14:00 radnim danom šalju se isti dan
 * - kurir isporučuje sledeći radni dan (pon–pet)
 * - praznici još nisu uračunati
 */
const ROK_SATI = 14;
const DANI = ["u nedelju", "u ponedeljak", "u utorak", "u sredu", "u četvrtak", "u petak", "u subotu"];
const MESECI = [
  "januara", "februara", "marta", "aprila", "maja", "juna",
  "jula", "avgusta", "septembra", "oktobra", "novembra", "decembra",
];

const radniDan = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6;

function sledeciRadniDan(d: Date) {
  const n = new Date(d);
  do n.setDate(n.getDate() + 1);
  while (!radniDan(n));
  return n;
}

function izracunaj(sada: Date) {
  const rok = new Date(sada);
  rok.setHours(ROK_SATI, 0, 0, 0);
  const saljeSeDanas = radniDan(sada) && sada < rok;
  const slanje = saljeSeDanas ? sada : sledeciRadniDan(sada);
  const stize = sledeciRadniDan(slanje);

  const sutra = new Date(sada);
  sutra.setDate(sutra.getDate() + 1);
  const jeSutra = stize.toDateString() === sutra.toDateString();
  const datum = `${stize.getDate()}. ${MESECI[stize.getMonth()]}`;
  const kad = jeSutra ? `sutra, ${datum}` : `${DANI[stize.getDay()]}, ${datum}`;

  let preostalo: string | null = null;
  if (saljeSeDanas) {
    const min = Math.ceil((rok.getTime() - sada.getTime()) / 60000);
    const h = Math.floor(min / 60);
    const m = min % 60;
    preostalo = h > 0 ? `${h} h ${m} min` : `${m} min`;
  }
  const kratko = jeSutra ? "sutra" : DANI[stize.getDay()];
  return { kad, kratko, preostalo };
}

export function Isporuka({ className }: { className?: string }) {
  const [stanje, setStanje] = useState<ReturnType<typeof izracunaj> | null>(null);

  useEffect(() => {
    const osvezi = () => setStanje(izracunaj(new Date()));
    osvezi();
    const t = setInterval(osvezi, 30_000);
    return () => clearInterval(t);
  }, []);

  return (
    <p className={className} aria-live="polite">
      {stanje ? (
        stanje.preostalo ? (
          <>
            Naruči u narednih <strong className="font-bold">{stanje.preostalo}</strong> i paket stiže{" "}
            <strong className="font-bold whitespace-nowrap">{stanje.kad}</strong>.
          </>
        ) : (
          <>
            Naruči sada i paket stiže <strong className="font-bold whitespace-nowrap">{stanje.kad}</strong>.
          </>
        )
      ) : (
        <>Paket stiže za 1 do 2 radna dana.</>
      )}
    </p>
  );
}

/** Kratka oznaka za karticu proizvoda: "Stiže sutra" / "Stiže u ponedeljak". */
export function RokKratko({ className }: { className?: string }) {
  const [kratko, setKratko] = useState<string | null>(null);
  useEffect(() => {
    const osvezi = () => setKratko(izracunaj(new Date()).kratko);
    osvezi();
    const t = setInterval(osvezi, 60_000);
    return () => clearInterval(t);
  }, []);
  return <span className={className}>{kratko ? `Stiže ${kratko}` : "Stiže za 1 do 2 dana"}</span>;
}
