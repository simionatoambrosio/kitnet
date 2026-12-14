import type { Metadata } from "next";
import localFont from "next/font/local";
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
    "Kitnet Adamantina — Aluguel Mensal perto da FAI e Apartamentos no Airbnb",
  description:
    "Aluguel de kitnets de 26m² em Adamantina a 250m do Campus II da FAI (com ou sem fiador) e apartamentos mobiliados por temporada no Airbnb. Portão eletrônico, Wi-Fi e câmeras de segurança.",
  keywords: [
    "kitnet adamantina",
    "aluguel kitnet adamantina",
    "kitnet perto da FAI adamantina",
    "aluguel mensal adamantina",
    "airbnb adamantina",
    "apartamento por temporada adamantina",
    "hospedagem adamantina sp",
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
      "Kitnet Adamantina — Aluguel Mensal perto da FAI e Diárias no Airbnb",
    description:
      "Kitnets planejadas de 26m² a 250m do Campus II da FAI para locação mensal (com ou sem fiador) e 4 apartamentos completos no Airbnb (Superhost ★ 4,98).",
    images: [
      {
        url: "/images/hero.webp",
        width: 1600,
        height: 1200,
        alt: "Kitnet Adamantina — Aluguel Mensal e Temporada em Adamantina/SP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kitnet Adamantina — Aluguel Mensal e Apartamentos no Airbnb",
    description:
      "Espaço planejado de 26m² a 250m do Campus II da FAI em Adamantina/SP. Aluguel mensal com ou sem fiador e diárias no Airbnb.",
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
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
