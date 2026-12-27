import { notFound } from "next/navigation";
import { conditionPages, medicalConditionContent } from "@/lib/content";
import { contentDate } from "@/lib/content-dates";
import { ContentDates, PageIntro, SiteLayout } from "@/app/components/site-shell";

export function generateStaticParams() {
  return conditionPages.map((condition) => ({ slug: condition.slug }));
}

export default function ConditionDetailPage({ params }: { params: { slug: string } }) {
  const condition = conditionPages.find((item) => item.slug === params.slug);

  if (!condition) {
    notFound();
  }

  const content = medicalConditionContent[condition.slug as keyof typeof medicalConditionContent];

  if (content) {
    return (
      <SiteLayout>
        <PageIntro label="疾病衛教" title={content.publicTitle} body={content.subtitle} />

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="space-y-4">
            <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">證據等級</p>
              <p className="mt-3 text-sm leading-6 text-ink/70">{content.evidenceLevel}</p>
            </div>
            <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm">
              <ContentDates date={contentDate(condition.slug)} />
            </div>
            <div className="rounded-lg border border-clay/20 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">衛教提醒</p>
              <p className="mt-3 text-sm leading-6 text-ink/64">
                本頁提供一般醫學衛教，不能取代個別診斷。若症狀快速惡化、反覆發作或影響睡眠與生活，請就醫評估。
              </p>
            </div>
          </aside>

          <div>
            <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold">民眾先記住這 5 件事</h2>
              <div className="mt-5 grid gap-3">
                {content.keyPoints.map((point) => (
                  <p className="rounded-lg bg-mist px-4 py-3 text-sm font-medium leading-6 text-ink/74" key={point}>
                    {point}
                  </p>
                ))}
              </div>
            </div>

            <article className="mt-8 space-y-6">
              {content.articleSections.map((section) => (
                <section className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm" key={section.heading}>
                  <h2 className="text-2xl font-semibold">{section.heading}</h2>
                  <p className="mt-4 text-base leading-8 text-ink/72">{section.body}</p>
                </section>
              ))}
            </article>

            <section className="mt-8 rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold">常見問題</h2>
              <div className="mt-5 grid gap-4">
                {content.faqs.map((faq) => (
                  <div className="border-b border-ink/10 pb-4 last:border-b-0 last:pb-0" key={faq.question}>
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                    <p className="mt-2 text-sm leading-7 text-ink/68">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8 rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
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
        </section>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <PageIntro label="疾病衛教指南" title={condition.title} body={condition.summary} />
      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-16 md:grid-cols-3">
        {condition.sections.map((section) => (
          <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={section}>
            <h2 className="text-lg font-semibold">{section}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/66">
              此區塊已預留為醫師審核用內容。正式公開前應補上民眾容易理解的衛教文字、證據邊界與參考來源。
            </p>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
