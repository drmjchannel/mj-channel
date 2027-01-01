import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { conditionPages, links } from "@/lib/content";
import { liveVideos, upcomingVideos, videoLd } from "@/lib/videos";
import { talks } from "@/lib/talks";
import { TalkCard } from "@/app/components/talk-card";
import { JsonLd } from "@/app/components/seo";
import { VideoEmbed } from "@/app/components/video-embed";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

// 每小時重新產生一次，排程的短片公開後會自動出現。
export const revalidate = 3600;

export const metadata: Metadata = pageMeta({
  title: "衛教影音：皮膚、免疫與兒童成長短片",
  description: "MJ Channel 短片，一支回答一個常見疑問：異位性皮膚炎、類固醇藥膏、鼻子過敏、口乾眼乾、手指僵硬、孩子長不高和吃不下。",
  path: "/media"
});

export default function MediaPage() {
  const ready = liveVideos();
  const upcoming = upcomingVideos();

  return (
    <SiteLayout>
      {ready.length > 0 ? <JsonLd graph={ready.map(videoLd)} /> : null}
      <PageIntro title="一分鐘看懂常見疑問" body="每支短片只回答一個問題。部分影片使用 AI 語音旁白，會在影片中註明。" />
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        {ready.length > 0 ? (
          <div className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ready.map((video) => (
              <article key={video.id}>
                <VideoEmbed video={video} />
                <h2 className="mt-3 text-lg font-bold leading-7">{video.title}</h2>
                <p className="mt-1 text-base leading-7 text-ink/80">{video.summary}</p>
                <Link href={`/conditions/${video.slugs[0]}`} className="inline-flex min-h-11 items-center font-bold text-rust underline underline-offset-4">
                  看{conditionPages.find((page) => page.slug === video.slugs[0])?.title}完整說明
                </Link>
              </article>
            ))}
          </div>
        ) : null}
        {upcoming.length > 0 ? (
          <div>
            <h2 className="font-serif text-3xl font-bold">即將上線</h2>
            <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {upcoming.map((video) => (
                <li className="flex flex-col gap-1 py-4 text-lg md:flex-row md:gap-6" key={video.title}>
                  <span className="w-28 shrink-0 font-bold text-rust">{video.group}</span>
                  <span>{video.title}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <section className="mt-16" aria-labelledby="talks">
          <h2 id="talks" className="font-serif text-3xl font-bold">線上衛教講座</h2>
          <p className="mt-3 text-lg leading-8 text-ink/80">施敏婕醫師在 WaCare 健康影音課程平台擔任衛教講師。</p>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {talks.map((talk) => (
              <TalkCard talk={talk} key={talk.url} />
            ))}
          </div>
        </section>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={links.youtube} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-pine px-6 font-bold text-white hover:bg-ink">訂閱 YouTube</a>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-ink/25 bg-white px-6 font-bold">追蹤 Instagram</a>
        </div>
      </section>
    </SiteLayout>
  );
}
