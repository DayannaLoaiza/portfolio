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
 */
export function LanguageSwitcher({ label, links }: LanguageSwitcherProps) {
  return (
    <nav className="language-switcher" aria-label={label}>
      {links.map((link, i) => (
        <span key={link.locale} className="language-switcher__item">
          {i > 0 && (
            <span className="language-switcher__sep" aria-hidden="true">
              /
            </span>
          )}
          {link.current ? (
            <span
              className="language-switcher__link language-switcher__link--active"
              aria-current="true"
              lang={link.hrefLang}
            >
              {link.code}
            </span>
          ) : (
            <a
              className="language-switcher__link"
              href={link.href}
              hrefLang={link.hrefLang}
              lang={link.hrefLang}
              aria-label={link.name}
            >
              {link.code}
            </a>
          )}
        </span>
      ))}
    </nav>
  );
}
