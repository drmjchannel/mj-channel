import { analytics, dashboardModules, medicalConditionContent, reviewQueue, workflowSteps } from "@/lib/content";
import { DashboardLayout } from "@/app/components/site-shell";

export default function DashboardPage() {
  const evidencePacks = Object.entries(medicalConditionContent);

  return (
    <DashboardLayout>
      <section className="border-b border-ink/10 bg-mist/70 px-5 py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">內部儀表板</p>
              <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-normal md:text-6xl">
                MJ Channel 後台中控台
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">
                這裡是內部工作區，用來產生草稿、審核醫療內容、安排發布、準備電子報，並追蹤各平台成效。
              </p>
            </div>
            <div className="rounded-lg border border-clay/20 bg-white p-4 text-sm leading-6 text-ink/70 shadow-sm md:max-w-sm">
              <strong className="text-ink">公開前規則：</strong>
              所有醫療內容必須由醫師核准，AI 只能產生草稿，不能自動發布。
            </div>
          </div>
        </div>
      </section>

      <section id="overview" className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-4 md:grid-cols-4">
          {dashboardModules.map(({ title, count, detail, icon: Icon }) => (
            <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={title}>
              <Icon className="text-clay" size={22} />
              <p className="mt-4 text-4xl font-semibold">{count}</p>
              <h2 className="mt-2 text-lg font-semibold">{title}</h2>
              <p className="mt-1 text-sm text-ink/60">{detail}</p>
            </article>
          ))}
        </div>

        <div id="review-queue" className="mt-10 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-ink/10 px-5 py-5 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">審核佇列</p>
              <h2 className="mt-2 text-2xl font-semibold">待審核內容</h2>
            </div>
            <button className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white" type="button">
              核准選取項目
            </button>
          </div>
          <div className="grid grid-cols-4 border-b border-ink/10 bg-mist px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-moss">
            <span>素材</span>
            <span>主題</span>
            <span>風險</span>
            <span>狀態</span>
          </div>
          {reviewQueue.map((item) => (
            <div className="grid grid-cols-1 gap-3 border-b border-ink/10 px-5 py-4 last:border-b-0 md:grid-cols-4" key={item.topic}>
              <div>
                <p className="text-sm font-semibold">{item.asset}</p>
                <p className="text-xs text-ink/50">{item.due}</p>
              </div>
              <p className="text-sm text-ink/72">{item.topic}</p>
              <p className="text-sm font-semibold text-clay">{item.risk}</p>
              <p className="text-sm text-ink/72">{item.state}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="content-engine" className="border-y border-ink/10 bg-mist/70 py-12">
        <div className="mx-auto max-w-7xl px-5 pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">內容引擎</p>
          <h2 className="mt-2 text-3xl font-semibold">AI 草稿到醫師審核流程</h2>
        </div>
        <div className="mx-auto grid max-w-7xl gap-4 px-5 md:grid-cols-4">
          {workflowSteps.map(({ title, detail, icon: Icon }) => (
            <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={title}>
              <Icon className="text-clay" size={22} />
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/66">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="medical-content" className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-5">
          {evidencePacks.map(([slug, pack]) => (
            <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm" key={slug}>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">醫學證據包</p>
                  <h2 className="mt-2 text-3xl font-semibold">{pack.publicTitle}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/66">{pack.subtitle}</p>
                </div>
                <span className="rounded-full bg-mist px-4 py-2 text-sm font-bold text-ink/70">
                  {pack.reviewStatus}
                </span>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr]">
                <div className="rounded-lg bg-mist p-5">
                  <h3 className="text-lg font-semibold">待審核重點宣稱</h3>
                  <div className="mt-4 grid gap-3">
                    {pack.keyPoints.slice(0, 4).map((point) => (
                      <p className="text-sm leading-6 text-ink/70" key={point}>
                        {point}
                      </p>
                    ))}
                  </div>
                </div>
                <div className="rounded-lg bg-mist p-5">
                  <h3 className="text-lg font-semibold">醫師審核提醒</h3>
                  <div className="mt-4 grid gap-3">
                    {pack.physicianReviewNotes.map((note) => (
                      <p className="text-sm leading-6 text-ink/70" key={note}>
                        {note}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="newsletter" className="mx-auto max-w-7xl px-5 py-10">
        <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">電子報</p>
          <h2 className="mt-2 text-3xl font-semibold">本週電子報草稿</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-4">
            {["新文章", "本週 Instagram 精選", "本週短影音", "衛教小提醒"].map((item) => (
              <div className="rounded-lg bg-mist p-4 text-sm font-semibold text-ink/72" key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="analytics" className="mx-auto max-w-7xl px-5 pb-14">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-clay">成效分析</p>
        <h2 className="mt-2 text-3xl font-semibold">公開內容成效回收</h2>
        <div className="grid gap-4 md:grid-cols-4">
          {analytics.map((item) => (
            <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={item.metric}>
              <p className="text-sm text-ink/58">{item.metric}</p>
              <p className="mt-3 text-3xl font-semibold">{item.value}</p>
              <p className="mt-2 text-sm font-bold text-clay">{item.trend}</p>
            </article>
          ))}
        </div>
      </section>
    </DashboardLayout>
  );
}
