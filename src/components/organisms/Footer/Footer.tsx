import "./Footer.css";

interface FooterProps {
  builtBy: string;
}

export function Footer({ builtBy }: FooterProps) {
  // Se evalua en el build (SSG): el año queda al dia en cada despliegue.
  const year = new Date().getFullYear();

  return (
    <footer className="footer u-container">
      <div className="footer__bar">
        <div className="footer__left">
          {builtBy} <span className="footer__arrow">▸</span> Linda Loaiza · {year}
        </div>
        <div className="footer__right">
          <span>Next.js</span>
          <span>TypeScript</span>
          <span>CSS BEM</span>
        </div>
      </div>
    </footer>
  );
}
