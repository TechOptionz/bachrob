import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";
import { articleSlugs } from "@/lib/articles";
import { serviceSlugs } from "@/lib/services";

/**
 * Every indexable route, built from the same slug lists the pages render
 * from, so a new service or article is listed the moment it is added.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  ) => ({ url: `${SITE_URL}${path}`, lastModified, changeFrequency, priority });

  return [
    entry("/", 1, "monthly"),
    entry("/services", 0.9, "monthly"),
    ...serviceSlugs.map((slug) => entry(`/services/${slug}`, 0.8, "monthly")),
    entry("/about", 0.7, "yearly"),
    entry("/team", 0.7, "yearly"),
    entry("/contact", 0.7, "yearly"),
    entry("/resources", 0.6, "monthly"),
    ...articleSlugs.map((slug) => entry(`/resources/${slug}`, 0.5, "yearly")),
  ];
}
