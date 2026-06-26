import Link from "next/link";
import { featuredArticles, pillars } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export default function BlogPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="文章資料庫"
        title="以實證醫學為基礎的民眾衛教文章"
        body="文章會依主題、狀態與審核階段整理，讓醫療宣稱能在公開前被完整檢查。"
      />

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex flex-wrap gap-2">
          {pillars.map((pillar) => (
            <span className="rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-semibold text-ink/70" key={pillar.title}>
              {pillar.title}
            </span>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((article) => (
            <Link href={`/blog/${article.slug}`} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={article.slug}>
              <div className="flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-[0.14em] text-moss">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h2 className="mt-5 min-h-20 text-xl font-semibold leading-7">{article.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ink/66">{article.excerpt}</p>
              <span className="mt-5 inline-flex rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink/70">
                {article.status}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
