// MJ Channel 的短片。publishAt 之前不會顯示；時間到了，網站會自動放上影音頁和相關疾病頁。
// 如果在 YouTube 改了排程，這裡的時間也要一起改。
export type Video = { id: string; title: string; summary: string; group: string; publishAt: string; slugs: string[] };

export const videos: Video[] = [
  { id: "lLjLu9hvwA4", title: "藥膏擦了就好，停了又癢？", summary: "異位性皮膚炎紅疹退了，不代表皮膚已經修復，保濕要持續。", group: "皮膚", publishAt: "2026-12-31T08:00:00+08:00", slugs: ["atopic-dermatitis", "eczema"] },
  { id: "OW8tZsbzAZw", title: "鼻子過敏還是感冒？", summary: "一直打噴嚏、流鼻水，先看癢不癢、有沒有發燒、是不是反覆發作。", group: "免疫與過敏", publishAt: "2026-12-31T08:00:00+08:00", slugs: ["allergic-rhinitis", "child-allergic-rhinitis"] },
  { id: "DmgvIPH3Csc", title: "孩子吃不下，先分清是哪一種？", summary: "孩子吃不下，先分清是胃口小、挑食，還是害怕吃。", group: "兒童成長", publishAt: "2026-12-31T08:00:00+08:00", slugs: ["poor-appetite"] },
  { id: "Dt8xeWJEJcc", title: "類固醇藥膏會把皮膚擦薄嗎？", summary: "類固醇藥膏的副作用和強度、部位、時間有關。", group: "皮膚", publishAt: "2027-01-08T20:00:00+08:00", slugs: ["eczema", "atopic-dermatitis", "child-atopic-dermatitis"] },
  { id: "1-LWWYz4Zlw", title: "孩子比同學矮，要擔心嗎？", summary: "孩子長不高，先看生長曲線，再看哪些情況要就醫。", group: "兒童成長", publishAt: "2027-01-12T20:00:00+08:00", slugs: ["short-stature", "bone-age"] },
  { id: "IRshHpM2wsg", title: "有異位性皮膚炎，牛奶雞蛋海鮮都不能吃？", summary: "異位性皮膚炎需不需要忌口：先記錄，再檢查，不要自己亂戒。", group: "皮膚", publishAt: "2027-01-15T20:00:00+08:00", slugs: ["food-allergy", "child-atopic-dermatitis", "atopic-dermatitis"] },
  { id: "Ji6rrEpRc1A", title: "口乾眼乾，多喝水就好？", summary: "每天嘴巴乾、眼睛乾超過三個月，要找原因，可能是乾燥症。", group: "免疫與過敏", publishAt: "2027-01-19T20:00:00+08:00", slugs: ["sjogrens-disease"] },
  { id: "x19o0dTU0nQ", title: "早上手指僵硬超過一小時？", summary: "晨僵、手指關節腫痛，可能是類風濕性關節炎。", group: "免疫與過敏", publishAt: "2027-01-26T20:00:00+08:00", slugs: ["rheumatoid-arthritis"] },
  { id: "VCLnAeuvjwo", title: "異位性皮膚炎要少洗澡？", summary: "洗澡不是敵人，洗完不擦保濕才是。", group: "皮膚", publishAt: "2027-01-29T20:00:00+08:00", slugs: ["child-atopic-dermatitis", "atopic-dermatitis"] },
  { id: "ZZlsY_caJi8", title: "孩子體重過重，先別急著叫他少吃", summary: "孩子的 BMI 要看同年齡、同性別的百分位。", group: "兒童成長", publishAt: "2027-02-05T20:00:00+08:00", slugs: ["childhood-overweight"] }
];

const live = (video: Video) => Date.now() >= Date.parse(video.publishAt) + 10 * 60 * 1000;

export const liveVideos = () => videos.filter(live);
export const upcomingVideos = () => videos.filter((video) => !live(video));
/** 疾病頁最多放一支：取最早把這個疾病排在前面的那支。 */
export const videoFor = (slug: string) =>
  liveVideos().filter((video) => video.slugs.includes(slug)).sort((a, b) => a.slugs.indexOf(slug) - b.slugs.indexOf(slug))[0];

export const videoLd = (video: Video) => ({
  "@type": "VideoObject",
  name: video.title,
  description: video.summary,
  thumbnailUrl: [`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`],
  uploadDate: video.publishAt,
  embedUrl: `https://www.youtube.com/embed/${video.id}`,
  url: `https://www.youtube.com/shorts/${video.id}`,
  inLanguage: "zh-Hant-TW"
});
