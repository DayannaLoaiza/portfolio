import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import { JsonLd } from "@/components/atoms/JsonLd/JsonLd";
import { getSiteGraph } from "@/lib/structured-data";
import {
  FULL_NAME,
  SITE_LANG,
  SITE_URL,
  baseOpenGraph,
  baseTwitter,
} from "@/lib/site";
import "@/styles/reset.css";
import "@/styles/tokens.css";
import "@/styles/global.css";
import "@/styles/utilities.css";
import "@/styles/animations.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

/*
 * Defaults globales. `alternates.canonical` y `openGraph.url` NO van aqui:
 * Next hereda la metadata de forma superficial y cada subpagina declararia
 * como canonical la home. Cada pagina define los suyos.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // 59 caracteres: por encima de ~60 Google recorta el titulo en resultados.
  title: {
    default: `${FULL_NAME} | Software Engineer · Full Stack · BIM`,
    template: `%s | ${FULL_NAME}`,
  },
  description:
    "Software Engineer y Full Stack Developer. Construyo plataformas web para construcción (BIM · Autodesk APS), logística de última milla y banca. Remoto.",
  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  openGraph: { ...baseOpenGraph, type: "website" },
  twitter: baseTwitter,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // `data-scroll-behavior`: Next 16 ya no anula el `scroll-behavior: smooth`
    // de reset.css al cambiar de ruta; con esto lo desactiva solo en esas
    // navegaciones y las anclas internas siguen siendo suaves.
    <html
      lang={SITE_LANG}
      className={`${jetbrainsMono.variable} ${inter.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <JsonLd data={getSiteGraph()} />
        <a href="#main-content" className="u-skip-link">
          Ir al contenido principal
        </a>
        {children}
      </body>
    </html>
  );
}
