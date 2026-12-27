import Link from "next/link";
import Image from "next/image";
import { links, publicNavItems } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/mj-logo-mark.png" alt="" width={48} height={48} className="h-11 w-11 rounded-full" priority />
          <span>
            <span className="block text-base font-bold leading-5">MJ Channel</span>
            <span className="block text-xs text-moss">皮膚・免疫・兒童成長</span>
          </span>
        </Link>
        <nav aria-label="主選單" className="hidden items-center gap-1 lg:flex">
          {publicNavItems.map((item) => (
            <Link
              href={item.href}
              className="rounded-full px-3 py-2 text-[15px] font-medium text-ink/80 transition hover:bg-mist hover:text-ink"
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={links.appointment}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center rounded-full bg-pine px-5 text-[15px] font-bold text-white transition hover:bg-ink"
        >
          門診掛號
        </a>
      </div>
      <nav aria-label="手機選單" className="overflow-x-auto border-t border-ink/10 lg:hidden">
        <div className="flex w-max gap-1 px-3">
          {publicNavItems.map((item) => (
            <Link href={item.href} className="flex min-h-11 items-center px-3 text-[15px] font-medium text-ink/80" key={item.href}>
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
    <footer className="bg-pine px-5 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-lg font-bold">MJ Channel｜施敏婕醫師</p>
          <p className="mt-1 text-sm leading-6 text-white/80">中國醫藥大學附設醫院 中西醫結合科</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/80">
            本網站內容為一般衛教資訊，不能取代醫師診療。如有緊急狀況，請撥打 119 或直接前往急診。
          </p>
        </div>
        <div className="flex gap-6 text-sm font-semibold">
          <a className="flex min-h-11 items-center underline underline-offset-4" href={links.youtube} target="_blank" rel="noreferrer">YouTube</a>
          <a className="flex min-h-11 items-center underline underline-offset-4" href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a className="flex min-h-11 items-center underline underline-offset-4" href={links.hospitalProfile} target="_blank" rel="noreferrer">院方介紹</a>
        </div>
      </div>
    </footer>
  );
}

export function PageIntro({ label, title, body }: { label?: string; title: string; body: string }) {
  return (
    <section className="border-b border-ink/10 bg-mist/70 px-5 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        {label ? <p className="text-sm font-bold text-rust">{label}</p> : null}
        <h1 className="mt-2 max-w-4xl text-balance font-serif text-3xl font-bold leading-snug md:text-5xl md:leading-tight">{title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/80">{body}</p>
      </div>
    </section>
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}
