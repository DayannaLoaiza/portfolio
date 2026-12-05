import Link from "next/link";
import { Breadcrumb, type BreadcrumbItem } from "@/components/molecules/Breadcrumb/Breadcrumb";
import { LanguageSwitcher } from "@/components/molecules/LanguageSwitcher/LanguageSwitcher";
import type { LanguageLink } from "@/i18n/routing";
import "./CaseHeader.css";

interface CaseHeaderProps {
  breadcrumbLabel: string;
  breadcrumb: BreadcrumbItem[];
  languageLabel: string;
  languageLinks: LanguageLink[];
  back: { label: string; href: string };
}

/** Cabecera del caso: ruta de navegacion, idioma y vuelta a la lista. */
export function CaseHeader({ breadcrumbLabel, breadcrumb, languageLabel, languageLinks, back }: CaseHeaderProps) {
  return (
    <div className="case-header">
      <header className="case-header__bar">
        <Breadcrumb label={breadcrumbLabel} items={breadcrumb} />
        <LanguageSwitcher label={languageLabel} links={languageLinks} />
      </header>
      <Link href={back.href} className="case-header__back">
        {back.label}
      </Link>
    </div>
  );
}
