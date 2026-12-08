import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/atoms/JsonLd/JsonLd";
import { ChatWidget } from "@/components/organisms/ChatWidget/ChatWidget";
import { CONTACT_EMAIL } from "@/data/social";
import { LOCALES, LOCALE_META, hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { isChatEnabled } from "@/lib/chat/config";
import { getSiteGraph } from "@/lib/structured-data";
import {
  FULL_NAME,
  HOME_TITLE,
  SITE_URL,
  baseOpenGraph,
  baseTwitter,
} from "@/lib/site";
import { fontVariables } from "@/styles/fonts";
import "@/styles/reset.css";
import "@/styles/tokens.css";
import "@/styles/global.css";
import "@/styles/utilities.css";
import "@/styles/animations.css";

/*
 * Root layout por idioma. El idioma por defecto se sirve sin prefijo gracias a
 * los rewrites de `next.config.ts` (`/` → `/es`); cualquier otro valor de
 * `lang` responde 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

/*
 * Defaults por idioma. `alternates` y `openGraph.url` NO van aqui: Next hereda
 * la metadata de forma superficial y cada subpagina declararia como canonical
 * la home. Cada pagina define los suyos.
 */
export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: HOME_TITLE,
      template: `%s | ${FULL_NAME}`,
    },
    description: t.meta.siteDescription,
    authors: [{ name: FULL_NAME, url: SITE_URL }],
    creator: FULL_NAME,
    openGraph: { ...baseOpenGraph(lang), type: "website" },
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
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    // `data-scroll-behavior`: Next 16 ya no anula el `scroll-behavior: smooth`
    // de reset.css al cambiar de ruta; con esto lo desactiva solo en esas
    // navegaciones y las anclas internas siguen siendo suaves.
    <html
      lang={LOCALE_META[lang].htmlLang}
      className={fontVariables}
      data-scroll-behavior="smooth"
    >
      <body>
        <JsonLd data={getSiteGraph(lang, t)} />
        <a href="#main-content" className="u-skip-link">
          {t.common.skipToContent}
        </a>
        {children}
        {/* Sin credenciales del proveedor (o con CHAT_ENABLED=false) el chat no se renderiza. */}
        {isChatEnabled() && (
          <ChatWidget
            locale={lang}
            t={t.chat}
            contactHref={`mailto:${CONTACT_EMAIL}`}
            siteUrl={SITE_URL}
          />
        )}
      </body>
    </html>
  );
}
