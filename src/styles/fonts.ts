import { IBM_Plex_Mono, Inter_Tight } from "next/font/google";

/*
 * Archivo unico de fuentes (patron documentado de next/font): lo usan el root
 * layout de cada idioma y global-not-found, que renderiza su propio <html>.
 * Inter Tight es variable (sin `weight`); IBM Plex Mono necesita sus pesos.
 */
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const fontVariables = `${plexMono.variable} ${interTight.variable}`;
