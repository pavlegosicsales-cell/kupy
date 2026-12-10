import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { BocnaKorpa } from "@/components/bocna-korpa";
import { IzborOpcija } from "@/components/izbor-opcija";
import { Prijava } from "@/components/prijava";

/* Naslovi: Manrope (OneThing H1–H5). Tekst: Switzer sa Fontshare-a (link u <head>, ITF Free Font License). */
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"], // latin-ext zbog č ć š ž đ
  weight: "variable",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kupy · naručiš danas, stiže sutra",
  description:
    "Online prodavnica sa robom u magacinu u Srbiji. Dostava za 1 do 2 dana, plaćanje pouzećem, povraćaj 14 dana.",
};

export const viewport: Viewport = {
  themeColor: "#015AFD",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sr-Latn" className={`${manrope.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap" />
        <noscript>
          <style>{"[data-pojava]{opacity:1!important;translate:0 0!important}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        {children}
        <IzborOpcija />
        <BocnaKorpa />
        <Prijava />
      </body>
    </html>
  );
}
