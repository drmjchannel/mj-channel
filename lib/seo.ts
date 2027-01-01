import type { Metadata } from "next";
import { links, type ContentDates } from "./content";

// 正式網址只有這一個。其他網址（不含 www、vercel.app）在 next.config.mjs 轉址過來。
export const siteUrl = "https://www.mjchannel.net";
const siteName = "MJ Channel 施敏婕醫師";
const ogImage = { url: "/images/og.jpg", width: 1200, height: 630, alt: "施敏婕醫師" };

/** 疾病頁在搜尋結果顯示的標題：用一般人會搜尋的說法，內容必須和頁面相符，不寫療效。 */
const conditionTitles: Record<string, string> = {
  "short-stature": "孩子長不高怎麼辦？生長曲線、骨齡與中西醫評估",
  "childhood-overweight": "兒童體重過重、肥胖怎麼辦？全家一起調整",
  "poor-appetite": "孩子吃不下、體重偏輕怎麼辦？原因與中醫調理",
  "precocious-puberty": "性早熟怎麼辦？症狀、檢查、治療與中醫調理",
  "sjogrens-disease": "乾燥症：口乾眼乾的原因、檢查與中西醫治療",
  "rheumatoid-arthritis": "類風濕性關節炎：早期症狀、檢查與中西醫治療",
  "bone-age": "骨齡超前或落後怎麼辦？骨齡檢查與身高預測",
  "puberty-growth-care": "轉骨方什麼時候吃？青春期轉骨與中醫調理",
  "child-atopic-dermatitis": "兒童異位性皮膚炎：保濕、藥膏與中醫照顧",
  "child-allergic-rhinitis": "兒童過敏性鼻炎：揉鼻子、黑眼圈與中西醫治療",
  "child-asthma": "兒童氣喘：半夜咳、運動後咳的原因與治療",
  "recurrent-colds": "孩子反覆感冒、久咳不好怎麼辦？",
  "child-snoring": "孩子打呼、腺樣體肥大：什麼時候要檢查",
  "child-fever": "兒童發燒怎麼辦？退燒藥時機與就醫警訊",
  "child-constipation": "兒童便祕怎麼辦？原因、飲食與中西醫治療",
  "child-abdominal-pain": "孩子反覆肚子痛、脹氣：常見原因與就醫警訊",
  bedwetting: "孩子尿床怎麼辦？原因、治療與中醫調理",
  "tics-tourette": "妥瑞症與抽動：一直眨眼、清喉嚨怎麼辦",
  "pediatric-tuina": "小兒推拿怎麼做？在家就能做的 5 個手法",
  sinusitis: "鼻竇炎：黃鼻涕、鼻塞多久要看醫師",
  "food-allergy": "食物過敏：症狀、過敏原檢查與忌口",
  lupus: "紅斑性狼瘡：早期症狀、檢查與中西醫治療",
  "ankylosing-spondylitis": "僵直性脊椎炎：早期症狀、下背痛與治療",
  "autoimmune-thyroid": "橋本氏甲狀腺炎與甲狀腺亢進：症狀與檢查",
  "atopic-dermatitis": "異位性皮膚炎：症狀、治療與中醫調理",
  eczema: "濕疹反覆發作怎麼辦？原因、治療與中醫觀點",
  psoriasis: "乾癬：症狀、治療與中西醫照護",
  vitiligo: "白斑：原因、治療選擇與中西醫照護",
  acne: "青春痘、痘痘怎麼治療？原因與痘疤預防",
  urticaria: "蕁麻疹怎麼辦？急性、慢性的原因與治療",
  "hair-loss": "掉髮、落髮原因：雄性禿、圓形禿與檢查",
  "allergic-rhinitis": "過敏性鼻炎：症狀、治療與中醫調理",
  asthma: "氣喘：症狀、控制用藥與中西醫照護",
  "sensitive-skin": "敏感肌：泛紅、刺癢的原因與保養",
  "hand-eczema": "汗皰疹、手部濕疹：手指小水泡怎麼辦",
  rosacea: "酒糟肌（玫瑰斑）：臉紅發燙的原因與治療",
  "seborrheic-dermatitis": "脂漏性皮膚炎：頭皮屑、鼻翼脫皮怎麼辦",
  melasma: "肝斑：成因、防曬與治療選擇",
  hypertension: "高血壓怎麼辦？居家量血壓、治療與中醫調理",
  "high-cholesterol": "高血脂、膽固醇過高：紅麴、飲食與中西醫治療",
  "metabolic-syndrome": "代謝症候群與體重管理：腰圍標準與中醫體質",
  "common-cold": "感冒怎麼辦？風寒風熱分辨與中西醫照顧",
  "acid-reflux": "胃食道逆流：火燒心、喉嚨卡卡的中西醫調理",
  "knee-osteoarthritis": "退化性膝關節炎：膝蓋痛的運動、針灸與治療",
  insomnia: "失眠、睡不著怎麼辦？原因、穴位與中西醫治療",
  headache: "頭痛、偏頭痛怎麼辦？穴位按壓、針灸與就醫警訊",
  "menstrual-pain": "經痛、子宮內膜異位症：緩解方法與中西醫治療",
  menopause: "更年期潮熱、失眠怎麼辦？中西醫照顧方法",
  pcos: "多囊性卵巢症候群：月經不來、痘痘與中西醫調理",
  "first-period": "女兒初經來了怎麼辦？準備、正常範圍與中醫保健",
  shingles: "帶狀疱疹（皮蛇）：症狀、就醫時機與疫苗"
};

export function conditionTitle(slug: string, fallback: string) {
  return conditionTitles[slug] ?? fallback;
}

export function pageMeta({ title, description, path, dates, absolute }: { title: string; description: string; path: string; dates?: ContentDates; absolute?: boolean }): Metadata {
  const shared = { title, description, url: path || "/", siteName, locale: "zh_TW", images: [ogImage] };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path || "/" },
    openGraph: dates
      ? { ...shared, type: "article", publishedTime: dates.created, modifiedTime: dates.updated ?? dates.created }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] }
  };
}

const doctorId = `${siteUrl}/about#dr-shih`;
const publisherId = `${siteUrl}/#publisher`;

export const doctorLd = {
  "@type": "Person",
  "@id": doctorId,
  name: "施敏婕",
  alternateName: ["施敏婕醫師", "Min-Chieh Shih", "Michelle Shih", "Dr. MJ"],
  honorificSuffix: "醫師",
  jobTitle: "醫師",
  url: `${siteUrl}/about`,
  image: `${siteUrl}/images/dr-shih-hero-mobile.jpg`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "中國醫藥大學", url: "https://www.cmu.edu.tw/" },
  worksFor: { "@type": "Hospital", name: "中國醫藥大學附設醫院", url: "https://www.cmuh.cmu.edu.tw/" },
  knowsAbout: ["異位性皮膚炎", "皮膚疾病", "免疫疾病", "兒童成長", "中西醫整合"],
  sameAs: [links.instagram, links.youtube]
};

export const siteLd = [
  { "@type": "Organization", "@id": publisherId, name: "MJ Channel", url: siteUrl, logo: `${siteUrl}/images/mj-logo-mark.png`, sameAs: [links.instagram, links.youtube] },
  { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "MJ Channel", alternateName: ["施敏婕醫師", "MJ Channel 施敏婕醫師"], url: `${siteUrl}/`, inLanguage: "zh-Hant-TW", publisher: { "@id": publisherId }, about: { "@id": doctorId } },
  doctorLd
];

export type Crumb = { name: string; path: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: siteUrl + (crumb.path === "/" ? "/" : crumb.path) }))
  };
}

export function articleLd({ type = "Article", headline, description, path, dates, about, aliases, symptoms }: { type?: string; headline: string; description: string; path: string; dates: ContentDates; about?: string; aliases?: string[]; symptoms?: string[] }) {
  return {
    "@type": type,
    headline,
    name: headline,
    description,
    url: siteUrl + path,
    mainEntityOfPage: siteUrl + path,
    image: siteUrl + ogImage.url,
    inLanguage: "zh-Hant-TW",
    datePublished: dates.created,
    dateModified: dates.updated ?? dates.created,
    author: { "@id": publisherId, "@type": "Organization", name: "MJ Channel", url: siteUrl },
    publisher: { "@id": publisherId, "@type": "Organization", name: "MJ Channel", url: siteUrl },
    ...(about ? { about: { "@type": "MedicalCondition", name: about, ...(aliases ? { alternateName: aliases } : {}), ...(symptoms ? { signOrSymptom: symptoms.map((name) => ({ "@type": "MedicalSymptom", name })) } : {}) } } : {})
  };
}
