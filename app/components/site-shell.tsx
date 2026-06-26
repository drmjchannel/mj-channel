import Link from "next/link";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { dashboardNavItems, publicNavItems } from "@/lib/content";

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
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-ink/10 pt-6 text-sm text-ink/58 md:flex-row">
        <p>MJ Channel | 施敏婕醫師 | 皮膚 • 免疫 • 實證整合醫學</p>
        <p>本網站內容僅供衛教參考，醫療內容公開前需經醫師審核。</p>
      </div>
    </footer>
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

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#f5f6f2] text-ink">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-white/10 bg-ink px-5 py-5 text-white">
          <Link href="/dashboard" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-sm font-semibold text-ink">
              MJ
            </span>
            <span>
              <span className="block text-sm font-semibold leading-4">MJ Channel</span>
              <span className="block text-xs text-white/58">後台中控台</span>
            </span>
          </Link>

          <div className="mt-8 rounded-lg border border-white/10 bg-white/8 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-sage">
              <ShieldCheck size={17} />
              醫師審核關卡
            </div>
            <p className="mt-3 text-sm leading-6 text-white/66">
              AI 產生的草稿會留在後台，必須由施敏婕醫師核准後才能公開。
            </p>
          </div>

          <nav className="mt-8 grid gap-1">
            {dashboardNavItems.map(({ label, href, icon: Icon }) => (
              <Link
                href={href}
                className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
                key={label}
              >
                <Icon size={17} />
                {label}
              </Link>
            ))}
          </nav>
        </aside>

        <section className="min-w-0">
          <header className="sticky top-0 z-40 border-b border-ink/10 bg-[#f5f6f2]/92 px-5 py-4 backdrop-blur">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-clay">內部工作區</p>
                <p className="mt-1 text-sm text-ink/60">僅供內容審核、排程與成效分析使用。</p>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm"
              >
                前往公開網站
              </Link>
            </div>
          </header>
          {children}
        </section>
      </div>
    </main>
  );
}
