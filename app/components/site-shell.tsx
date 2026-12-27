import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { publicNavItems } from "@/lib/content";
import type { ContentDate } from "@/lib/content-dates";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/mj-logo-mark-transparent.png"
            alt="MJ Channel logo"
            width={56}
            height={56}
            className="h-11 w-11 rounded-full object-cover"
            priority
          />
          <span>
            <span className="block text-sm font-semibold leading-4">MJ Channel</span>
            <span className="block text-xs text-moss">肌膚・免疫・整合醫學</span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 lg:flex">
          {publicNavItems.map((item) => (
            <Link
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-ink/70 transition hover:bg-mist hover:text-ink"
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="px-5 py-10">
      <div className="mx-auto max-w-7xl space-y-3 border-t border-ink/10 pt-6 text-sm leading-7 text-ink/80">
        <p className="font-semibold text-ink">MJ Channel｜施敏婕醫師個人衛教網站</p>
        <p>本站是施敏婕醫師的個人衛教網站，不是醫院官方網站。內容為衛教資訊，不能取代看診，也不提供掛號、線上看診或個別診斷。</p>
        <p>如有緊急狀況，請撥打 119 或直接前往急診。</p>
        <p>轉錄聲明：歡迎分享網頁連結。若要轉載或轉錄本站的文字、圖片或影片，請先取得施敏婕醫師同意，並註明出處與製作或更新日期；不得改作，也不得用於商業宣傳。</p>
      </div>
    </footer>
  );
}

function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return `${year} 年 ${month} 月 ${day} 日`;
}

export function ContentDates({ date }: { date: ContentDate }) {
  return (
    <p className="text-base leading-7 text-ink/80">
      製作日期：<time dateTime={date.created}>{formatDate(date.created)}</time>
      {date.updated ? (
        <>
          <span aria-hidden="true">｜</span>更新日期：<time dateTime={date.updated}>{formatDate(date.updated)}</time>
        </>
      ) : null}
    </p>
  );
}

export function PageIntro({
  label,
  title,
  body
}: {
  label: string;
  title: string;
  body: string;
}) {
  return (
    <section className="border-b border-ink/10 bg-mist/70 px-5 py-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">{label}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-normal md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">{body}</p>
      </div>
    </section>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      {children}
      <SiteFooter />
    </main>
  );
}
