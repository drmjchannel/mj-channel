import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { conditionGroups, conditionPages, doctorProfile, featuredArticles, links } from "@/lib/content";
import { JsonLd } from "@/app/components/seo";
import { pageMeta, siteLd } from "@/lib/seo";
import { symptomGroups } from "@/lib/symptoms";
import { ReprintNotice, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = pageMeta({
  title: "施敏婕醫師 MJ Channel｜皮膚、免疫與兒童成長中西醫衛教",
  description: "中國醫藥大學附設醫院中西醫結合科施敏婕醫師的衛教網站。說明異位性皮膚炎、濕疹、過敏、乾燥症、孩子長不高與性早熟的原因、照顧方法與就醫時機。",
  path: "",
  absolute: true
});

export default function Home() {
  return (
    <SiteLayout>
      <JsonLd graph={siteLd} />
      <section className="relative overflow-hidden bg-[#CBD4DD]">
        <Image src="/images/dr-shih-hero.jpg" alt="施敏婕醫師身穿白袍的上半身形象照" fill priority sizes="(min-width: 768px) 2000px, 1px" className="hidden object-cover object-left-bottom md:block" />
        <div className="relative mx-auto flex max-w-7xl flex-col md:min-h-[620px] md:justify-center md:pl-[52%] lg:pl-[45%] min-[1700px]:pl-[30%]">
          <div className="px-5 pb-6 pt-10 md:py-16">
            <h1 className="font-serif text-[2.6rem] font-black leading-[1.3] text-pine lg:text-6xl lg:leading-[1.3]">
              皮膚反覆癢，
              <br />
              免疫失調，
              <br />
              孩子長不高。
            </h1>
            <p className="mt-4 font-serif text-2xl font-bold text-rust md:text-3xl">先聽施醫師怎麼說</p>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink">
              施敏婕醫師服務於中國醫藥大學附設醫院中西醫結合科。這裡說明常見原因、日常照顧方法，以及什麼時候該就醫。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/symptoms" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-pine px-6 text-base font-bold text-white hover:bg-ink">
                從症狀找 <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/first-visit" className="inline-flex min-h-12 items-center rounded-full border border-pine bg-white/70 px-6 text-base font-bold text-pine hover:bg-white">
                第一次看診怎麼準備
              </Link>
            </div>
          </div>
          <Image src="/images/dr-shih-hero-mobile.jpg" alt="施敏婕醫師身穿白袍的上半身形象照" width={1040} height={1330} priority sizes="100vw" className="block w-full md:hidden" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <h2 className="font-serif text-3xl font-bold md:text-4xl">想了解哪一類問題？</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {conditionGroups.filter((group) => group.onHome !== false).map((group) => (
            <div className="border-t-4 border-rust pt-4" key={group.title}>
              <h3 className="font-serif text-2xl font-bold text-rust">{group.title}</h3>
              <ul className="mt-3">
                {group.featured.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/conditions/${slug}`}
                      className="flex min-h-12 items-center justify-between border-b border-ink/10 text-lg font-medium hover:text-rust"
                    >
                      {conditionPages.find((page) => page.slug === slug)?.title}
                      <ArrowRight size={18} className="text-moss" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/conditions#${group.id}`} className="mt-3 inline-flex min-h-11 items-center font-bold text-rust underline underline-offset-4">
                看全部 {group.slugs.length} 個{group.title}主題
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-14 md:pb-20">
        <h2 className="font-serif text-3xl font-bold md:text-4xl">不知道是什麼病？從症狀找</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {symptomGroups.flatMap((group) => group.items.slice(0, 4).map((item) => ({ name: item.name, id: group.id }))).map((item) => (
            <li key={item.name}>
              <Link href={`/symptoms#${item.id}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-white px-5 py-2 font-medium hover:border-rust">{item.name}</Link>
            </li>
          ))}
        </ul>
        <Link href="/symptoms" className="mt-4 inline-flex min-h-11 items-center font-bold text-rust underline underline-offset-4">看全部症狀</Link>
      </section>

      <section className="border-y border-ink/10 bg-mist/70 px-5 py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">施敏婕醫師</h2>
            <p className="mt-5 text-lg leading-8 text-ink/85">{doctorProfile.bio}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about" className="inline-flex min-h-11 items-center rounded-full bg-pine px-5 font-bold text-white hover:bg-ink">認識施醫師</Link>
              <a href={links.youtube} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 bg-white px-5 font-bold">
                YouTube <ExternalLink size={16} aria-hidden="true" />
              </a>
              <a href={links.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 bg-white px-5 font-bold">
                Instagram <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <dl className="grid gap-6">
            {doctorProfile.profileBlocks.map((block) => (
              <div key={block.title}>
                <dt className="text-xl font-bold">{block.title}</dt>
                <dd className="mt-1 text-base leading-7 text-ink/80">{block.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">衛教文章</h2>
          <Link href="/blog" className="flex min-h-11 items-center font-bold text-rust underline underline-offset-4">看全部文章</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featuredArticles.slice(0, 3).map((article) => (
            <Link href={`/blog/${article.slug}`} className="rounded-lg border border-ink/10 bg-white p-6 transition hover:border-rust" key={article.slug}>
              <h3 className="text-xl font-bold leading-8">{article.title}</h3>
              <p className="mt-3 text-base leading-7 text-ink/75">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="site-notice" className="mx-auto max-w-7xl px-5 pb-14 md:pb-20">
        <div className="rounded-lg border-2 border-ink/20 bg-white p-6">
          <h2 id="site-notice" className="text-xl font-bold">網站聲明</h2>
          <p className="mt-2 text-lg leading-8">這是施敏婕醫師個人的衛教網站，不是醫療機構的網站。內容不能取代醫師診療。</p>
          <ReprintNotice className="mt-2 text-lg leading-8" />
        </div>
      </section>
    </SiteLayout>
  );
}
