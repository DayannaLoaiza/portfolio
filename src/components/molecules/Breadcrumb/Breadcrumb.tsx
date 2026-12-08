import Link from "next/link";
import "./Breadcrumb.css";

export interface BreadcrumbItem {
  label: string;
  /** Sin `href` el elemento es la pagina actual. */
  href?: string;
}

interface BreadcrumbProps {
  label: string;
  items: BreadcrumbItem[];
}

export function Breadcrumb({ label, items }: BreadcrumbProps) {
  return (
    <nav className="breadcrumb" aria-label={label}>
      <ol className="breadcrumb__list">
        {items.map((item) => (
          <li key={item.label} className="breadcrumb__item">
            {item.href ? (
              <Link href={item.href} className="breadcrumb__link">
                {item.label}
              </Link>
            ) : (
              <span className="breadcrumb__current" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
