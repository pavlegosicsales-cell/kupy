@AGENTS.md

# Kupy

Srpska online prodavnica (roba iz Kine, već u magacinu u Srbiji, dostava 1 do 2 dana, pouzećem).
Brend list: `brend/kupy-finalni-logo.png`.

## Kontekst (`kontekst/`, bez duplikata: svaka informacija živi na jednom mestu)
- `kupy-kontekst.json` — **ulaz, čitaj prvo**: pravila za pisanje i obećanja, brend (domen, eKupi), strategija.
- `kupy-claude-code-kontekst.md` — brifing sajta: principi dizajna, MVP, tehnički stek.
- `kupy-profil-proizvoda.json` — obećanja, USP, jezik, odgovori na prigovore, `open_decisions_for_pavle`.
- `kupy-icp-profil.json` — kupac (persona Jelena), statistika, plejbuk komunikacije, etičke granice.
- `[POTVRDI]` i `open_decisions_for_pavle` = nepotvrđeno: rok (14h, „sutra" radnim danima), besplatna
  dostava, povraćaj, plaćanje, podrška. Na sajtu samo kao nacrt, nikad kao konačno obećanje.
- Ime „Kutija" je staro i ne sme da se pojavi.
Piši Pavlu na srpskom. Pre velikih odluka (arhitektura, plaćeni servisi) pitaj.

## Pokretanje
`npm run dev` → http://localhost:8800

## Struktura
- `app/` stranice (Next.js 16, App Router), `app/globals.css` = dizajn tokeni (boje, Inter)
- `components/` delovi strane; `components/ui/` preuzete komponente (banner, border-beam)
- `lib/primeri.ts` = PRIMERI proizvoda (izmišljeni) dok partner ne pošalje robu
- `public/primeri/` fotke primera sa otvorenih kolekcija, autori u `credits.json`

## Pravila
- Globalni CSS ide u `@layer base`, inače gazi Tailwind klase.
- Boje: plava #2F5BFF, tamna #0E1330, svetla #EEF2FF, limeta #C6FF3D (akcije, popusti).

## Tipografija (iz „Kupy tipografija: fontovi koji prodaju", 04.12.2026)
- Font: **Inter** (Google Fonts, SIL OFL), jedna porodica za ceo sajt, težine 400 do 800.
  Učitavanje preko `next/font/google`: subsets ["latin", "latin-ext"] (latin-ext je obavezan zbog č ć š ž đ),
  weight "variable", display "swap", variable "--font-inter". Bez opsz ose. Bez drugih fontova.
- `<html lang="sr-Latn">`.
- Skala (mobilni → desktop, px, veličina/visina reda, debljina) — tokeni u `app/globals.css`,
  klase `text-<ime>` (telefon) i `md:text-<ime>-d` (desktop):
  - display 32/36 → 48/52, 800, -0.02em (baneri)
  - h1 22/28 → 28/34, 700, -0.01em (naziv proizvoda na stranici, kategorija)
  - h2 20/26 → 24/30, 700 | h3 17/24 → 18/26, 600
  - body 16/24 → 16/26, 400 (opisi max-width 70ch)
  - card (card-title) 14/20 → 15/22, 500, max 2 reda (line-clamp-2)
  - price-lg 28/32 → 36/40, 800 | price 21/26 → 24/30, 800 (06.12.: Pavle tražio krupniju cenu na kartici)
  - button 16/20, 700 | meta 13/18, 500 | caption 12/16, 400
- Nikad tekst ispod 12px. Polja za unos uvek 16px (iOS zum).
- Cene: komponenta `components/cena.tsx` (`Cena`, `StaraCena`, `BedzPopusta`). Format `1.299 RSD`
  (tačka za hiljade, bez decimala, nedeljivi razmak pre RSD), `tabular-nums`, broj 800,
  valuta ~60% veličine u 600, boja #0E1330. Nikad plava ni crvena.
- Stara cena: 13px, 400, line-through, #6B7194 (`text-siva`), ispod nove cene (kao Shoppster), nova krupno gore.
- Popust bedž: "−35%", 12-13px, 800, tekst #0E1330 na #C6FF3D. Lime nikad kao boja teksta na beloj.
- Dugmad: 16px 700, obična slova (ne VELIKA), glavno belo na #2F5BFF, visina 48px na telefonu,
  tekst = glagol + ishod ("Dodaj u korpu", "Naruči, plati pouzećem").
- Nazivi proizvoda: kratki, ljudski, bez VELIKIH slova i emodžija, najvažnije u prvih 40 znakova.
- Ako se doda ćirilica: Geologica samo za subsets ["cyrillic"], Inter ostaje za latinicu i cifre.

## Skillovi (kopija iz Deko-Pro-Sajt, 04.12.2026; isti su instalirani i u `~/.claude/skills`)
- `skills/00-site-teardown` — referentni sajt → plan gradnje
- `skills/04-taste-skill` — **design-taste-frontend**: umetnička režija, `scripts/inspect.mjs` meri na 1440/768/390, `scripts/assets.mjs` slike iz otvorenih arhiva. Radni fajlovi u `.taste-skill/`.
- `skills/05-emil-kowalski` — animate, animation-performance, apple-design, break-ui, emil-design-eng, find-animation-opportunities, improve/review/remove-animations, pick-ui-library, prototype (animate-expo, ask-sonner, write-swift, mobile-native su za aplikacije, ne za sajt)
- `skills/06-impeccable` — dizajn komande (`/impeccable critique · audit · polish · typeset · layout · animate · adapt · harden`)
- `skills/07-scroll-craft` — hero „scroll to video", slojeviti hero
