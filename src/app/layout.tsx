import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SITE_CONFIG } from "@/lib/site-data";
import "./globals.css";

const archivo = localFont({
  src: [
    { path: "../fonts/archivo-latin.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/archivo-latin-ext.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--font-archivo",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "../fonts/inter-latin.woff2", weight: "400 700", style: "normal" },
    { path: "../fonts/inter-latin-ext.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title:
    "Kitnet Adamantina — Hospedagem no Airbnb e Aluguel Mensal perto da FAI",
  description:
    "Apartamentos privativos de ~25 m² a 250 m do Campus II da FAI em Adamantina/SP, com cozinha completa, check-in autônomo e nota 4,98 no Airbnb. Também oferecemos kitnets para aluguel mensal com ou sem fiador.",
  keywords: [
    "hospedagem adamantina sp",
    "airbnb adamantina",
    "apartamento por temporada adamantina",
    "kitnet adamantina",
    "aluguel kitnet adamantina",
    "kitnet perto da FAI adamantina",
    "aluguel mensal adamantina",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title:
      "Kitnet Adamantina — Hospedagem no Airbnb e Aluguel Mensal perto da FAI",
    description:
      "Apartamentos privativos de ~25 m² a 250 m da FAI em Adamantina/SP com cozinha completa, check-in autônomo e Superhost ★ 4,98 no Airbnb. Kitnets mensais a partir de R$ 1.200/mês.",
    images: [
      {
        url: "/images/hero.webp",
        width: 1600,
        height: 1200,
        alt: "Kitnet Adamantina — Hospedagem no Airbnb e Aluguel Mensal em Adamantina/SP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Kitnet Adamantina — Hospedagem no Airbnb e Aluguel Mensal perto da FAI",
    description:
      "Apartamentos privativos de ~25 m² a 250 m do Campus II da FAI em Adamantina/SP. Reserve pelo Airbnb (Superhost ★ 4,98) ou conheça o aluguel mensal.",
    images: ["/images/hero.webp"],
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
