/**
 * Avisa a los buscadores que usan IndexNow (Bing y otros) que las URLs del
 * sitemap en produccion cambiaron. Ejecutar a mano despues de cada deploy con
 * cambios de contenido: `npm run indexnow`.
 *
 * La clave es publica por diseno: vive en `public/<clave>.txt` (32 hex) y el
 * protocolo comprueba que el archivo exista en el dominio.
 * https://www.indexnow.org/documentation
 */
import { readdirSync } from "node:fs";

const SITE_URL = process.env.SITE_URL ?? "https://lindaloaiza.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const keyFiles = readdirSync(new URL("../public/", import.meta.url)).filter((f) =>
  /^[a-f0-9]{32}\.txt$/.test(f),
);
if (keyFiles.length !== 1) {
  throw new Error(`Se esperaba un archivo de clave IndexNow en public/, hay ${keyFiles.length}.`);
}
const key = keyFiles[0].replace(/\.txt$/, "");

const sitemap = await fetch(`${SITE_URL}/sitemap.xml`).then((res) => {
  if (!res.ok) throw new Error(`sitemap.xml respondio ${res.status}`);
  return res.text();
});
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error("El sitemap no tiene URLs.");

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList,
  }),
});

// 200/202: recibido. 403: la clave no coincide con el archivo publicado.
console.log(`IndexNow: ${res.status} ${res.statusText} · ${urlList.length} URLs`);
if (!res.ok) process.exitCode = 1;
