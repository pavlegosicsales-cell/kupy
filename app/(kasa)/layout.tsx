import { KasaGlava } from "@/components/kasa-glava";

/* Porudžbina: svedeni header (logo, koraci, "Podaci su zaštićeni"), bez menija i pretrage. */
export default function KasaLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <KasaGlava />
      {children}
    </>
  );
}
