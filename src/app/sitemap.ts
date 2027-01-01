import type { MetadataRoute } from "next";
import { articles } from "@/content/insights";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { siteUrl } from "@/content/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/about", "/services", "/work", "/process", "/insights", "/contact", "/privacy", "/terms"].map((p) => ({ url: `${siteUrl}${p}` })),
    ...services.map((s) => ({ url: `${siteUrl}/services/${s.slug}` })), ...projects.map((p) => ({ url: `${siteUrl}/work/${p.slug}` })),
    ...articles.map((a) => ({ url: `${siteUrl}/insights/${a.slug}`, lastModified: a.published })),
  ];
}
