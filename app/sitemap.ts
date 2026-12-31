import type { MetadataRoute } from "next";
import { conditionPages, featuredArticles, getArticleDates, getConditionDates, type ContentDates } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

const last = (dates: ContentDates) => dates.updated ?? dates.created;

export default function sitemap(): MetadataRoute.Sitemap {
  const conditions = conditionPages.map((page) => ({ url: `${siteUrl}/conditions/${page.slug}`, lastModified: last(getConditionDates(page.slug)) }));
  const articles = featuredArticles.map((article) => ({ url: `${siteUrl}/blog/${article.slug}`, lastModified: last(getArticleDates(article.slug)) }));
  return [
    ...["/", "/about", "/symptoms", "/conditions", "/blog", "/media", "/first-visit", "/contact"].map((path) => ({ url: siteUrl + path })),
    ...conditions,
    ...articles
  ];
}
