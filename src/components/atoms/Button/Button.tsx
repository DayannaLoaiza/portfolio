import "./Button.css";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  href?: string;
  download?: boolean;
  /** Idioma del recurso enlazado cuando difiere del de la pagina. */
  hrefLang?: string;
  onClick?: () => void;
}

export function Button({
  children,
  variant = "primary",
  href,
  download,
  hrefLang,
  onClick,
}: ButtonProps) {
  const className = `button button--${variant}`;

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("//");
    const isAnchor = href.startsWith("#");

    return (
      <a
        className={className}
        href={href}
        download={download || undefined}
        hrefLang={hrefLang}
        target={isExternal && !download ? "_blank" : undefined}
        rel={isExternal && !download ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick} type="button">
      {children}
    </button>
  );
}
