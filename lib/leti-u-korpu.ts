/*
 * "Let u korpu": slika proizvoda se skupi u krug iznad kartice i u luku odleti do ikone korpe
 * u zaglavlju ([data-korpa-cilj]). Samo transform i opacity (WAAPI), bez biblioteka.
 * Kad sleti, šalje događaj "kupy:korpa-sletanje" (korpa se zaklati, brojač skoči).
 */
export const DOGADJAJ_SLETANJE = "kupy:korpa-sletanje";

export function smanjenoKretanje() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function letiUKorpu(izvor: HTMLElement | null, src: string, gotovo: () => void) {
  const cilj = document.querySelector<HTMLElement>("[data-korpa-cilj]");
  if (!izvor || !cilj || smanjenoKretanje()) {
    gotovo();
    window.dispatchEvent(new Event(DOGADJAJ_SLETANJE));
    return;
  }

  const a = izvor.getBoundingClientRect();
  const b = cilj.getBoundingClientRect();
  const V = 64; // prečnik kruga u letu
  const sx = a.left + a.width / 2;
  const sy = a.top + a.height / 2;
  const dx = b.left + b.width / 2 - sx;
  const dy = b.top + b.height / 2 - sy;
  const s0 = Math.max(1, Math.min(a.width, a.height) / V);
  // vrh luka: malo iznad višeg od dve tačke, ali nikad iznad vrha ekrana
  const vrhApsolutno = Math.max(V / 2 + 12, Math.min(sy, sy + dy) - 48);
  const vrh = vrhApsolutno - sy;
  const D = 820;

  const omot = document.createElement("div");
  Object.assign(omot.style, {
    position: "fixed", left: `${sx - V / 2}px`, top: `${sy - V / 2}px`, width: `${V}px`, height: `${V}px`,
    zIndex: "9999", pointerEvents: "none", willChange: "transform",
  });
  const sloj = document.createElement("div");
  Object.assign(sloj.style, { width: "100%", height: "100%", willChange: "transform" });
  const slika = document.createElement("img");
  slika.src = src;
  slika.alt = "";
  Object.assign(slika.style, {
    width: "100%", height: "100%", objectFit: "cover", borderRadius: "9999px", border: "3px solid #fff",
    boxShadow: "0 10px 30px -6px rgba(14,19,48,.35)", willChange: "transform, opacity",
  });
  sloj.appendChild(slika);
  omot.appendChild(sloj);
  document.body.appendChild(omot);

  // 0–28%: skupljanje u krug na mestu; 28–100%: let (X ravnomerno, Y luk: gore pa dole)
  omot.animate(
    [
      { transform: "translateX(0)", offset: 0 },
      { transform: "translateX(0)", offset: 0.28, easing: "cubic-bezier(0.45,0,0.25,1)" },
      { transform: `translateX(${dx}px)`, offset: 1 },
    ],
    { duration: D, fill: "forwards" },
  );
  sloj.animate(
    [
      { transform: "translateY(0)", offset: 0 },
      { transform: "translateY(0)", offset: 0.28, easing: "cubic-bezier(0.2,0.7,0.3,1)" },
      { transform: `translateY(${vrh}px)`, offset: 0.55, easing: "cubic-bezier(0.6,0,0.9,0.4)" },
      { transform: `translateY(${dy}px)`, offset: 1 },
    ],
    { duration: D, fill: "forwards" },
  );
  const anim = slika.animate(
    [
      { transform: `scale(${s0})`, borderRadius: "12%", opacity: 1, offset: 0, easing: "cubic-bezier(0.23,1,0.32,1)" },
      { transform: "scale(1)", borderRadius: "50%", opacity: 1, offset: 0.28 },
      { transform: "scale(0.85)", opacity: 1, offset: 0.7 },
      { transform: "scale(0.3)", opacity: 0.6, offset: 1 },
    ],
    { duration: D, fill: "forwards" },
  );
  anim.onfinish = () => {
    omot.remove();
    gotovo();
    window.dispatchEvent(new Event(DOGADJAJ_SLETANJE));
  };
}
