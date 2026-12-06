# Kupy design system: uputstvo za Claude Code

> Gde su fajlovi u ovom repou: tokeni = `Kupy/tokens.css` (u uputstvu „kupy-tokens.css"), vrednosti komponenti = `Kupy/components/bundle.css` (u uputstvu „kupy-komponente-referenca.css", klase `k-…`), pregled svake komponente = `Kupy/components/<Ime>/preview.html` + `README.md` (umesto foldera `primeri/`). Tokeni su prevedeni u Tailwind u `app/globals.css`.

Pre svake izmene izgleda pročitaj ovaj fajl i drži ga se.

## Najvažnije: šta se NE menja
Raspored, veličine i pozicije elemenata na sajtu su namerni. Ne pomeraj sekcije, ne menjaj mrežu, ne dodaj i ne briši elemente. Menja se samo izgled: boje, uglovi, okviri, senke, tipografija, ikonice, stanja (hover, fokus, izabrano).

## Zašto je izgledalo "AI"
- Puna električno plava polovina hero banera, lime pilula sa strelicom, tačkice slajdera: tipičan šablon.
- Tamna traka na vrhu sa gradijentom i sjajem.
- Bele kartice na sivoj sekciji, okrugla plava dugmad korpe na svakoj kartici, lime bedževi sa tačkicom.
- Stock fotografije različitog stila (neke na beloj, neke lifestyle), neke sa tuđim brendom (logo bušilice, slušalice). To je i pravni rizik.
- Dva fonta.

## Pravila
- Bela stranica, ink tekst, brand plava samo za radnju (glavno dugme, linkovi, fokus). Najviše ~10% ekrana plavo.
- deal lime samo za popust: bedž "−24%", "Ušteda X RSD", kvadratić pored linka "Akcije". Nikad dugme, tekst ili pozadina.
- Bez gradijenata, sjaja i senki na karticama. Razdvajaju prostor i linija line. Senka samo: header pri skrolu (shadow-sticky) i plutajući slojevi (shadow-pop).
- surface-subtle samo za pločice slika, hero panel, sažetak porudžbine, futer.
- Jedan font: Inter preko next/font/google (subsets latin, latin-ext, težine 400–800, varijabla --font-inter).
- Ikonice: lucide-react, strokeWidth={1.75}, 20–24px, boja ink. Bez emodžija i bez krugova iza ikonica.
- Dugmad pravougaona, rounded-[10px], nikad pilule. Visina 48px (mala 40px). Tekst 16px 600, obična slova.
- Cena uvek ink, 800, tabular-nums, "1.890 RSD" sa nedeljivim razmakom; "RSD" ~60% veličine, 600. Stara cena 13px precrtana ink-faint.
- Fokus: outline 2px brand, offset 2px na svemu što se klikće. Polja za unos 16px.
- Tekst na "ti", kratko, brojevi umesto prideva. Bez lažne hitnosti. Obećanja (dostava, povrat) samo potvrđena.

## Element po element (postojeći sajt → novi izgled)
**Traka na vrhu:** bg-ink text-white text-[13px] font-medium, bez gradijenta. Tri stavke sa Lucide ikonicom 15px (Truck, Banknote, Package): "Stiže za 1–2 dana", "Plaćaš pouzećem", "Roba je već u magacinu u Srbiji". Lime se uklanja. Na mobilnom jedna stavka.

**Header:** beo, border-b border-line, visina 72px. Linkovi 15px 500 ink-secondary, hover ink + donja linija 2px. Pored "Akcije" mali lime kvadrat 8px. Pretraga: 44px, bg-surface-subtle, bez okvira, rounded-[10px], lupa levo unutar polja; fokus: bg-white border-ink ring-[3px] ring-brand-soft. Bez okruglog plavog dugmeta. "Prijavi se" i "Korpa": ikonica 22px iznad labele 12px; brojač korpe bg-ink text-white krug 18px sa belim okvirom 2px.

**Hero (ista veličina i mesto):** levi panel bg-surface-subtle umesto plave. Mali zeleni nadnaslov sa ikonicom ("Već je u Srbiji"), naslov 48/52 800 tracking-[-0.025em] u ink, drugi red ("Stiže sutra.") u brand. Tekst 17/26 ink-secondary. Dugme Primary plavo pravougaono "Pogledaj ponudu" + tekst-link "Kako radi dostava ›". Ceo baner rounded-[20px], bez senke. Strelice: beli krugovi 40px (bg-white/90), bez senke, pored njih brojač "1 / 3" u istoj beloj piluli. Tačke ispod: neaktivne 6px line-strong 50%, aktivna crta 20×6 ink. Desna slika: prava fotografija koja ispunjava polje (object-cover).

**Kategorije (čipovi):** 40px, rounded-full, bg-surface-subtle, levo beli krug 28px sa ikonicom; izabrana bg-ink text-white.

**Traka poverenja:** 4 kolone sa okvirom line, rounded-[14px], ikonica 24px ink, naslov 14px 600, opis 13px ink-muted.

**Sekcija "Proizvodi u trendu":** bela pozadina. Naslov 24/30 700; desno link "Vidi sve ›" u brand.

**Kartica proizvoda:** bez bele kartice i senke.
- Slika: aspect-square rounded-[14px] bg-surface-subtle overflow-hidden, na hover scale-[1.03].
- Bedž: gore levo 10px, h-6 px-2 rounded-[6px] bg-deal text-ink text-xs font-bold, "−24%" (pravi minus), bez tačkice.
- Naziv: 15/22 500, line-clamp-2, min-h-[44px].
- Dno: cena levo; desno dugme korpe 40×40 rounded-[10px] border border-line bg-white text-ink, hover bg-brand text-white border-brand; posle dodavanja 1,5 s bg-success sa kvačicom.
- Ispod: text-[13px] font-medium text-success + Truck ikonica: "Stiže za 1–2 dana".
- Mreža: 4 kolone, gap-x-6 gap-y-8 (desktop); 2 kolone, gap-x-3 gap-y-6 (mobilni).

**Stranica proizvoda:** galerija levo (1:1 na surface-subtle, sličice, izabrana border-2 border-ink). Desno: bedž "Na stanju u magacinu" (bg-success-soft text-success), naziv 28/34 700, ocena (zvezdice u ink), cena 36/40 800 + stara + "Ušteda" na lime + "Konačna cena sa PDV-om", varijante (izabrana border-2 border-ink, ne plava), količina 48px + "Dodaj u korpu" Primary, blok poverenja sa 3 reda u okviru line, opis i tabela mera.

**Forma i korpa:** polja 48px, border-line-strong rounded-[10px], labela iznad 14px 600; greška border-danger + tekst sa ikonicom. Pouzeće kao prva velika radio kartica, unapred izabrana. Sažetak bg-surface-subtle rounded-[14px] p-6, ukupno 24px 800, napomena "Ovo je konačan iznos. Kurir neće tražiti ništa više." i dugme "Naruči, plati pouzećem".

## Slojevi i ostali ekrani
**Zajedničko za slojeve:** zatamnjenje bg-[rgb(14_19_48/0.48)]; bočni panel 440px desno, bg-white shadow-pop, zaglavlje (naslov 18px 700 + okrugli X 40px) i border-b border-line, telo se skroluje, dno sa dugmetom uvek vidljivo i border-t border-line. Prozor: rounded-[20px] shadow-pop, na sredini. Zatvaranje na X, Esc i klik na zatamnjeno; fokus zarobljen unutra. Na telefonu oba postaju donji list (rounded-t-[20px], 90% visine). Nikad prozor koji se sam otvori.

**Bočni panel „Izaberi opcije":** mini proizvod (slika 88px rounded-[10px] bg-surface-subtle, naziv 2 reda, "Na stanju · Stiže za 1–2 dana" u ink-muted, cena 20px 800). Varijante: boja kao krugovi 44px, veličina kao pravougaonici 44px, izabrano border-2 border-ink (ne plavo). Blok poverenja sa 3 reda u okviru line. Link "Pogledaj sve detalje proizvoda". Dno: stepper 48px + Primary "Dodaj u korpu · 1.290 RSD", cena prati količinu. Dok varijanta nije izabrana: "Izaberi veličinu", onemogućeno.

**Bočna korpa** (posle "Dodaj u korpu" i na klik na Korpu): zelena poruka "Dodato u korpu." sa varijantom, lista mini proizvoda, "Često se kupuje uz ovo" (najviše 2, malo + dugme), dno: Proizvodi, Dostava (broj), Ukupno 24px 800, Primary "Nastavi na porudžbinu", Secondary "Vidi korpu".

**Stranica korpe /korpa:** levo redovi (slika 112px, naziv 16px, varijanta, zeleni rok, stepper 36px, tekst-dugmad "Ukloni" i "Sačuvaj za kasnije", cena desno), redovi razdvojeni border-t border-line, bez kartica i čekboksova. Desno 380px zalepljen pregled bg-surface-subtle rounded-[14px] p-6: proizvodi, popust, dostava, ukupno, "PDV je uračunat u cenu", Primary dugme, tri garancije sa kvačicom. Ispod redova "Možda ti treba i ovo" (4 kartice). Mobilni: dugme sa ukupnim zalepljeno dole.

**Porudžbina /porudzbina:** sveden header (logo, koraci Korpa → Dostava i plaćanje → Potvrda, "Podaci su zaštićeni"), bez menija i pretrage. Forma u 2 kolone: Ime, Prezime, Telefon (+381 prefiks u sivom polju), Ulica i broj, Grad (select), Poštanski broj, napomena za kurira (nije obavezno), email (nije obavezno). Plaćanje: velike radio kartice, Pouzeće prvo i izabrano. Čekboks "Javi mi na Viber kad paket krene". Desno sažetak sa mini proizvodima i "Naruči, plati pouzećem". Greške tek kad se napusti polje.

**Porudžbina primljena:** zelena kvačica u krugu success-soft, "Hvala, Ime. Porudžbina je primljena.", broj porudžbine, 3 koraka (danas pakujemo, kurir zove, plaćaš tačno X RSD), sažetak, "Prati porudžbinu" + "Nastavi kupovinu". Bez konfeta.

**Brzi pregled (samo desktop):** prozor 960px, galerija levo 440px, desno naziv 22px, ocena, cena 36px, varijante, zeleni rok, stepper + Primary, link "Svi detalji proizvoda". Na telefonu nema, klik vodi na stranicu proizvoda.

**Prijava:** prozor 440px, "Prijavi se brojem telefona", telefon +381, "Pošalji kod" (Viber/SMS), pa neutralna Secondary dugmad "Nastavi sa Google nalogom" i "Nastavi sa email adresom". Rečenica da nalog nije obavezan za kupovinu.

**Stranica proizvoda (proširena):** sličice uspravno levo od glavne slike (72px), galerija zalepljena pri skrolu, srce gore desno. Ispod prevoja: "Često se kupuje zajedno" (2–3 proizvoda, zbir, Secondary "Dodaj sva tri u korpu"), tabovi Opis / Specifikacije / Dostava i povrat / Recenzije, specifikacije u tabeli (leva kolona bg-surface-subtle text-ink-muted), harmonika Dostava/Plaćanje/Povrat desno, recenzije (velika ocena, trake u ink, "Proveren kupac", slike kupaca), "Slični proizvodi". Telefon: galerija celom širinom sa brojačem "1 / 5", detalji u harmonici, donja zalepljena traka sa cenom i "Dodaj u korpu".

**Kategorija /kategorija/[slug]:** filteri levo 240px (Kategorija, Cena od–do, Ponuda, Ocena; čekboks 20px, izabran bg-ink), aktivni filteri kao sivi čipovi sa X + "Obriši sve", sortiranje desno od naslova, mreža 3 kolone, "Prikaži još proizvoda" na kraju. Telefon: dugmad Filteri i Sortiraj, filteri u donjem listu.

**Futer:** bg-ink, gore 4 obećanja sa lime ikonicom, kolone (logo + kontakt, Kupovina, Pomoć, Kupy, Viber prijava telefonom), dole pun naziv firme, adresa, PIB, matični broj i načini plaćanja kao tekstualne oznake. Linkovi text-white/80, hover beli sa podvlakom. Telefon: kolone kao harmonika.

**Inspiracija, u našem fazonu:** od Amazona kutija za kupovinu i "Često se kupuje zajedno", od Alibabe tabela specifikacija, od Temua bočna korpa, brzi pregled i forma za adresu, od Ananasa dostava kao broj u pregledu. NE uzimamo: narandžasta/žuta dugmad, gust tekst, nazive pune ključnih reči, "skoro rasprodato", lažnu hitnost.

## Tipografija (mobilni → desktop)
display 32/36 → 48/52 800 · h1 22/28 → 28/34 700 · h2 20/26 → 24/30 700 · h3 17/24 → 18/26 600 · body 16/24 → 16/26 · card-title 14/20 → 15/22 500 · price 18/22 → 20/24 800 · price-lg 28/32 → 36/40 800 · button 16/20 600 · meta 13/18 500 · caption 12/16. Ništa ispod 12px.

## Slike
Sve slike proizvoda 1:1, proizvod centriran, ista svetlo siva pozadina, isto svetlo. Sopstvene fotografije iz Srbije. Dok ne stignu prave: neutralni placeholderi jasno označeni "Primer", bez slika sa tuđim brendom.

## Redosled rada
1. Tokeni, font, ikonice; traka na vrhu, header, hero, kartice i sekcija proizvoda (bez menjanja rasporeda). **Gotovo 06.12.2026.**
2. Bočni panel „Izaberi opcije" i bočna korpa. **Gotovo 06.12.2026.**
3. Stranica proizvoda `/proizvod/[slug]`. **Gotovo 06.12.2026.**
4. Stranica korpe, porudžbina i potvrda. **Gotovo 06.12.2026.**
5. Stranica kategorije sa filterima. **Gotovo 06.12.2026.**
6. Prijava telefonom i futer. **Gotovo 06.12.2026.**

Posle svakog koraka: snimak na telefonu i računaru.

Telefon je prioritet (Pavle 06.12.): uzor su najbolje mobilne prodavnice (Zalando, Amazon, Temu). Donja traka Početna/Kategorije/Korpa/Nalog, kompaktan baner, zalepljeno dugme na proizvodu i korpi.

Nacrti koji čekaju Pavla: dostava 350 RSD, kartica i IPS ("Uskoro"), slanje porudžbine (sada samo u pregledaču), prijava telefonom (nije uključena), Viber prijava, strane pomoći u futeru, podaci firme.
