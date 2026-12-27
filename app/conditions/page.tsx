import type { Metadata } from "next";
import { conditionGroups, conditionPages } from "@/lib/content";
import { ConditionBrowser } from "@/app/components/condition-browser";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = {
  title: "疾病衛教",
  description: "兒童成長與健康、免疫與過敏、皮膚常見問題：症狀、檢查、治療、中醫觀點與就醫時機。"
};

export default function ConditionsPage() {
  const groups = conditionGroups.map((group) => ({
    title: group.title,
    id: group.id,
    sections: group.sections.map((section) => ({
      title: section.title,
      items: section.slugs.flatMap((slug) => {
        const page = conditionPages.find((item) => item.slug === slug);
        return page ? [{ title: page.title, slug: page.slug, summary: page.summary }] : [];
      })
    }))
  }));

  return (
    <SiteLayout>
      <PageIntro title="先弄清楚是什麼問題，再決定怎麼處理" body="每一頁都說明常見症狀、日常照顧、中西醫各能幫什麼，以及什麼時候該就醫。" />
      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">
        <ConditionBrowser groups={groups} />
      </section>
    </SiteLayout>
  );
}
