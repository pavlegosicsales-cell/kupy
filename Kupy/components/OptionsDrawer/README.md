# OptionsDrawer

Bočni panel sa desne strane kad proizvod ima varijante, a kupac klikne dugme korpe na kartici; širina 440px, preko stranice zatamnjene sa 48% `ink`.

- Zaglavlje: "Izaberi opcije" 18px 700 + okrugli X (40px). Linija `line` ispod.
- Telo: mini proizvod (slika 88px na `surface-subtle`, naziv 2 reda, zaliha i rok u `ink-muted`, cena), pa VariantPicker, pa blok poverenja (isti kao na stranici proizvoda), pa link "Pogledaj sve detalje proizvoda".
- Dno je zalepljeno: QuantityStepper + Primary dugme sa cenom ("Dodaj u korpu · 1.290 RSD"). Cena u dugmetu se menja sa količinom.
- Ako varijanta nije izabrana, dugme kaže "Izaberi veličinu" i stoji onemogućeno; nikad poruka greške pre klika.
- Zatvara se na X, Esc i klik na zatamnjeno. Fokus ostaje zarobljen u panelu.
- Mobilni: isti sadržaj kao donji list (bottom sheet) na 90% visine, zaobljen gore `radius-xl`.
