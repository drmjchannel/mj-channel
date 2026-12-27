import type { Metadata } from "next";
import Image from "next/image";
import { doctorProfile, links } from "@/lib/content";
import { SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = {
  title: "關於施敏婕醫師",
  description: "施敏婕醫師服務於中國醫藥大學附設醫院中西醫結合科，關注皮膚、免疫與兒童成長。"
};

export default function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-[#CBD4DD]">
        <Image src="/images/dr-shih-hero.jpg" alt="施敏婕醫師身穿白袍的上半身形象照" fill priority sizes="(min-width: 768px) 2000px, 1px" className="hidden object-cover object-left-bottom md:block" />
        <Image src="/images/dr-shih-hero-mobile.jpg" alt="施敏婕醫師身穿白袍的上半身形象照" width={1040} height={1330} priority sizes="100vw" className="block w-full md:hidden" />
        <div className="relative mx-auto flex max-w-7xl flex-col bg-paper md:min-h-[620px] md:justify-center md:bg-transparent md:pl-[52%] lg:pl-[45%] min-[1700px]:pl-[30%]">
          <div className="px-5 py-10 md:py-16">
            <h1 className="font-serif text-4xl font-bold md:text-5xl">施敏婕醫師</h1>
            <p className="mt-2 text-lg text-moss">Min-Chieh (Michelle) Shih, Dr. MJ</p>
            <p className="mt-6 text-lg leading-8 text-ink/85">{doctorProfile.bio}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={links.appointment} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-pine px-5 font-bold text-white hover:bg-ink">門診掛號</a>
              <a href={links.hospitalProfile} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-ink/25 bg-white px-5 font-bold">中國醫藥大學附設醫院介紹</a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="font-serif text-3xl font-bold">學經歷</h2>
          <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
            {doctorProfile.credentials.map((item) => (
              <li className="py-4 text-lg leading-8" key={item}>{item}</li>
            ))}
          </ul>
          <h2 className="mt-10 font-serif text-3xl font-bold">學會會員</h2>
          <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
            {doctorProfile.memberships.map((item) => (
              <li className="py-4 text-lg leading-8" key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-3xl font-bold">衛教主題</h2>
          <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
            {doctorProfile.interests.map((item) => (
              <li className="py-4 text-lg leading-8" key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-mist/70 px-5 py-14">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-3xl font-bold">怎麼看待中西醫整合</h2>
          <dl className="mt-6 grid gap-8 md:grid-cols-3">
            {doctorProfile.profileBlocks.map((block) => (
              <div key={block.title}>
                <dt className="text-xl font-bold">{block.title}</dt>
                <dd className="mt-2 text-base leading-7 text-ink/80">{block.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </SiteLayout>
  );
}
