import { contactIntents } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export default function ContactPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="聯絡 MJ Channel"
        title="演講、採訪與專業合作洽詢"
        body="將演講邀約、媒體採訪、合作提案與一般訊息整理成清楚的工作流程，方便 MJ Channel 團隊後續回覆。"
      />

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-4">
          {contactIntents.map(({ title, detail, icon: Icon }) => (
            <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={title}>
              <Icon className="text-clay" size={22} />
              <h2 className="mt-4 text-xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/66">{detail}</p>
            </article>
          ))}
        </div>
        <form className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              姓名
              <input className="min-h-12 rounded-lg border border-ink/10 bg-paper px-4 outline-none focus:border-clay" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              電子信箱
              <input className="min-h-12 rounded-lg border border-ink/10 bg-paper px-4 outline-none focus:border-clay" />
            </label>
          </div>
          <label className="mt-4 grid gap-2 text-sm font-semibold">
            洽詢類型
            <select className="min-h-12 rounded-lg border border-ink/10 bg-paper px-4 outline-none focus:border-clay">
              {contactIntents.map((intent) => (
                <option key={intent.title}>{intent.title}</option>
              ))}
            </select>
          </label>
          <label className="mt-4 grid gap-2 text-sm font-semibold">
            訊息內容
            <textarea className="min-h-40 rounded-lg border border-ink/10 bg-paper p-4 outline-none focus:border-clay" />
          </label>
          <button className="mt-5 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white" type="button">
            送出洽詢
          </button>
        </form>
      </section>
    </SiteLayout>
  );
}
