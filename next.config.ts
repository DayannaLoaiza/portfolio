import type { NextConfig } from "next";
// Ruta relativa: el alias `@/` no se resuelve al cargar la configuracion.
import { getI18nRedirects, getI18nRewrites, getMarkdownHeaders } from "./src/i18n/routing";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  compress: true,
  poweredByHeader: false,
  // El contexto del chat comprueba en tiempo de ejecucion que exista el CV de
  // cada idioma (`src/lib/cv.ts`); la funcion de `/api/chat` necesita los PDF.
  outputFileTracingIncludes: {
    "/api/chat": ["./public/files/**/*"],
  },
  experimental: {
    // Con el root layout bajo `app/[lang]`, las URLs sin ruta necesitan
    // `app/global-not-found.tsx` para mostrar el 404 propio.
    globalNotFound: true,
  },
  // Redirects: indices de proyectos sin pagina propia (→ seccion de la home)
  // y la version con prefijo del idioma por defecto (`/es/...` → `/...`).
  async redirects() {
    return getI18nRedirects();
  },
  // `Vary: Accept` en las paginas que tambien se sirven en Markdown.
  async headers() {
    return getMarkdownHeaders();
  },
  // El idioma por defecto se sirve sin prefijo (`/` → `/es` internamente) y
  // cada pagina tiene su version Markdown (`.md` o `Accept: text/markdown`).
  async rewrites() {
    return { beforeFiles: getI18nRewrites(), afterFiles: [], fallback: [] };
  },
};

export default nextConfig;
