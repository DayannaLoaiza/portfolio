import { Button } from "@/components/atoms/Button/Button";
import type { NotFoundMessage } from "@/types/common";
import "./NotFoundView.css";

interface NotFoundViewProps {
  messages: NotFoundMessage[];
}

/**
 * 404 en todos los idiomas a la vez: `not-found` no recibe params y una URL
 * desconocida no tiene idioma, asi que cada bloque declara el suyo con `lang`.
 */
export function NotFoundView({ messages }: NotFoundViewProps) {
  return (
    <main id="main-content" className="not-found">
      <h1 className="not-found__code">404</h1>
      {messages.map((m) => (
        <div key={m.lang} className="not-found__locale" lang={m.lang}>
          <p className="not-found__text">{m.title}</p>
          <Button href={m.homeHref}>{m.back}</Button>
        </div>
      ))}
    </main>
  );
}
