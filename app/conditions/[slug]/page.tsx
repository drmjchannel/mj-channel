import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { conditionGroups, conditionPages, getConditionDates, getRelatedArticles, medicalConditionContent } from "@/lib/content";
import type { Reference, Topic } from "@/lib/content-core-topics";
import { talksFor } from "@/lib/talks";
import { ContentDatesLine } from "@/app/components/content-dates";
import { TalkCard } from "@/app/components/talk-card";
import { Breadcrumbs, JsonLd } from "@/app/components/seo";
import { articleLd, breadcrumbLd, conditionTitle, pageMeta } from "@/lib/seo";
import { conditionSymptoms } from "@/lib/symptoms";
import { videoFor, videoLd } from "@/lib/videos";
import { VideoEmbed } from "@/app/components/video-embed";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

// 這幾頁談的是照顧方式或狀態，不標示成疾病。
const conditionsWithoutDisease = new Set(["bone-age", "puberty-growth-care", "pediatric-tuina", "poor-appetite", "recurrent-colds", "menopause", "first-period"]);

// 每小時重新產生一次，排程的短片公開後會自動出現。
export const revalidate = 3600;

type Params = { params: { slug: string } };

function find(slug: string) {
  const page = conditionPages.find((item) => item.slug === slug);
  const content = medicalConditionContent[slug as keyof typeof medicalConditionContent];
  return page && content ? { page, content } : null;
}

export function generateStaticParams() {
  return conditionPages.map((condition) => ({ slug: condition.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const found = find(params.slug);
  return found
    ? pageMeta({
        title: conditionTitle(found.page.slug, found.page.title),
        description: `${conditionSymptoms[found.page.slug].symptoms.slice(0, 4).join("、")}？${found.content.subtitle}`,
        path: `/conditions/${found.page.slug}`,
        dates: getConditionDates(found.page.slug)
      })
    : {};
}

export default function ConditionDetailPage({ params }: Params) {
  const found = find(params.slug);

  if (!found) {
    notFound();
  }

  const { page, content } = found;
  const section = conditionGroups.flatMap((group) => group.sections).find((item) => item.slugs.includes(page.slug));
  const group = conditionGroups.find((item) => item.slugs.includes(page.slug));
  const nearby = section && section.slugs.length > 1 ? section.slugs : group?.slugs ?? [];
  const related = conditionPages.filter((item) => item.slug !== page.slug && nearby.includes(item.slug)).slice(0, 6);

  const articles = getRelatedArticles(page.slug);

  const signs = conditionSymptoms[page.slug];
  const video = videoFor(page.slug);
  const talks = talksFor(page.slug);

  const path = `/conditions/${page.slug}`;
  const crumbs = [
    { name: "首頁", path: "/" },
    { name: "疾病衛教", path: "/conditions" },
    { name: page.title, path }
  ];

  return (
    <SiteLayout>
      <JsonLd
        graph={[
          articleLd({ headline: content.publicTitle, description: content.subtitle, path, dates: getConditionDates(page.slug), about: conditionsWithoutDisease.has(page.slug) ? undefined : page.title, aliases: signs.aliases, symptoms: signs.symptoms }),
          breadcrumbLd(crumbs),
          ...(video ? [videoLd(video)] : [])
        ]}
      />
      <Breadcrumbs crumbs={crumbs} />
      <PageIntro label={page.title} title={content.publicTitle} body={content.subtitle} />
      <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <ContentDatesLine dates={getConditionDates(page.slug)} />
          <a href="#references" className="flex min-h-11 items-center font-bold text-rust underline underline-offset-4">看參考來源</a>
        </div>
        <section className="rounded-lg bg-mist p-6">
          <h2 className="font-serif text-2xl font-bold">先記住這 {content.keyPoints.length} 件事</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5 text-lg leading-8">
            {content.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold">{signs.label ?? "常見的表現"}</h2>
          <ul className="mt-4 grid list-disc gap-x-8 gap-y-2 pl-5 text-lg leading-8 sm:grid-cols-2">
            {signs.symptoms.map((symptom) => (
              <li key={symptom}>{symptom}</li>
            ))}
          </ul>
          {signs.aliases ? <p className="mt-4 text-base leading-7 text-ink/80">相關說法：{signs.aliases.join("、")}</p> : null}
          <Link href="/symptoms" className="mt-1 inline-flex min-h-11 items-center font-bold text-rust underline underline-offset-4">不確定是不是？從症狀找</Link>
        </section>

        {video ? (
          <section className="mt-12 grid items-center gap-6 rounded-lg bg-mist p-6 sm:grid-cols-[220px_1fr]">
            <div className="mx-auto w-full max-w-[220px]"><VideoEmbed video={video} /></div>
            <div>
              <h2 className="font-serif text-2xl font-bold leading-snug">短片：{video.title}</h2>
              <p className="mt-3 text-lg leading-8">{video.summary}</p>
              <p className="mt-2 text-base text-ink/75">旁白為 AI 語音。</p>
            </div>
          </section>
        ) : null}

        <article className="mt-12 space-y-10">
          {(content.articleSections as Topic["articleSections"]).map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-bold md:text-3xl">{section.heading}</h2>
              <p className="mt-3 text-lg leading-9 text-ink/90">{section.body}</p>
              {section.items ? (
                <ul className="mt-4 list-disc space-y-3 rounded-lg bg-mist py-5 pl-10 pr-6 text-lg leading-8">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>

        <section className="mt-14">
          <h2 className="font-serif text-2xl font-bold md:text-3xl">常見問題</h2>
          <dl className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
            {content.faqs.map((faq) => (
              <div className="py-5" key={faq.question}>
                <dt className="text-lg font-bold">{faq.question}</dt>
                <dd className="mt-2 text-lg leading-8 text-ink/85">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-12 rounded-lg border border-ink/15 bg-white p-6">
          <p className="text-lg leading-8">本頁是一般衛教，不能取代個別診斷。症狀惡化、反覆發作或影響睡眠與生活時，請就醫評估。</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link href="/first-visit" className="inline-flex min-h-11 items-center rounded-full border border-ink/25 px-5 font-bold">看診前準備</Link>
          </div>
        </section>

        {talks.length > 0 ? (
          <section className="mt-12" aria-labelledby="talks">
            <h2 id="talks" className="font-serif text-2xl font-bold">施醫師的相關講座</h2>
            <div className="mt-4 space-y-4">
              {talks.map((talk) => (
                <TalkCard talk={talk} key={talk.url} />
              ))}
            </div>
          </section>
        ) : null}

        {articles.length > 0 ? (
          <nav className="mt-12" aria-labelledby="more-reading">
            <h2 id="more-reading" className="font-serif text-2xl font-bold">想看更詳細的說明</h2>
            <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link href={`/blog/${article.slug}`} className="block py-4 text-lg font-bold leading-8 text-rust underline underline-offset-4">{article.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        {group && related.length > 0 ? (
          <nav className="mt-12" aria-labelledby="related-topics">
            <h2 id="related-topics" className="font-serif text-2xl font-bold">相關主題</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link href={`/conditions/${item.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-white px-5 font-medium hover:border-rust">{item.title}</Link>
                </li>
              ))}
            </ul>
            <Link href={`/conditions#${group.id}`} className="mt-3 inline-flex min-h-11 items-center font-bold text-rust underline underline-offset-4">看全部{group.title}主題</Link>
          </nav>
        ) : null}

        <section id="references" className="scroll-mt-28 mt-12 text-base leading-7 text-ink/80">
          <h2 className="text-lg font-bold text-ink">參考來源</h2>
          <p className="mt-2">參考依據：{content.evidenceLevel}</p>
          <p className="mt-2">中醫內容依據辨證論治、臨床經驗與現代研究整理。各主題的研究多寡不同，每個人的反應也不同，請由醫師評估。</p>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {(content.references as Reference[]).map((reference) => (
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
