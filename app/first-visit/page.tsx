import type { Metadata } from "next";
import { links } from "@/lib/content";
import { PageIntro, SiteLayout } from "@/app/components/site-shell";

export const metadata: Metadata = {
  title: "第一次看診怎麼準備",
  description: "看施敏婕醫師門診前，皮膚、免疫和兒童成長問題各要準備哪些資料。"
};

const groups = [
  {
    title: "每個人都要帶",
    items: [
      "健保卡，兒童請一併帶兒童健康手冊",
      "正在用的藥：西藥、中藥、藥膏和保健品，直接帶包裝或拍照",
      "過去的檢查報告、診斷書或藥單",
      "對哪些藥物或食物過敏"
    ]
  },
  {
    title: "皮膚問題",
    items: [
      "看診當天不要用化妝品遮住患部",
      "疹子會時有時無，請先拍下發作時的照片",
      "記下什麼時候開始、碰過或換過什麼產品",
      "藥膏擦在哪裡、擦了多久、停了之後怎麼樣"
    ]
  },
  {
    title: "免疫問題",
    items: [
      "過去抽血、X 光或超音波報告",
      "早上手指僵硬多久、哪些關節腫痛",
      "口乾、眼乾持續多久，晚上會不會乾醒",
      "正在使用的類固醇或免疫藥物，請不要為了看診自行停藥"
    ]
  },
  {
    title: "兒童成長問題",
    items: [
      "歷年的身高、體重紀錄，學校健檢單也可以",
      "爸爸和媽媽的身高",
      "一年內拍過的骨齡 X 光片或報告",
      "平常幾點睡、三餐和零食吃什麼，可以先記三天"
    ]
  }
];

const steps = [
  ["詢問病史", "從開始的時間、變化、睡眠、飲食和用藥問起。"],
  ["檢查", "看患部、舌象、把脈；兒童會量身高體重並對照生長曲線。"],
  ["討論", "說明可能的原因、需不需要檢查，以及中醫和西醫各能幫什麼。"],
  ["確認用藥", "說明怎麼用、用多久、哪些情況要提早回診。"]
];

export default function FirstVisitPage() {
  return (
    <SiteLayout>
      <PageIntro title="第一次看診怎麼準備" body="帶對資料，可以少跑一趟，也讓醫師更快找到方向。找不到齊全的資料也沒關係，先帶手邊有的。" />
      <section className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-2">
          {groups.map((group) => (
            <div className="border-t-4 border-rust pt-4" key={group.title}>
              <h2 className="font-serif text-2xl font-bold">{group.title}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-8">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="mt-16 font-serif text-3xl font-bold">看診大致會怎麼進行</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-4">
          {steps.map(([title, body], index) => (
            <li key={title}>
              <p className="font-serif text-3xl font-bold text-rust">{index + 1}</p>
              <p className="mt-1 text-xl font-bold">{title}</p>
              <p className="mt-1 text-base leading-7 text-ink/80">{body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 rounded-lg border-2 border-rust bg-white p-6">
          <h2 className="text-xl font-bold">這些情況請不要等門診</h2>
          <p className="mt-2 text-lg leading-8">
            呼吸困難、嘴唇或喉嚨腫、意識不清、劇烈疼痛，或皮膚快速擴散並合併發燒，請立即前往急診或撥打 119。
          </p>
        </div>

        <a href={links.appointment} target="_blank" rel="noreferrer" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-pine px-6 text-lg font-bold text-white hover:bg-ink">
          前往院方網站掛號
        </a>
      </section>
    </SiteLayout>
  );
}
