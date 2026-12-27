import type { MetadataRoute } from "next";
import { conditionPages, featuredArticles } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.mjchannel.net";
  return [
    ...["", "/about", "/conditions", "/blog", "/media", "/first-visit", "/contact"],
    ...conditionPages.map((page) => `/conditions/${page.slug}`),
    ...featuredArticles.map((article) => `/blog/${article.slug}`)
  ].map((path) => ({ url: base + path }));
}
