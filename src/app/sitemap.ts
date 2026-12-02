import { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { getProjectPath } from "@/lib/projects";
import { SITE_UPDATED_AT, absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl(),
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...projects.map((project) => ({
      url: absoluteUrl(getProjectPath(project.slug)),
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
