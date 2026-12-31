import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { conditionPages, featuredArticles, getArticleDates } from "@/lib/content";
import { longArticles, type ArticleSection } from "@/lib/content-long-articles";
import { ContentDatesLine } from "@/app/components/content-dates";
import { Breadcrumbs, JsonLd } from "@/app/components/seo";
import { articleLd, breadcrumbLd, pageMeta } from "@/lib/seo";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return featuredArticles.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const article = longArticles[params.slug];
  return article
    ? pageMeta({ title: article.title, description: article.excerpt, path: `/blog/${params.slug}`, dates: getArticleDates(params.slug) })
    : {};
}

export default function ArticlePage({ params }: Params) {
  const article = longArticles[params.slug];
  const card = featuredArticles.find((item) => item.slug === params.slug);

  if (!article || !card) {
    notFound();
  }

  const related = conditionPages.filter((item) => article.related.includes(item.slug));

  const path = `/blog/${params.slug}`;
  const crumbs = [
    { name: "首頁", path: "/" },
    { name: "衛教文章", path: "/blog" },
    { name: article.title, path }
  ];

  return (
    <SiteLayout>
      <JsonLd graph={[articleLd({ headline: article.title, description: article.excerpt, path, dates: getArticleDates(params.slug) }), breadcrumbLd(crumbs)]} />
      <Breadcrumbs crumbs={crumbs} />
      <PageIntro label={article.category} title={article.title} body={article.excerpt} />
      <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <div>
            <ContentDatesLine dates={getArticleDates(params.slug)} />
            <p className="text-base leading-7 text-ink/75">閱讀時間約 {card.readTime}</p>
          </div>
          <a href="#references" className="flex min-h-11 items-center font-bold text-rust underline underline-offset-4">看參考來源</a>
        </div>

        <section className="rounded-lg bg-mist p-6">
          <h2 className="font-serif text-2xl font-bold">先記住這 {article.keyTakeaways.length} 件事</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-8">
            {article.keyTakeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <nav className="mt-10" aria-labelledby="contents">
          <h2 id="contents" className="text-lg font-bold">這篇文章會談</h2>
          <ol className="mt-2 grid list-decimal gap-x-10 pl-6 sm:grid-cols-2">
            {article.sections.map((section, index) => (
              <li key={section.heading}>
                <a href={`#s${index + 1}`} className="flex min-h-11 items-center text-lg leading-7 underline decoration-ink/30 underline-offset-4 hover:text-rust">{section.heading}</a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mt-12 space-y-12">
          {article.sections.map((section, index) => (
            <Section key={section.heading} id={`s${index + 1}`} section={section} />
          ))}
        </article>

        <section className="mt-14 rounded-lg border border-ink/15 bg-white p-6">
          <p className="text-lg leading-8">
            本文是一般衛教，不能取代個別診斷，也不是推薦使用特定藥品或產品。文中藥品只列成分名，是否適合您、怎麼使用，請由診治的醫師決定。
          </p>
        </section>

        {related.length > 0 ? (
          <nav className="mt-12" aria-labelledby="related-topics">
            <h2 id="related-topics" className="font-serif text-2xl font-bold">相關疾病</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/conditions/${item.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-white px-5 font-medium hover:border-rust">{item.title}</Link>
                </li>
              ))}
            </ul>
            <Link href="/blog" className="mt-3 inline-flex min-h-11 items-center font-bold text-rust underline underline-offset-4">看全部文章</Link>
          </nav>
        ) : null}

        <section id="references" className="scroll-mt-28 mt-12 text-base leading-7 text-ink/80">
          <h2 className="text-lg font-bold text-ink">參考來源</h2>
          <p className="mt-2">中醫內容依據辨證論治、臨床經驗與現代研究整理。每個人的反應不同，請由醫師評估。</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {article.references.map((reference) => (
              <li key={reference.label}>
                {reference.url ? (
                  <a className="underline underline-offset-4 hover:text-rust" href={reference.url} target="_blank" rel="noreferrer">{reference.label}</a>
                ) : (
                  reference.label
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </SiteLayout>
  );
}

function Paragraphs({ text }: { text?: string }) {
  if (!text) {
    return null;
  }

  return (
    <>
      {text.split("\n\n").map((paragraph) => (
        <p className="mt-4 text-lg leading-9 text-ink/90" key={paragraph}>{paragraph}</p>
      ))}
    </>
  );
}

function Section({ id, section }: { id: string; section: ArticleSection }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="font-serif text-2xl font-bold md:text-3xl">{section.heading}</h2>
      <Paragraphs text={section.body} />
      {section.video ? (
        <figure className="mt-5">
          <iframe
            className="aspect-video w-full rounded-lg"
            src={`https://www.youtube-nocookie.com/embed/${section.video.id}`}
            title={section.video.title}
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
          <figcaption className="mt-2 text-base leading-7 text-ink/75">
            {section.video.caption}
            <a className="ml-1 font-bold text-rust underline underline-offset-4" href={`https://www.youtube.com/watch?v=${section.video.id}`} target="_blank" rel="noreferrer">在 YouTube 觀看</a>
          </figcaption>
        </figure>
      ) : null}
      {section.table && section.table.head.length > 2 ? <StackedTable table={section.table} /> : null}
      {section.table ? (
        <div className={`mt-5 overflow-hidden rounded-lg border border-ink/15 bg-white ${section.table.head.length > 2 ? "hidden sm:block" : ""}`}>
          <table className="w-full border-collapse text-left text-base leading-7">
            <thead className="bg-mist">
              <tr>
                {section.table.head.map((cell, index) => (
                  <th scope="col" className="px-4 py-3 font-bold" key={index}>{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr className="border-t border-ink/10 align-top" key={row[0]}>
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th scope="row" className={`px-4 py-3 font-bold ${cell.length <= 8 ? "whitespace-nowrap" : ""}`} key={index}>{cell}</th>
                    ) : (
                      <td className="px-4 py-3" key={index}>{cell}</td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {section.list ? (
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-ink/90">
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      <Paragraphs text={section.after} />
    </section>
  );
}

/** 手機上把三欄以上的表格改成一筆一筆直排，不用左右滑 */
function StackedTable({ table }: { table: NonNullable<ArticleSection["table"]> }) {
  return (
    <div className="mt-5 divide-y divide-ink/10 rounded-lg border border-ink/15 bg-white sm:hidden">
      {table.rows.map((row) => (
        <div className="px-4 py-4" key={row[0]}>
          <p className="text-lg font-bold leading-8">{row[0]}</p>
          <dl className="mt-1 space-y-2">
            {row.slice(1).map((cell, index) => (
              <div key={index}>
                <dt className="text-base leading-7 text-ink/70">{table.head[index + 1]}</dt>
                <dd className="text-lg leading-8">{cell}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
