import type { Metadata } from "next";
import { NotFoundView } from "@/components/organisms/NotFoundView/NotFoundView";
import { DEFAULT_LOCALE, LOCALE_META } from "@/i18n/config";
import { getNotFoundMessages } from "@/lib/content";
import { fontVariables } from "@/styles/fonts";
import "@/styles/reset.css";
import "@/styles/tokens.css";
import "@/styles/global.css";
import "@/styles/utilities.css";
import "@/styles/animations.css";

/*
 * URLs que no coinciden con ninguna ruta. Con el root layout bajo `[lang]` no
 * hay layout raiz que envuelva un `app/not-found`, asi que esta pagina trae su
 * propio documento. Requiere `experimental.globalNotFound` (Next 16).
 */
// Next ya agrega `noindex` a las respuestas 404.
export const metadata: Metadata = {
  title: "404 — Página no encontrada · Page not found",
};

export default function GlobalNotFound() {
  return (
    <html lang={LOCALE_META[DEFAULT_LOCALE].htmlLang} className={fontVariables}>
      <body>
        <NotFoundView messages={getNotFoundMessages()} />
      </body>
    </html>
  );
}
