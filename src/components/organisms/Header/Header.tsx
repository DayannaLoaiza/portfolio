import { NavLinks } from "@/components/molecules/NavLinks/NavLinks";
import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher/LanguageSwitcher";
import type { LanguageLink } from "@/i18n/routing";
import type { NavLink } from "@/types/common";
import "./Header.css";

interface HeaderProps {
  navLabel: string;
  navLinks: NavLink[];
  languageLabel: string;
  languageLinks: LanguageLink[];
}

export function Header({ navLabel, navLinks, languageLabel, languageLinks }: HeaderProps) {
  return (
    <header className="header u-container">
      <NavLinks label={navLabel} links={navLinks} />
      <LanguageSwitcher label={languageLabel} links={languageLinks} />
    </header>
  );
}
