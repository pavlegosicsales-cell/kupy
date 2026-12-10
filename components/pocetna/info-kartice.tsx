import Image from "next/image";
import { CircleCheck } from "lucide-react";
import { Pojava } from "@/components/pojava";

/*
 * Info kartice (OneThing "Features - Section"): dve kartice max 1000px, tekst 470 + slika 470×470 sa tamnim
 * gradijentom (transparent 40% → rgba(0,0,0,.5)) i staklenom karticom (blur 10, linije rgba(255,255,255,.15)).
 * Druga kartica obrnuto: slika levo, tekst desno, sa dve statistike (Manrope 30/24).
 */
const stakleno = "rounded-[15px] bg-white/10 p-5 text-white backdrop-blur-[10px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.15)]";

export function InfoKartice() {
  return (
    <section className="py-10 md:pb-[60px] md:pt-[100px]">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-[60px] px-[25px] md:gap-20">
        {/* 1: konačna cena */}
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-[60px]">
          <div className="flex flex-col gap-10 md:h-[470px] md:justify-between md:py-[15px]">
            <div className="flex flex-col gap-4">
              <Pojava as="h2" className="text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
                Konačna cena, bez iznenađenja na vratima
              </Pojava>
              <Pojava kasni={0.2} as="p" className="text-[15px] leading-[1.5] text-ink-secondary md:text-[16px]">
                Cena koju vidiš je cena koju plaćaš. PDV je uračunat, a carine nema jer roba ne prelazi granicu. Dostavu vidiš pre nego što naručiš.
              </Pojava>
            </div>
            <ul className="flex flex-col gap-3">
              {["PDV uračunat u cenu", "Bez carine i dažbina", "Dostava prikazana pre porudžbine", "Plaćaš tek kad paket stigne"].map((t, i) => (
                <Pojava as="li" key={t} kasni={i * 0.08} className="flex items-center gap-2.5 text-[15px] text-ink">
                  <CircleCheck className="size-[18px] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  {t}
                </Pojava>
              ))}
            </ul>
          </div>
          <Pojava kasni={0.2} className="relative order-first aspect-square overflow-hidden rounded-[15px] md:order-none">
            <Image src="/baneri/pouzece.jpg" alt="" fill sizes="(min-width: 768px) 470px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0)_40%,rgb(0_0_0/0.5)_100%)]" />
            <div className={`absolute inset-x-5 bottom-5 md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[355px] md:-translate-x-1/2 md:-translate-y-1/2 ${stakleno}`}>
              <p className="text-[14px] font-medium">Primer računa</p>
              <dl className="mt-4 divide-y divide-white/15 text-[13px]">
                {[
                  ["Staklene tegle, 5 kom", "1.890 RSD"],
                  ["PDV", "uračunat"],
                  ["Carina", "0 RSD"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2">
                    <dt className="text-white/75">{k}</dt>
                    <dd className="tabular-nums">{v}</dd>
                  </div>
                ))}
                <div className="flex justify-between pt-3 text-[15px] font-semibold">
                  <dt>Plaćaš kuriru</dt>
                  <dd className="tabular-nums">1.890 RSD + dostava</dd>
                </div>
              </dl>
            </div>
          </Pojava>
        </div>

        {/* 2: rok */}
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-[60px]">
          <Pojava className="relative aspect-square overflow-hidden rounded-[15px]">
            <Image src="/baneri/stize-sutra.jpg" alt="" fill sizes="(min-width: 768px) 470px, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(rgb(0_0_0/0)_40%,rgb(0_0_0/0.5)_100%)]" />
            <div className={`absolute inset-x-5 bottom-5 ${stakleno}`}>
              <p className="text-[14px] font-medium">Koliko se čeka paket</p>
              <div className="mt-5 flex h-[120px] items-end gap-3">
                <div className="flex w-1/3 flex-col items-center gap-2">
                  <span className="text-[12px] text-white/80">Kupy</span>
                  <span className="h-[22px] w-full rounded-[8px] bg-white" />
                  <span className="text-[12px] font-medium">1–2 dana</span>
                </div>
                <div className="flex w-2/3 flex-col items-center gap-2">
                  <span className="text-[12px] text-white/80">Paket iz inostranstva</span>
                  <span className="h-[80px] w-full rounded-[8px] bg-white/25" />
                  <span className="text-[12px] font-medium">nedeljama</span>
                </div>
              </div>
            </div>
          </Pojava>
          <div className="flex flex-col gap-10 md:h-[470px] md:justify-between md:py-[15px]">
            <div className="flex flex-col gap-4">
              <Pojava as="h2" className="text-[28px] leading-[1.2] font-semibold md:text-[36px] lg:text-[40px]">
                Bez čekanja paketa iz Kine
              </Pojava>
              <Pojava kasni={0.2} as="p" className="text-[15px] leading-[1.5] text-ink-secondary md:text-[16px]">
                Ista roba koju bi naručio iz inostranstva, samo što je već ovde. Nema praćenja broda, nema carine i nema nagađanja kad stiže.
              </Pojava>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                ["1–2 dana", "Od porudžbine do tvojih vrata."],
                ["0 RSD", "Carine, jer roba ne prelazi granicu."],
              ].map(([b, t], i) => (
                <Pojava key={b} kasni={i * 0.1} className="flex flex-col gap-2">
                  <p className="font-display text-[24px] leading-[1.4] font-semibold tracking-[-0.02em] md:text-[30px] md:leading-[1.2]">{b}</p>
                  <p className="text-[15px] leading-[1.5] text-ink-secondary">{t}</p>
                </Pojava>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
