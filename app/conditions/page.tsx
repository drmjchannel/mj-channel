import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { conditionPages, medicalConditionContent } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export default function ConditionsPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="疾病衛教資料庫"
        title="先看懂皮膚與過敏問題，照護才有方向"
        body="從濕疹、青春痘、蕁麻疹到鼻過敏與氣喘，整理常見症狀、可能原因、就醫時機與日常照護重點，讓你面對反覆發作時不只靠猜。"
      />

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex min-h-12 w-full items-center gap-3 rounded-full border border-ink/10 bg-white px-4 md:max-w-md">
          <Search size={18} className="text-moss" />
          <span className="text-sm text-ink/55">搜尋症狀、診斷、治療方式</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {conditionPages.map((condition) => (
            <Link
              href={`/conditions/${condition.slug}`}
              className="group rounded-lg border border-ink/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-clay/40"
              key={condition.slug}
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-xl font-semibold">{condition.title}</h2>
                <ChevronRight className="text-moss transition group-hover:text-clay" size={18} />
              </div>
              <p className="mt-3 min-h-16 text-sm leading-6 text-ink/66">{condition.summary}</p>
              {condition.slug in medicalConditionContent ? (
                <span className="mt-3 inline-flex rounded-full bg-clay/12 px-3 py-1 text-xs font-bold text-clay">
                  完整衛教文章
                </span>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {condition.sections.slice(0, 4).map((section) => (
                  <span className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink/62" key={section}>
                    {section}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
