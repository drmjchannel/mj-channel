import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { contactIntents, links } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = pageMeta({
  title: "聯絡：演講、採訪與合作洽詢",
  description: "施敏婕醫師 MJ Channel 的演講、媒體採訪與衛教合作洽詢方式。",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <SiteLayout>
      <PageIntro title="演講、採訪與合作洽詢" body="網路訊息無法提供個別診斷，也請不要在訊息中傳送病歷或個人資料。" />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="font-serif text-3xl font-bold">身體不舒服時</h2>
          <p className="mt-4 text-lg leading-8">
            本網站只提供衛教資訊，不提供線上看診或個別診斷。身體不舒服時，請到您方便的醫療院所就醫；看診前可以先看<Link className="font-bold text-rust underline underline-offset-4" href="/first-visit">要準備哪些資料</Link>。
          </p>
        </div>
        <div>
          <h2 className="font-serif text-3xl font-bold">演講、採訪與合作</h2>
          <dl className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
            {contactIntents.map(({ title, detail }) => (
              <div className="py-4" key={title}>
                <dt className="text-lg font-bold">{title}</dt>
                <dd className="mt-1 text-base leading-7 text-ink/80">{detail}</dd>
              </div>
            ))}
          </dl>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center rounded-full border border-ink/25 bg-white px-6 font-bold">到 Instagram 傳訊息</a>
        </div>
      </section>
    </SiteLayout>
  );
}
