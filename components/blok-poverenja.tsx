import { Truck } from "lucide-react";
import { ArrowGoBackLineIcon } from "@/components/ui/arrow-go-back-line-icon";
import { CashBanknoteIcon } from "@/components/ui/cash-banknote-icon";
import { cn } from "@/lib/utils";

/*
 * Blok poverenja: siva kartica #F7F7F7 radius 15 (OneThing), redovi razdvojeni belom linijom, ikonica ink 20px. Ikonice za novac i povraćaj su
 * Pavlove (06.12.). Tekstovi o roku i povraćaju su nacrti iz konteksta dok se ne potvrde.
 */
export function BlokPoverenja({ className }: { className?: string }) {
  const red = "flex items-start gap-3 px-4 py-3.5 text-[14px] leading-5 text-ink";
  return (
    <ul className={cn("divide-y divide-white rounded-[15px] bg-surface-subtle", className)}>
      <li className={red}>
        <Truck className="mt-px size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
        <span>
          <strong className="font-semibold text-success">Stiže za 1–2 dana.</strong> Roba je već u magacinu u Srbiji.
        </span>
      </li>
      <li className={red}>
        <CashBanknoteIcon size={20} className="mt-px shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Plaćaš pouzećem</strong>, kad paket stigne.
        </span>
      </li>
      <li className={red}>
        <ArrowGoBackLineIcon size={20} className="mt-px shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold">Vraćaš lako</strong> u roku od 14 dana.
        </span>
      </li>
    </ul>
  );
}
