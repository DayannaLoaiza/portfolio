import type { MetadataRoute } from "next";
import { AI_CRAWLERS } from "@/lib/crawlers";
import { absoluteUrl } from "@/lib/site";

/*
 * El grupo `*` ya permite todo; el grupo de IA deja la decision declarada y
 * auditable. Ojo: en robots.txt un bot que tiene grupo propio IGNORA el grupo
 * `*`. Si algun dia se agrega un `disallow` a `*`, hay que repetirlo aqui.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS.map((crawler) => crawler.token), allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
