# Site Teardown: OneThing (Daily Gummies)

**URL:** https://onething.framer.ai/
**Built by:** Adheeb (Framer šablon, „Created by Adheeb" u futeru)
**Platform:** Framer (published Jun 15 2026), bez eksternog CSS-a, sve u inline `<style>` + `style` atributima
**Date analyzed:** 2026-12-10
**Izvori:** `siteteardown` (sačuvan HTML, 612 KB, lokalno, ne ide u git), `research/ref/styles.css` (izvučeni inline stilovi),
`research/ref/appear.json` (Framer appear animacije), `research/ref/probe.json` + `probe-sazetak.txt` (computed stilovi
svakog `data-framer-name` elementa na 1440 i 390), `research/ref/snimci/` (snimci originala, ekran po ekran).

## Tech Stack (Confirmed from Source)

| Technology | Evidence | Purpose |
|---|---|---|
| Framer | `<!-- Made in Framer -->`, `script_main.*.mjs` | ceo sajt |
| Framer Motion appear | `<script type="framer/appear" id="__framer__appearAnimationsContent">` | ulazne animacije (opacity + y + spring) |
| Framer Ticker | `Benefits Ticker`, `Reviews Ticker`, top bar | beskonačne trake (marquee) |
| Fontshare fontovi | `framerusercontent.com/third-party-assets/fontshare/...` | Switzer (tekst), Manrope (naslovi) |

## Design System

### Colors
| Name/Usage | Value |
|---|---|
| Tekst, crna dugmad | `#000` |
| Pozadina | `#fff` |
| Sekundarni tekst | `rgba(0,0,0,.7)`; slabiji `.5`, `.4`, `.3` (precrtana cena) |
| Plava traka na vrhu | `rgb(1,90,253)` = `#015AFD` |
| Plavi akcent (progres, tačke) | `#008BFC`; pozadina etikete `rgba(0,147,252,.1)` |
| Hero gradijent | `linear-gradient(0deg,#DEF6FF -3%,#FFF 81.59%,#DEF6FF 105%)` |
| Sekcija sastojaka | `#D9F7FF` |
| Siva kartica (FAQ, birač, mini proizvod) | `#F7F7F7` |
| Featured pozadina | `linear-gradient(#FDFCFC 68%,#FFF 100%)` |
| Zvezdice | `#FDC75C` |
| Staklo na tamnom | `rgba(255,255,255,.1)` + `backdrop-filter: blur(10px)`; linije `rgba(255,255,255,.15)` |

### Typography
| Role | Font Family | Weight | Letter-spacing | Sizes (desktop / tablet / mobile) |
|---|---|---|---|---|
| H1 | Manrope | 700 | -0.03em | 65 / 54 / 36, lh 1.1 |
| H2 | Manrope | 600 | -0.02em | 40 / 36 / 28, lh 1.2 |
| H3 (statistika) | Manrope | 600 | -0.02em | 30 / 24, lh 1.2–1.4 |
| H5 (naslov koraka) | Manrope | 600 | -0.02em | 25 / 22 / 18, lh 1.2 |
| Razmaknuto („G U M M I E S") | Manrope | 700 | 0.94em | 26 / 24 / 18 |
| Lead | Switzer | 400 | 0 | 20 / 18 / 16, lh 1.6 (1.4 mobilni) |
| Telo | Switzer | 400 | 0 | 16 / 15, lh 1.5, boja .7 |
| Naslov stavke | Switzer | 500 | -0.02em | 18, lh 1.2 |
| Dugme | Switzer | 500 | 0 | 16 (15 mobilni) |
| Meni, traka | Switzer | 400–500 | 0 | 14 |
| Sitno | Switzer | 400 | 0 | 12 |

### Spacing System
Fiksne vrednosti po breakpointu. Sekcije: padding `80–100px 60px` desktop, `40px 25px` mobilni; unutrašnji stack max 1200px
(1000 za info kartice, 955 sastojci). Razmaci u stackovima 10/16/24/32/40/60/80px.
Radijusi: pilula 99px, kartice 15px, veće slike 25px, mini proizvod 18px, unutrašnja opcija 12px, FAQ red 10px.

### Responsive Approach
Framer breakpointi: ≥1200 desktop, 810–1199 tablet, <810 mobilni (neke komponente 680). Mobilni: sve u jednu kolonu,
padding 25px, dugmad pune širine u CTA.

## Effects Breakdown

| Effect | Implementation | Complexity | Cloneable? |
|---|---|---|---|
| Plava traka sa porukama | Ticker: red teksta sa `•` beskonačno klizi levo | Low | Yes (CSS keyframes) |
| Prozirni meni | fiksan, `backdrop-filter: blur(5px)`, bez pozadine | Low | Yes |
| Hero „lebdeći" bombone | 7 PNG-a, rotirani (47°, -50°, 285°…), neki `blur(3px)`/`blur(5px)` za dubinu; appear y -80→0 spring bounce .2, delay .5 | Low | Yes |
| Ulazne animacije | opacity .001→1, y 40/50→0, spring (bounce .2, 1.5–2 s, delay .2–.4) | Low | Yes (IntersectionObserver + CSS) |
| Benefits ticker | kartice 220×275, radius 15, slika + naslov + opis, beskonačno klizi | Low | Yes |
| Timeline sa progresom | traka 5px `rgba(0,147,252,.1)`, punjenje `#008BFC` raste sa skrolom; etikete „Week 1" pilule | Med | Yes |
| Featured logotipi | ticker logotipa sa maskom (gradijent sa strane) | Low | Ne koristimo (bez lažnog dokaza) |
| All-in-one | slika preko cele širine 815px, beli naslov, stakleni „label" sa tačkom i linijom, mini kartica proizvoda dole | Low | Yes |
| Sastojci | `#D9F7FF`, 3 stavke levo, slika u sredini, 3 desno, ikonice 18px | Low | Yes |
| Info kartice | tekst + slika 470×470 sa tamnim gradijentom i staklenom karticom (grafikon, tabela) | Med | Yes |
| Buy sekcija | slika 590×590 `#F7F7F7` radius 25 + brojač „/ 03", birač opcija u sivoj kartici (izabrana bela radius 12), crno dugme pune širine, red 3 ikonice, harmonika | Med | Yes |
| FAQ | siva kartica 600px, padding 10, redovi beli sa „+" | Low | Yes |
| CTA | slika preko cele širine, gradijent `transparent 56% → rgba(0,0,0,.3)`, belo + stakleno dugme | Low | Yes |
| Recenzije ticker | kartice 320×320 sa tamnim gradijentom, zvezdice, citat | Low | Kao ticker proizvoda (bez izmišljenih recenzija) |

## Implementation Details

### Hero
```
Hero - Section: 900px (800 mobilni), padding 170px 60px 60px (160px 25px mobilni), gradijent gore.
Header Stack: H1 65/71.5 Manrope 700 -1.95px, p 20/32 Switzer, crno dugme 16px 25px radius 99.
Desktop sloj 1100×1100 centriran ispod teksta; bombone (veličina, rotacija, blur):
  G1 219px 47° blur3 | G2 250px -50° blur3 | G3 167px 285° | G4 180px 145° | G5 136px -32° | G6 150px 53° blur5 | G7 83px -59° blur5
Appear: {opacity .001, y -80} → {opacity 1, y 0}, spring bounce .2, delay .5.
```
Ključ: dubina je samo `filter: blur()` na manjim/daljim komadima. Nema 3D-a.

### Mini kartica proizvoda (ponavlja se 3 puta)
```
Small Grey: 360×86, padding 8px 15px 8px 8px, gap 20, #F7F7F7, radius 18, blur(5px)
Outer Frame: 70×70 beli, radius 15, padding 10 (slika 50×50)
Info: naziv 16/500 + cena; desno crni krug sa strelicom.
```

### Birač opcija (Buy)
```
Selector: #F7F7F7, padding 10, gap 8, radius 15
V1 Pressed: beli, padding 15, radius 12 (izabrano) | V2 Default: providno
Radio: krug 20px, unutra crna tačka 12px; stara cena Manrope 16/600 rgba(0,0,0,.3) precrtana
```

## Assets Needed to Recreate
1. Lebdeći predmeti u heru: za Kupy **paketić iz logotipa** (`KupyZnak`, vektor, bez snimanja).
2. Fotografije za ticker, timeline, all-in-one i CTA: postojeće `public/proizvodi/*.jpg` i `public/baneri/*.jpg`.
3. Fontovi: Manrope (Google Fonts, `next/font`), Switzer (Fontshare, ITF Free Font License, servira se sa Fontshare CSS-a).

## Build Plan (Kupy)

- Next.js 16 (postojeći), Tailwind v4 tokeni, bez novih paketa: marquee i appear su CSS + IntersectionObserver.
- Pretraga ostaje postojeća (Pavle 10.12.: „searchbar ostane skroz sličniji").

**Početna, redom:** plava traka (ticker) → prozirni meni sa pretragom i crnom pilulom Korpa → hero (paketići lebde)
→ kategorije kao benefits ticker → „Kako stiže" timeline → proizvodi u trendu → akcije preko cele širine
→ „Šta dobijaš" na `#D9F7FF` → info kartice (konačna cena, rok) → izdvojeni proizvod (buy sekcija) → FAQ → CTA
→ ticker proizvoda → futer.

**Ostale strane:** iste dugmad (crne pilule), sive kartice 15px, Manrope naslovi; stranica proizvoda = buy sekcija.

## Notes
- Ne kopiramo: magazinske logotipe, zvezdice, „9,500+ customers" i citate kupaca (Kupy nema recenzije, bez izmišljanja).
- Tekst i obećanja ostaju Kupy pravila (nepotvrđeno = nacrt).
- „Made in Framer" bedž se ne prenosi.
