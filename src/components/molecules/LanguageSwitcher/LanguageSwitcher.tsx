import type { LanguageLink } from "@/i18n/routing";
import "./LanguageSwitcher.css";

interface LanguageSwitcherProps {
  label: string;
  links: LanguageLink[];
}

/**
 * Enlaces a la misma pagina en los otros idiomas. `<a>` y no `<Link>`: el
 * cambio de idioma recarga el documento para que `<html lang>` se actualice.
 * Server Component: no envia JS al cliente.
 *
 * El nombre completo va oculto despues del codigo visible (no en `aria-label`):
 * asi el nombre accesible ("EN English") contiene el texto que se ve, como pide
 * WCAG 2.5.3, y el control por voz responde a "EN".
 */
export function LanguageSwitcher({ label, links }: LanguageSwitcherProps) {
  return (
    <nav className="language-switcher" aria-label={label}>
      {links.map((link) => (
        <span key={link.locale} className="language-switcher__item">
          {link.current ? (
            <span
              className="language-switcher__link language-switcher__link--active"
              aria-current="true"
              lang={link.hrefLang}
            >
              {link.code}
              <span className="u-sr-only"> {link.name}</span>
            </span>
          ) : (
            <a
              className="language-switcher__link"
              href={link.href}
              hrefLang={link.hrefLang}
              lang={link.hrefLang}
            >
              {link.code}
              <span className="u-sr-only"> {link.name}</span>
            </a>
          )}
        </span>
      ))}
    </nav>
  );
}
