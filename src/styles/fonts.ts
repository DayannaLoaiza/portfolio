import { Inter, JetBrains_Mono } from "next/font/google";

/*
 * Archivo unico de fuentes (patron documentado de next/font): lo usan el root
 * layout de cada idioma y global-not-found, que renderiza su propio <html>.
 */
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

export const fontVariables = `${jetbrainsMono.variable} ${inter.variable}`;
