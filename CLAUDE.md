@AGENTS.md

# Kupy

**Pre svake izmene izgleda pročitaj `docs/dizajn-sistem.md` i drži ga se.** Od 10.12.2026. izvor je OneThing teardown (`research/2026-12-10-onething-teardown.md`); stari `Kupy/` sistem je zamenjen. Pretraga (`components/pretraga.tsx`) ostaje kakva jeste.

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
- `app/` stranice (Next.js 16, App Router), `app/globals.css` = dizajn tokeni (boje, Manrope + Switzer)
- `components/` delovi strane, `components/pocetna/` sekcije početne; `components/ui/` preuzete komponente (banner, border-beam)
- `lib/primeri.ts` = PRIMERI proizvoda (izmišljeni) dok partner ne pošalje robu
- `public/primeri/` fotke primera sa otvorenih kolekcija, autori u `credits.json`

## Pravila
- Globalni CSS ide u `@layer base`, inače gazi Tailwind klase.
- Boje su tokeni iz dizajn sistema (`app/globals.css`): surface, surface-subtle, surface-muted, line, line-strong,
  ink, ink-secondary, ink-muted, ink-faint, brand, brand-soft, sky, accent, accent-soft, deal (popust), success, danger.
  Stara imena (plava, tamna, limeta, pozadina, siva) su samo prečice na nove vrednosti; u novom kodu ih ne koristi.
- Tipografija, cene, dugmad, ikonice i slike: sve po `docs/dizajn-sistem.md` (Manrope naslovi, Switzer tekst,
  lucide stroke 1.75, dugmad su crne pilule iz `components/dugme.ts`, cena Manrope 600).
- Cene i bedž: `components/cena.tsx` (`Cena`, `StaraCena`, `CenaRed`, `BedzPopusta`, `RokIsporuke`).
- Kontejner strane: utility `kontejner` (max 1320px, padding 25px / 60px).
- `Pojava` animira CSS `translate`: nikad Tailwind translate klase na njoj, pozicioniraj omotač.

## Skillovi (kopija iz Deko-Pro-Sajt, 04.12.2026; isti su instalirani i u `~/.claude/skills`)
- `skills/00-site-teardown` — referentni sajt → plan gradnje
- `skills/04-taste-skill` — **design-taste-frontend**: umetnička režija, `scripts/inspect.mjs` meri na 1440/768/390, `scripts/assets.mjs` slike iz otvorenih arhiva. Radni fajlovi u `.taste-skill/`.
- `skills/05-emil-kowalski` — animate, animation-performance, apple-design, break-ui, emil-design-eng, find-animation-opportunities, improve/review/remove-animations, pick-ui-library, prototype (animate-expo, ask-sonner, write-swift, mobile-native su za aplikacije, ne za sajt)
- `skills/06-impeccable` — dizajn komande (`/impeccable critique · audit · polish · typeset · layout · animate · adapt · harden`)
- `skills/07-scroll-craft` — hero „scroll to video", slojeviti hero
