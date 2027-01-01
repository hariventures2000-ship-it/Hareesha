import type { Metadata } from "next";
import { company, siteUrl } from "@/content/site";

export function pageMeta({ title, description, path, type = "website", publishedTime }: {
  title: string; description: string; path: string; type?: "website" | "article"; publishedTime?: string;
}): Metadata {
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path, siteName: company.name, locale: "en_IN", type,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${company.name}: ${company.tagline}` }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: `${siteUrl}${i.path}` })),
});
