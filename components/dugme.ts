/*
 * Klase dugmadi (Kupy Button): pravougaona, radius 10, nikad pilula, 16px 600, visina 48 (sm 40).
 * Primary jedno po ekranu. Secondary: belo sa okvirom line-strong. Ghost: Otkaži/Zatvori.
 */
const osnova =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:border-transparent disabled:bg-surface-muted disabled:text-ink-muted disabled:active:scale-100";

export const dugme = {
  primary: `${osnova} h-12 border-transparent bg-brand px-[22px] text-[16px] leading-5 text-white hover:bg-brand-hover`,
  secondary: `${osnova} h-12 border-line-strong bg-surface px-[22px] text-[16px] leading-5 text-ink hover:border-ink`,
  ghost: `${osnova} h-12 border-transparent bg-transparent px-3 text-[16px] leading-5 text-ink hover:bg-surface-muted`,
  sm: "!h-10 !px-4 !text-[15px]",
};

export const link =
  "inline-flex items-center gap-1 font-medium text-brand underline-offset-[3px] hover:text-brand-hover hover:underline";
