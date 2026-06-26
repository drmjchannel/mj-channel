import { doctorProfile } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export default function AboutPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="關於施敏婕醫師"
        title="由醫師主導的皮膚、免疫與整合醫學衛教"
        body={doctorProfile.bio}
      />

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">醫師簡介</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">{doctorProfile.name}</h2>
          <p className="mt-4 text-xl font-semibold text-moss">{doctorProfile.chineseName}</p>
          <p className="mt-5 text-base leading-7 text-ink/70">{doctorProfile.title}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {doctorProfile.profileBlocks.map((block) => (
            <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={block.title}>
              <h3 className="text-lg font-semibold">{block.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink/66">{block.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-mist/70 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-2">
          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">專業背景</h2>
            <div className="mt-5 space-y-3">
              {doctorProfile.credentials.map((item) => (
                <p className="rounded-lg bg-mist px-4 py-3 text-sm font-medium text-ink/72" key={item}>
                  {item}
                </p>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-ink/10 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">研究與衛教關注主題</h2>
            <div className="mt-5 space-y-3">
              {doctorProfile.interests.map((item) => (
                <p className="rounded-lg bg-mist px-4 py-3 text-sm font-medium text-ink/72" key={item}>
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
