import { NotFoundView } from "@/components/organisms/NotFoundView/NotFoundView";
import { getNotFoundMessages } from "@/lib/content";

/** `notFound()` y slugs desconocidos dentro de un idioma (p. ej. /proyectos/no-existe). */
export default function NotFound() {
  return <NotFoundView messages={getNotFoundMessages()} />;
}
