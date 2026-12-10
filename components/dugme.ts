/*
 * Dugmad (OneThing "Black" / "White" / "Grey"): pilule radius 99, Switzer 16px 500, padding 16px 25px (visina ~51).
 * primary = crna; secondary = siva #F7F7F7 (na belom); ghost = providno; svetlo = belo na slici; staklo = providno belo
 * sa blur(10px) na slici. sm = "Black Small" 10px 20px, 14px.
 */
const osnova =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,color,transform,opacity] duration-200 ease-out active:scale-[0.97] disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-muted disabled:active:scale-100";

export const dugme = {
  primary: `${osnova} h-[51px] bg-ink px-[25px] text-[16px] leading-5 text-white hover:bg-ink/80`,
  secondary: `${osnova} h-[51px] bg-surface-subtle px-[25px] text-[16px] leading-5 text-ink hover:bg-surface-muted`,
  ghost: `${osnova} h-[51px] bg-transparent px-4 text-[16px] leading-5 text-ink hover:bg-surface-subtle`,
  svetlo: `${osnova} h-[51px] bg-white px-[25px] text-[16px] leading-5 text-ink hover:bg-white/85`,
  staklo: `${osnova} h-[51px] bg-white/10 px-[25px] text-[16px] leading-5 text-white backdrop-blur-[10px] hover:bg-white/20`,
  sm: "!h-[35px] !px-5 !text-[14px]",
};

export const link =
  "inline-flex items-center gap-1 font-medium text-ink underline decoration-ink/25 underline-offset-[3px] hover:decoration-ink";
