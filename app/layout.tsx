import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BocnaKorpa } from "@/components/bocna-korpa";
import { IzborOpcija } from "@/components/izbor-opcija";
import { Prijava } from "@/components/prijava";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"], // latin-ext je obavezan zbog č ć š ž đ
  weight: "variable", // jedan fajl, koristimo 400 do 800
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Kupy · naručiš danas, stiže sutra",
  description:
    "Online prodavnica sa robom u magacinu u Srbiji. Dostava za 1 do 2 dana, plaćanje pouzećem, povraćaj 14 dana.",
};

export const viewport: Viewport = {
  themeColor: "#2F5BFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sr-Latn" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <IzborOpcija />
        <BocnaKorpa />
        <Prijava />
      </body>
    </html>
  );
}
