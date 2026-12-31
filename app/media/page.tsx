import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { links, videoTopics } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = pageMeta({
  title: "衛教影音：皮膚、免疫與兒童成長短片",
  description: "MJ Channel 短片，一支回答一個皮膚、免疫或兒童成長的常見疑問。",
  path: "/media"
});

export default function MediaPage() {
  const ready = videoTopics.filter((video) => video.youtubeId);
  const upcoming = videoTopics.filter((video) => !video.youtubeId);

  return (
    <SiteLayout>
      <PageIntro title="一分鐘看懂常見疑問" body="每支短片只回答一個問題。部分影片使用 AI 語音旁白，會在影片中註明。" />
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        {ready.length > 0 ? (
          <div className="mb-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ready.map((video) => (
              <article key={video.youtubeId}>
                <iframe
                  className="aspect-[9/16] w-full rounded-lg"
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={video.title}
                  loading="lazy"
                  allow="encrypted-media; picture-in-picture"
                  allowFullScreen
                />
                <h2 className="mt-3 text-lg font-bold leading-7">{video.title}</h2>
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
                  <span className="w-24 shrink-0 font-bold text-rust">{video.group}</span>
                  <span>{video.title}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={links.youtube} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-pine px-6 font-bold text-white hover:bg-ink">訂閱 YouTube</a>
          <a href={links.instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-ink/25 bg-white px-6 font-bold">追蹤 Instagram</a>
        </div>
      </section>
    </SiteLayout>
  );
}
