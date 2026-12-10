# Kupy design system (od 10.12.2026: OneThing jezik)

Pre svake izmene izgleda pročitaj ovaj fajl i drži ga se.

Izvor: teardown sajta onething.framer.ai u `research/2026-12-10-onething-teardown.md` (snimci i sirovi CSS lokalno u
`research/ref/`, ne idu u git). Stari Kupy sistem (Inter, pravougaona dugmad, folder `Kupy/`) je zamenjen i ne koristi se.
Tokeni žive u `app/globals.css` (`@theme`).

## Izuzetak: pretraga
`components/pretraga.tsx` ostaje kakva jeste (Pavlov zahtev: „searchbar skroz sličniji"). Ne menjaj joj izgled.

## Boje
- Crno na belom. `ink` #000, `ink-secondary` 70% crne (tekst pasusa), `ink-muted` 55%, `ink-faint` 35%.
- `brand` #015AFD: traka na vrhu, bedž popusta, aktivni korak, brojač korpe. Dugmad su CRNA, ne plava.
- `accent` #008BFC + `accent-soft` (labele tipa „Danas", „Uskoro", čipovi filtera).
- `sky` #D9F7FF (sekcija „Šta dobijaš"), `brand-soft` #DEF6FF.
- `surface-subtle` #F7F7F7: sive kartice, kontejner harmonike i izbora, pločice slika.
- Hero/prazna stanja: `linear-gradient(0deg,#def6ff -3%,#fff 81.59%,#def6ff 105%)`.
- `deal` = brand plava (bedž „−24%" je plava pilula sa belim tekstom). `success` samo za „Stiže za 1–2 dana" i popust u pregledu.

## Tipografija
- Naslovi: Manrope (next/font, `font-display`), h1 700 −0.03em 36/54/65px, h2 600 −0.02em 28/36/40px, h5 25/22/18px.
- Tekst: Switzer (Fontshare CSS link u `app/layout.tsx`), 16/15px lh 1.5, boja `ink-secondary`. Lead 20/16px.
- Dugmad: Switzer 16px 500.
- Cena: `components/cena.tsx`, Manrope 600 −0.02em, „RSD" sitno; stara cena precrtana `ink-faint`.

## Oblici
- Dugmad su PILULE (`rounded-full`): primary crna h-[51px] px-[25px], svetlo belo, staklo (bele 10% + blur 10px), sm h-[35px]. Sve iz `components/dugme.ts`.
- Kartice 15px, velike slike i paneli 25px, mini kartica 18px, opcija 12px, red harmonike 10px.
- „OneThing izbor": siv kontejner `rounded-[15px] bg-surface-subtle p-2.5 gap-2.5`, beli redovi `rounded-[12px]`.
  Koristi se za varijante, način plaćanja, stavke korpe, korake potvrde, harmoniku (`components/harmonika.tsx`).
- Polja: `h-[51px] rounded-[12px] bg-surface-subtle`, na fokus crn okvir i bela pozadina.
- Ikonice: lucide-react, strokeWidth 1.75. Okrugla crna dugmad sa strelicom ili plusom (30–36px).

## Raspored
- Kontejner: utility `kontejner` (max 1320px, padding 25px, od 64rem 60px). Sadržaj sekcija oko 1200px.
- Sekcije: 80–100px gore/dole na desktopu, 40px na telefonu. Prelomi 810 i 1200.
- Header: traka na vrhu 39px (plava, marquee) + nav 65px `bg-white/75 backdrop-blur-[5px]`, sticky. Hero se podvlači ispod.
- Telefon: donja navigacija (bela 80% + blur), lepljive trake sa dugmetom na proizvodu i korpi.

## Pokret
- `components/pojava.tsx`: opacity .001→1 i pomak y 40px→0, oprugasto, 1–1.4s, kašnjenja .2–.5s.
  **Pojava animira CSS `translate`; Tailwind v4 `translate-*` klase koriste isto svojstvo. Nikad translate klase na
  Pojava elementu, pozicioniraj omotač.**
- `components/beskonacna-traka.tsx`: marquee (kategorije, traka na vrhu, traka slika), staje na hover.
- Reduced motion: sve se odmah prikazuje.

## Sadržaj (ne menja se sa dizajnom)
- Bez lažnih recenzija, citata, logotipa medija i zvezdica (OneThing ih ima, Kupy ne).
- Nepotvrđena obećanja (14h, „sutra", cena dostave, povrat, plaćanje karticom) samo kao nacrt.
- Tekst na „ti", kratko, brojevi umesto prideva.
