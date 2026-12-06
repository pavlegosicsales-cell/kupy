Kupy je srpska online prodavnica: kineske cene, srpska dostava. Sajt treba da izgleda kao miran, uredan katalog kome se veruje, a ne kao Temu i ne kao AI šablon. Raspored, veličine i pozicije elemenata na sajtu su namerni i ostaju; ovaj sistem menja kako elementi izgledaju.

## Glavna pravila

- Bela stranica, crni (`ink`) tekst, plava (`brand`) samo za radnju. Ako na ekranu ima više od ~10% plave, nešto nije u redu.
- Lime (`deal`) samo za popust i akciju: bedž "−24%", "Ušteda", kvadratić pored "Akcije". Nikad dugme, nikad tekst, nikad pozadina sekcije.
- Bez gradijenata, sjaja, senki na karticama i "glow" efekata. Elemente razdvajaju prostor i linija `line`.
- Siva `surface-subtle` je za pločice slika, hero panel, sažetak porudžbine i futer. Ne za celu sekciju iza kartica.
- Jedan font: Inter 400–800 (preporuka, čeka Pavlovu potvrdu). Rubik i drugi fontovi se uklanjaju.
- Ikonice: Lucide (`lucide-react`), stroke 1.75, 20–24px, u `ink`. Nikad emodži, nikad ikonica u obojenom krugu.

## Sadržaj i ton

- Na "ti", kratke rečenice, brojevi umesto prideva: "Stiže za 1–2 dana", ne "munjevita dostava".
- Dugmad: glagol + ishod, obična slova: "Dodaj u korpu", "Naruči, plati pouzećem", "Pogledaj ponudu".
- Nazivi proizvoda kratki i ljudski, bitno u prvih 40 znakova: "Staklene tegle za hranu sa poklopcima, set od 3". Bez VELIKIH slova i emodžija.
- Cena: "1.890 RSD" (tačka za hiljade, nedeljivi razmak). Uvek "Konačna cena sa PDV-om" na stranici proizvoda.
- Nikad lažna hitnost ("Još samo 2!", odbrojavanje), nikad "najjeftinije", nikad anglicizmi (sale, deal, checkout).
- Obećanja o dostavi, povratu i besplatnoj dostavi pišu se samo kad ih Pavle potvrdi. Do tada: "Stiže za 1–2 dana", "Plaćaš pouzećem", "14 dana za odustanak".

## Boje

| Uloga | Token | Gde |
| --- | --- | --- |
| Podloga | `surface` | stranica, header, kartice |
| Mirna površina | `surface-subtle` | slike proizvoda, hero, sažetak, futer |
| Hover, čip | `surface-muted` | hover redova, čipovi |
| Linija | `line` | ispod headera, između redova |
| Okvir kontrole | `line-strong` | polja, stepper, varijante (3:1) |
| Tekst | `ink`, `ink-secondary`, `ink-muted` | naslovi i cene, opisi, meta |
| Stara cena | `ink-faint` | samo precrtana cena na `surface` |
| Radnja | `brand`, `brand-hover`, `on-brand` | glavno dugme, linkovi, fokus |
| Izabrano, sporedno | `brand-soft` | soft dugme, info bedž |
| Akcija | `deal`, `on-deal` | bedž popusta, ušteda |
| Isporuka, zaliha | `success`, `success-soft` | "Stiže za 1–2 dana", "Na stanju" |
| Greška | `danger` | greške u formi, nema na stanju |

Fokus tastature: `outline: 2px solid var(--focus)` sa `outline-offset: 2px` na svemu što se klikće.

## Tipografija

Stilovi su u `tokens.json` (desktop vrednosti; mobilne su u opisu svakog stila). `display` samo u hero baneru. `h2` za naslove sekcija. `card-title` 2 reda na kartici. `price` i `price-lg` 800 sa `font-variant-numeric: tabular-nums`. Ništa ispod 12px; polja za unos 16px.

## Prostor, oblici, senke

- Razmaci po 4px: `space-1` … `space-16`. Kartice: `space-6` vodoravno i `space-8` uspravno na desktopu, `space-4` na mobilnom. Ivica ekrana na mobilnom `space-4`.
- Uglovi: `radius-sm` bedževi, `radius-md` dugmad i polja, `radius-lg` slike i paneli, `radius-xl` samo hero, `radius-full` čipovi i strelice. Dugmad nisu pilule.
- Senke: `shadow-none` podrazumevano. `shadow-sticky` samo header pri skrolu, `shadow-pop` samo plutajući slojevi (meni, predlozi pretrage, korpa sa strane).

## Slike

- Sve slike proizvoda 1:1, proizvod centriran, ista svetlo siva pozadina (blizu `surface-subtle`), isto svetlo. Jedna mreža = jedan stil slike.
- Sopstvene fotografije iz Srbije, uz ruku ili metar gde pomaže. Bez stock fotografija i bez proizvoda sa tuđim brendom (logo alata, slušalica).
- Hero: jedna prava fotografija koja ispunjava desnu polovinu; tekst nikad preko slike.
- U ovom sistemu slike su ilustracije označene "Primer".

## Komponente

Svaka komponenta ima pregled i uputstvo u `components/<Ime>/`. Klase su u `components/bundle.css` (prefiks `k-`) i služe kao referenca; na sajtu se prave kao React + Tailwind komponente sa istim vrednostima.

- Navigacija: `AnnouncementBar`, `Header`, `Search`, `Footer`
- Akcije i oznake: `Button`, `Badge`, `Price`
- Proizvod: `ProductCard`, `VariantPicker`, `QuantityStepper`, `Rating`
- Početna: `PromoBanner`, `CategoryChips`, `TrustStrip`
- Slojevi: `OptionsDrawer` (Izaberi opcije), `CartDrawer` (korpa sa strane), `QuickView` (brzi pregled), `SignIn` (prijava telefonom)
- Korpa i porudžbina: `FormField`, `OrderSummary`, `CartPage`, `Checkout`, `OrderConfirmation`
- Primeri stranica: `HomePage`, `HomeMobile`, `CategoryPage`, `ProductPage`, `ProductMobile`

## Slojevi (paneli i prozori)

- Bočni panel: 440px sa desne strane, `surface`, `shadow-pop`, zatamnjenje `rgba(14,19,48,.48)`. Zaglavlje sa naslovom i okruglim X, telo koje se skroluje, dno sa dugmetom uvek vidljivo.
- Prozor (modal): `radius-xl`, `shadow-pop`, isto zatamnjenje, na sredini. Samo za brzi pregled i prijavu; sve ostalo je panel ili stranica.
- Na telefonu panel i prozor postaju donji list (bottom sheet) zaobljen gore `radius-xl`.
- Zatvaranje: X, Esc, klik na zatamnjeno. Bez iskačućih prozora koji se sami otvaraju (popust, newsletter, točak sreće).

## Inspiracija, u našem fazonu

Od velikih prodavnica uzimamo ono što radi, ne izgled: Amazon (kutija za kupovinu desno, "Često se kupuje zajedno", sličice galerije uspravno), Alibaba (tabela specifikacija, jasni načini prijave), Temu (bočna korpa, brzi pregled, forma za adresu sa prefiksom telefona), Ananas (pregled porudžbine sa dostavom kao brojem). Od njih NE uzimamo: narandžasta/žuta dugmad, gust tekst, nazive pune ključnih reči, lažnu hitnost, "skoro rasprodato", više bedževa na kartici.

## Primena na postojeći sajt

- Traka na vrhu: puna `ink`, bez gradijenta; lime iz teksta se uklanja.
- Header: pretraga bez okruglog plavog dugmeta; brojač korpe `ink`.
- Hero: ista veličina i položaj, ali levi panel `surface-subtle` umesto pune plave, naslov `ink` + drugi red `brand`, plavo pravougaono dugme umesto lime pilule, strelice + brojač "1 / 3".
- Kartice: bez bele kartice na sivoj sekciji; slika na `surface-subtle`, bedž lime pravougaonik bez tačke, dugme korpe 40×40 belo sa okvirom umesto plavog kruga, dodat zeleni rok isporuke.
- Sekcija "Proizvodi u trendu": bela pozadina, "Vidi sve" link desno.
