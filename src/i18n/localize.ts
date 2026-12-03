import type { Locale } from "./config";
import type { Text } from "@/types/i18n";

/** Resuelve un texto invariable o traducido al idioma pedido. */
export function localize(value: Text, locale: Locale): string {
  return typeof value === "string" ? value : value[locale];
}

/** Sustituye `{clave}` por su valor: "Cerrar detalle de {title}". */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
