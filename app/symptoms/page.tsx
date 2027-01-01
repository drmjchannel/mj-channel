import type { Metadata } from "next";
import Link from "next/link";
import { conditionPages } from "@/lib/content";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { symptomGroups } from "@/lib/symptoms";
import { Breadcrumbs, JsonLd } from "@/app/components/seo";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = pageMeta({
  title: "從症狀找原因：皮膚癢、鼻塞、口乾、失眠、頭痛、孩子長不高",
  description: "皮膚癢、起疹子、打噴嚏流鼻水、久咳、口乾眼乾、手指僵硬、掉髮、孩子長不高或吃不下，可能是什麼？從症狀找到對應的衛教說明與就醫時機。",
  path: "/symptoms"
});

const crumbs = [
  { name: "首頁", path: "/" },
  { name: "從症狀找", path: "/symptoms" }
];

export default function SymptomsPage() {
  return (
    <SiteLayout>
      <JsonLd graph={[breadcrumbLd(crumbs)]} />
      <Breadcrumbs crumbs={crumbs} />
      <PageIntro title="哪裡不舒服？從症狀找" body="先找最像的症狀，再看可能的原因。同一個症狀可能有很多原因，這裡只列出常見的方向，不能取代醫師診斷。" />
      <div className="mx-auto max-w-4xl px-5 py-12 md:py-16">
        <section className="rounded-lg border-2 border-rust bg-white p-6">
          <h2 className="text-xl font-bold">這些情況不要查，請立刻打 119 或到急診</h2>
          <p className="mt-2 text-lg leading-8">呼吸困難、嘴唇發紫、說不完一句話、意識不清、抽筋、胸痛冒冷汗、臉歪或單側手腳無力、突然最劇烈的頭痛，或吃東西、用藥後喉嚨緊、頭暈、昏倒。三個月以下的寶寶體溫 38 度以上，也要立刻就醫。</p>
        </section>
        <nav aria-label="症狀分類" className="mt-8 flex flex-wrap gap-3">
          {symptomGroups.map((group) => (
            <a href={`#${group.id}`} key={group.id} className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-white px-5 font-bold hover:border-rust">{group.title}</a>
          ))}
        </nav>
        {symptomGroups.map((group) => (
          <section key={group.id} id={group.id} className="mt-14 scroll-mt-32 border-t-4 border-rust pt-5 lg:scroll-mt-24">
            <h2 className="font-serif text-3xl font-bold text-rust">{group.title}</h2>
            <div className="mt-3 divide-y divide-ink/10">
              {group.items.map((item) => (
                <div key={item.name} className="py-6">
                  <h3 className="text-xl font-bold leading-8">{item.name}</h3>
                  {item.also ? <p className="mt-1 text-base text-ink/75">也有人說：{item.also}</p> : null}
                  <p className="mt-2 text-lg leading-8 text-ink/90">{item.hint}</p>
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {item.slugs.map((slug) => (
                      <li key={slug}>
                        <Link href={`/conditions/${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-white px-5 font-medium hover:border-rust">
                          {conditionPages.find((page) => page.slug === slug)?.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-12 text-base leading-7 text-ink/80">
          製作日期：2026 年 12 月 31 日，更新日期：2027 年 1 月 2 日。內容整理自本站各疾病頁，參考來源列在各頁最後。找不到您的症狀，可以到<Link href="/conditions" className="font-bold text-rust underline underline-offset-4">疾病衛教</Link>用關鍵字搜尋。
        </p>
      </div>
    </SiteLayout>
  );
}
