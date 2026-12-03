import "./Footer.css";

interface FooterProps {
  builtBy: string;
}

export function Footer({ builtBy }: FooterProps) {
  // Se evalua en el build (SSG): el año queda al dia en cada despliegue.
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__bar">
        <div className="footer__left">
          {builtBy} <span className="footer__arrow">▸</span> Linda Loaiza · {year}
        </div>
        <div className="footer__right">
          <span className="footer__tech">Next.js</span>
          <span className="footer__tech">TypeScript</span>
          <span className="footer__tech">CSS BEM</span>
        </div>
      </div>
    </footer>
  );
}
