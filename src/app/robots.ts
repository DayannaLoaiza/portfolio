import type { MetadataRoute } from "next";
import { AI_CRAWLERS } from "@/lib/crawlers";
import { absoluteUrl } from "@/lib/site";

/*
 * El grupo `*` permite todo menos la API del chat; el grupo de IA deja la
 * decision declarada y auditable. Ojo: en robots.txt un bot que tiene grupo
 * propio IGNORA el grupo `*`, por eso el `disallow` se repite en los dos.
 */
const DISALLOW = ["/api/"];
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS.map((crawler) => crawler.token), allow: "/", disallow: DISALLOW },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
