import type { Graph, Thing, WithContext } from "schema-dts";

interface JsonLdProps {
  data: WithContext<Thing> | Graph;
}

/**
 * Patron recomendado por Next.js: script nativo en el componente de pagina,
 * escapando `<` para que ningun texto pueda cerrar la etiqueta (XSS).
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
