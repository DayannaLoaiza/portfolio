import { Button } from "@/components/atoms/Button/Button";
import "./not-found.css";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <h1 className="not-found__code">404</h1>
      <p className="not-found__text">Página no encontrada</p>
      <Button href="/">← Volver al inicio</Button>
    </main>
  );
}
