import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Leaf,
  Search
} from "lucide-react";
import {
  conditionPages,
  featuredArticles,
  pillars
} from "@/lib/content";
import { SiteFooter, SiteHeader } from "@/app/components/site-shell";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/mj-hero.png"
            alt="醫師衛教工作空間，包含皮膚與免疫醫學相關素材"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/88 to-paper/20" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-paper to-transparent" />
        </div>
        <div className="pointer-events-none absolute bottom-[24%] right-[12%] z-10 hidden items-end gap-1 text-sage/65 md:flex">
          <Leaf className="-rotate-12 fill-current" size={46} strokeWidth={1.2} />
          <Leaf className="translate-y-3 rotate-12 fill-current text-moss/55" size={34} strokeWidth={1.2} />
          <Leaf className="translate-y-1 rotate-[28deg] fill-current text-sage/50" size={28} strokeWidth={1.2} />
        </div>
        <div className="relative mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl content-center px-5 py-16 md:min-h-[720px]">
          <div className="max-w-3xl">
            <h1 className="sr-only">MJ Channel 皮膚、免疫與實證整合醫學</h1>
            <div className="pointer-events-none absolute left-5 top-20 hidden text-sage/45 md:block">
              <Leaf className="fill-current" size={54} strokeWidth={1.2} />
            </div>
            <div className="pointer-events-none absolute bottom-28 left-[42%] hidden rotate-12 text-moss/40 lg:block">
              <Leaf className="fill-current" size={38} strokeWidth={1.2} />
            </div>
            <Image
              src="/images/mj-logo-lockup-transparent.png"
              alt="MJ Channel 肌膚、免疫、整合醫學"
              width={720}
              height={293}
              className="relative w-full max-w-[560px] object-contain drop-shadow-[0_18px_34px_rgba(64,49,42,0.13)]"
              priority
            />
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/76">
              皮膚反覆癢、紅、長痘，或一直被過敏和免疫問題困擾時，最需要的不是更多焦慮，
              而是先看懂可能原因、知道什麼時候該就醫，以及日常照護可以怎麼做。
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/conditions"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-clay px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-ink"
              >
                瀏覽疾病衛教
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-10 md:grid-cols-3">
        {[
          ["皮膚疾病衛教", "用民眾聽得懂的方式整理常見皮膚問題與照護觀念。"],
          ["過敏免疫知識", "說明過敏、發炎、免疫調節與生活誘發因子的關聯。"],
          ["實證整合醫學", "在現代醫學證據基礎上，謹慎討論整合照護的可能角色。"]
        ].map(([title, body]) => (
          <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={title}>
            <CheckCircle2 className="mb-4 text-clay" size={22} />
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-ink/68">{body}</p>
          </div>
        ))}
      </section>

      <section id="about-mj" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">關於 MJ</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">施敏婕醫師</h2>
          <p className="mt-5 text-base leading-8 text-ink/72">
            施敏婕醫師為中國醫藥大學中醫學系暨醫學系雙主修背景，現於中國醫藥大學附設醫院中醫部中西醫結合科服務。
            MJ Channel 希望把皮膚疾病、過敏免疫與中西醫整合照護中常被民眾困惑的問題，整理成清楚、謹慎且有證據意識的衛教內容。
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="https://www.cmuh.cmu.edu.tw/Doctor/DoctorInfo?docId=D34200"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-moss/20 bg-mist px-5 py-3 text-sm font-bold text-ink shadow-sm transition hover:border-clay/35 hover:bg-white"
            >
              中國醫藥大學附設醫院施敏婕醫師網頁介紹
              <ExternalLink size={16} />
            </a>
            <a
              href="https://www.cmuh.cmu.edu.tw/OnlineAppointment/DoctorInfo?DocNo=D34200&Docname=%E6%96%BD%E6%95%8F%E5%A9%95&flag=first"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-bold text-ink shadow-sm transition hover:border-clay/40 hover:text-clay"
            >
              門診掛號
              <ExternalLink size={16} />
            </a>
            <a
              href="https://www.instagram.com/dr.mj_channel/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-bold text-ink shadow-sm transition hover:border-clay/40 hover:text-clay"
            >
              Instagram
              <ExternalLink size={16} />
            </a>
            <a
              href="http://www.youtube.com/@dr.mj_channel"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-bold text-ink shadow-sm transition hover:border-clay/40 hover:text-clay"
            >
              YouTube
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["中西醫整合", "結合現代醫學診斷與中醫辨證思維，重視安全性、適應症與證據邊界。"],
            ["皮膚與免疫", "關注青春痘、濕疹、異位性皮膚炎、乾癬、蕁麻疹、落髮與過敏體質等主題。"],
            ["全人照護", "從症狀、生活型態、體質與長期照護習慣，協助民眾建立更完整的健康理解。"]
          ].map(([title, body]) => (
            <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={title}>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/66">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="conditions" className="border-y border-ink/10 bg-mist/70 py-16">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">疾病衛教資料庫</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">皮膚反覆出狀況，先從看懂原因開始</h2>
            </div>
            <div className="flex min-h-12 w-full items-center gap-3 rounded-full border border-ink/10 bg-white px-4 md:max-w-sm">
              <Search size={18} className="text-moss" />
              <span className="text-sm text-ink/55">搜尋症狀、診斷、治療方式</span>
            </div>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {conditionPages.map((condition) => (
              <Link
                href={`/conditions/${condition.slug}`}
                className="group flex min-h-24 items-center justify-between rounded-lg border border-ink/10 bg-white p-4 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:border-clay/40"
                key={condition.slug}
              >
                <span>{condition.title}</span>
                <ChevronRight className="text-moss transition group-hover:text-clay" size={17} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="articles" className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">內容主軸</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">你想問醫師的問題，這裡慢慢說清楚</h2>
            <p className="mt-5 text-base leading-7 text-ink/70">
              為什麼濕疹一直復發？青春痘是不是清潔不夠？過敏體質可以調整嗎？
              這裡用容易理解的方式，把常見疑問、就醫時機與日常照護重點整理給你。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {pillars.map(({ title, summary, icon: Icon }) => (
              <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={title}>
                <Icon className="text-clay" size={23} />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/66">{summary}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {featuredArticles.slice(0, 3).map((article) => (
            <Link href={`/blog/${article.slug}`} className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={article.title}>
              <div className="flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-[0.14em] text-moss">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="mt-5 min-h-20 text-xl font-semibold leading-7">{article.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/66">{article.excerpt}</p>
              <span className="mt-5 inline-flex rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink/70">
                {article.status}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
