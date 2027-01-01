// 施醫師在其他平台的衛教講座。連結保留平台需要的參數，已去掉社群追蹤碼。
export type Talk = { title: string; host: string; date: string; dateLabel: string; summary: string; url: string; slugs: string[] };

export const talks: Talk[] = [
  {
    title: "冬至長輩怎麼補？中醫師教你聰明吃",
    host: "WaCare 全銀運動",
    date: "2026-12-18",
    dateLabel: "2026 年 12 月 18 日",
    summary: "麻油雞、薑母鴨等冬令進補的由來，以及慢性病長輩的食用禁忌和調整方法。",
    url: "https://course.wacare.live/zh/course/26657280095640/main?associationId=38342868966100&categoryId=2573402601949",
    slugs: ["hypertension", "high-cholesterol"]
  },
  {
    title: "頭痛舒緩有方法，從放鬆開始改善",
    host: "WaCare 全銀運動",
    date: "2026-07-24",
    dateLabel: "2026 年 7 月 24 日",
    summary: "常見頭痛的類型、中醫觀點、穴位按壓，以及肩頸伸展和呼吸放鬆。",
    url: "https://course.wacare.live/zh/course/252903483696310/main?associationId=38342868966100&categoryId=2573402601949",
    slugs: ["headache"]
  }
];

export const talksFor = (slug: string) => talks.filter((talk) => talk.slugs.includes(slug));
