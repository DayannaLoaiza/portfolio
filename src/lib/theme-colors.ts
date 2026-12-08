/*
 * Los datos guardan colores de marca de la paleta anterior (#00FFC8, #7B61FF…).
 * Esta capa los traduce a la paleta azul del diseño L sin tocar los datos, y
 * aclara los que no llegan a 3:1 sobre el fondo (cifras grandes).
 */

const HEX_MAP: Record<string, string> = {
  "#00ffc8": "var(--color-accent)",
  "#7b61ff": "var(--color-purple)",
  // #0078D4 da 2.8:1 sobre #123552; este azul da 5:1.
  "#0078d4": "#60a5fa",
};

/** Zonas de skills y certificaciones (`r,g,b`): tonos del diseño L con contraste sobre el azul. */
const RGB_MAP: Record<string, string> = {
  "0,255,200": "94,234,212",
  "0,120,212": "96,165,250",
  "98,203,49": "126,224,63",
  "51,153,51": "74,222,128",
  "29,99,237": "96,165,250",
  "162,89,255": "167,139,250",
};

/** Color CSS (`#rrggbb`) de los datos → color del tema. */
export function toThemeColor(color: string): string {
  return HEX_MAP[color.toLowerCase()] ?? color;
}

/** Tripleta `r,g,b` de los datos → tripleta del tema (para `rgba(var(--x), a)`). */
export function toThemeRgb(rgb: string): string {
  return RGB_MAP[rgb.replace(/\s/g, "")] ?? rgb;
}
