import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { conditionGroups, conditionPages } from "@/lib/content";
import { conditionSymptoms } from "@/lib/symptoms";
import { ConditionBrowser } from "@/app/components/condition-browser";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = pageMeta({
  title: "疾病衛教：皮膚、免疫、兒童成長與家庭常見疾病",
  description: "異位性皮膚炎、濕疹、乾燥症、類風濕性關節炎、孩子長不高、性早熟、高血壓、失眠、經痛等 51 個主題：症狀、檢查、治療、中醫觀點與就醫時機。",
  path: "/conditions"
});

export default function ConditionsPage() {
  const groups = conditionGroups.map((group) => ({
    title: group.title,
    id: group.id,
    sections: group.sections.map((section) => ({
      title: section.title,
      items: section.slugs.flatMap((slug) => {
        const page = conditionPages.find((item) => item.slug === slug);
        return page ? [{ title: page.title, slug: page.slug, summary: page.summary, keywords: [...conditionSymptoms[page.slug].symptoms, ...(conditionSymptoms[page.slug].aliases ?? [])].join(" ") }] : [];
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
