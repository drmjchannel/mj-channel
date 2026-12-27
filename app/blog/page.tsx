import Link from "next/link";
import type { Metadata } from "next";
import { featuredArticles } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = { title: "衛教文章", description: "皮膚、過敏與中西醫整合的衛教文章。" };

export default function BlogPage() {
  return (
    <SiteLayout>
      <PageIntro title="衛教文章" body="把常被問的問題講得更完整，並列出參考來源。" />

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((article) => (
            <Link href={`/blog/${article.slug}`} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={article.slug}>
              <div className="flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-[0.14em] text-moss">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="mt-5 min-h-20 text-xl font-semibold leading-7">{article.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink/66">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
