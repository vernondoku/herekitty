import type { MetadataRoute } from "next";
import { site, nav, cities } from "@/data/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [{ url: `${site.url}/`, lastModified: now, priority: 1 }, ...nav.map((n) => ({ url: `${site.url}${n.href}`, lastModified: now, priority: 0.8 })), ...cities.map((c) => ({ url: `${site.url}/service-area/${c.slug}/`, lastModified: now, priority: 0.7 })), { url: `${site.url}/privacy/`, lastModified: now, priority: 0.2 }];
}
