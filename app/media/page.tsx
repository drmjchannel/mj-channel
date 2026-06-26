import { mediaItems } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export default function MediaPage() {
  return (
    <SiteLayout>
      <PageIntro
        label="影音社群中心"
        title="把常見皮膚與免疫問題，做成更好懂的影音與社群衛教"
        body="這裡整理適合短影音、圖文與社群貼文延伸的衛教主題，讓民眾可以用更輕鬆的方式理解照護重點。"
      />

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {mediaItems.map((item) => (
            <article className="rounded-lg border border-ink/10 bg-white p-5 shadow-sm" key={item.title}>
              <div className="flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-[0.14em] text-moss">
                <span>{item.platform}</span>
                <span>{item.format}</span>
              </div>
              <h2 className="mt-5 text-2xl font-semibold">{item.title}</h2>
              <span className="mt-5 inline-flex rounded-full bg-mist px-3 py-1 text-xs font-semibold text-ink/70">
                {item.status}
              </span>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
