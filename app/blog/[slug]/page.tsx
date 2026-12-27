import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleContent, featuredArticles, getArticleDates } from "@/lib/content";
import { ContentDatesLine } from "@/app/components/content-dates";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export function generateStaticParams() {
  return featuredArticles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = featuredArticles.find((item) => item.slug === params.slug);
  return article ? { title: article.title, description: article.excerpt } : {};
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = featuredArticles.find((item) => item.slug === params.slug);

  if (!article) {
    notFound();
  }

  return (
    <SiteLayout>
      <PageIntro label={article.category} title={article.title} body={article.excerpt} />
      <article className="mx-auto max-w-3xl px-5 py-16">
        <div className="mb-8">
          <ContentDatesLine dates={getArticleDates(article.slug)} />
          <p className="text-base leading-7 text-ink/75">閱讀時間：{article.readTime}</p>
        </div>
        <ArticleBody slug={article.slug} />
      </article>
    </SiteLayout>
  );
}

function ArticleBody({ slug }: { slug: string }) {
  const content = articleContent[slug as keyof typeof articleContent];

  if (!content) {
    return null;
  }

  return (
    <div className="space-y-8">
      <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">先記住這幾件事</h2>
        <div className="mt-5 grid gap-3">
          {content.keyTakeaways.map((item) => (
            <p className="rounded-lg bg-mist px-4 py-3 text-sm font-medium leading-6 text-ink/74" key={item}>
              {item}
            </p>
          ))}
        </div>
      </section>

      <div className="space-y-6">
        {content.sections.map((section) => (
          <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm" key={section.heading}>
            <h2 className="text-2xl font-semibold">{section.heading}</h2>
            <p className="mt-4 text-base leading-8 text-ink/72">{section.body}</p>
          </section>
        ))}
      </div>

      <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold">參考來源</h2>
        <ol className="mt-5 space-y-3">
          {content.references.map((reference) => (
            <li className="text-sm leading-6 text-ink/70" key={reference.url}>
              <a className="font-semibold text-ink underline decoration-clay/40 underline-offset-4" href={reference.url}>
                {reference.label}
              </a>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
