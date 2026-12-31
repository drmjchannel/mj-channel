import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { featuredArticles } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = pageMeta({
  title: "衛教文章：皮膚用藥、兒童成長與過敏免疫",
  description: "類固醇藥膏分級、生物製劑、孩子身高預測、性早熟用藥、過敏迷思與中西醫結合照護，附參考來源與更新日期。",
  path: "/blog"
});

export default function BlogPage() {
  return (
    <SiteLayout>
      <PageIntro title="衛教文章" body="把常被問的問題講得更完整，並列出參考來源。" />

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((article) => (
            <Link href={`/blog/${article.slug}`} className="rounded-lg border border-ink/10 bg-white p-6 transition hover:border-rust" key={article.slug}>
              <div className="flex items-center justify-between gap-4 text-base font-bold text-rust">
                <span>{article.category}</span>
                <span className="font-normal text-ink/75">{article.readTime}</span>
              </div>
              <h2 className="mt-3 text-xl font-bold leading-8">{article.title}</h2>
              <p className="mt-3 text-base leading-7 text-ink/75">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
