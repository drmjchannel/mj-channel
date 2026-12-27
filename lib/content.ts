import {
  Activity,
  CalendarCheck,
  FileCheck2,
  HeartPulse,
  Mail,
  MessageSquareText,
  ShieldCheck,
  Stethoscope,
  Video
} from "lucide-react";

import { coreConditionPages, coreTopicContent } from "./content-core-topics";
import { immuneConditionPages, immuneSkinContent, skinConditionPages } from "./content-immune-skin";
import { kidsConditionPages, kidsTopicContent } from "./content-kids";

export const publicNavItems = [
  { label: "首頁", href: "/" },
  { label: "關於醫師", href: "/about" },
  { label: "疾病衛教", href: "/conditions" },
  { label: "文章", href: "/blog" },
  { label: "影音", href: "/media" },
  { label: "第一次看診", href: "/first-visit" },
  { label: "聯絡", href: "/contact" }
];

export const links = {
  instagram: "https://www.instagram.com/dr.mj_channel/",
  youtube: "https://www.youtube.com/@dr.mj_channel"
};

export const doctorProfile = {
  bio:
    "施敏婕醫師為中國醫藥大學中醫學系暨醫學系雙主修畢業，現於中國醫藥大學附設醫院中西醫結合科服務，結合現代醫學診斷與中醫辨證，依每位患者的病情與體質評估內服與外用中藥，擬定個別化的照護計畫；臨床專注於皮膚疾病、兒童成長與免疫疾病的中西醫整合治療，同時關注中醫家庭醫學與社區常見疾病，提供全人化的中西醫整合健康照護。MJ Channel 把皮膚、免疫和兒童成長還有中西醫整合治療的常見疑問說清楚：哪些有研究支持，哪些還不確定，什麼時候該就醫。",
  credentials: [
    "中國醫藥大學中醫學系暨醫學系雙主修畢業",
    "中國醫藥大學附設醫院中西醫結合科完訓醫師",
    "中國醫藥大學附設醫院皮膚科、整形外科進修訓練"
  ],
  memberships: [
    "International Society for Ethnopharmacology (ISE)",
    "臺灣中西整合醫學會",
    "臺灣中醫美容醫學會"
  ],
  interests: [
    "皮膚：異位性皮膚炎、濕疹、青春痘、乾癬、白斑、蕁麻疹、落髮",
    "免疫：過敏性鼻炎、乾燥症、類風濕性關節炎的中西醫整合照護",
    "兒童成長：長不高、骨齡、體重過重、吃不下、性早熟，以及兒童過敏",
    "中醫家庭醫學與社區常見疾病"
  ],
  profileBlocks: [
    {
      title: "先把診斷弄清楚",
      body: "先確認是什麼病、需不需要檢查，再談中醫或西醫怎麼幫忙。"
    },
    {
      title: "證據說到哪，就講到哪",
      body: "有研究支持的會說明，還不確定的也會直接告訴您，不保證療效。"
    },
    {
      title: "中西藥一起管理",
      body: "請把正在用的藥都帶來，讓兩邊的治療互相配合，減少重複或衝突的機會。"
    }
  ]
};

const skinAndAirwayPages = [
  {
    title: "異位性皮膚炎",
    slug: "atopic-dermatitis",
    summary: "搔癢、屏障功能、發炎、誘發因子、外用治療與長期控制。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "西醫治療", "中醫觀點", "整合照護", "常見問題", "參考來源"]
  },
  {
    title: "濕疹",
    slug: "eczema",
    summary: "常見濕疹型態、刺激物、過敏誘因、屏障修復與復發預防。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "治療選項", "皮膚照護計畫", "常見問題", "參考來源"]
  },
  {
    title: "乾癬",
    slug: "psoriasis",
    summary: "免疫介導斑塊、全身性發炎、共病與治療決策重點。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "西醫治療", "生活型態因素", "常見問題", "參考來源"]
  },
  {
    title: "白斑",
    slug: "vitiligo",
    summary: "色素脫失、自體免疫相關性、診斷、治療期待與支持。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "治療選項", "常見問題", "參考來源"]
  },
  {
    title: "青春痘／痤瘡",
    slug: "acne",
    summary: "粉刺、發炎、荷爾蒙、疤痕預防與實證保養策略。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "西醫治療", "皮膚照護", "常見問題", "參考來源"]
  },
  {
    title: "蕁麻疹",
    slug: "urticaria",
    summary: "風疹塊、誘發因子、慢性自發性蕁麻疹、抗組織胺與警訊。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "治療選項", "何時就醫", "常見問題", "參考來源"]
  },
  {
    title: "落髮",
    slug: "hair-loss",
    summary: "掉髮型態、頭皮發炎、營養、荷爾蒙與治療時間軸。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "治療選項", "常見問題", "參考來源"]
  },
  {
    title: "過敏性鼻炎",
    slug: "allergic-rhinitis",
    summary: "打噴嚏、鼻塞、過敏原、免疫反應、藥物與環境控制。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "西醫治療", "生活調整", "常見問題", "參考來源"]
  },
  {
    title: "氣喘",
    slug: "asthma",
    summary: "呼吸道發炎、誘發因子、吸入器教育、過敏關聯與監測。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "治療選項", "行動計畫", "常見問題", "參考來源"]
  },
  {
    title: "敏感肌",
    slug: "sensitive-skin",
    summary: "刺痛、泛紅、屏障受損、產品選擇與術後照護。",
    sections: ["疾病總覽", "常見症狀", "風險因子", "診斷方式", "皮膚照護", "整合照護", "常見問題", "參考來源"]
  },
];

export const conditionPages = [
  ...coreConditionPages,
  ...kidsConditionPages,
  ...immuneConditionPages,
  ...skinAndAirwayPages,
  ...skinConditionPages
];

// 三大類。featured 顯示在首頁，sections 顯示在疾病衛教頁。
const conditionCategories = [
  {
    title: "兒童成長與健康",
    id: "kids",
    featured: ["short-stature", "precocious-puberty", "childhood-overweight", "poor-appetite", "bone-age", "child-allergic-rhinitis"],
    sections: [
      {
        title: "成長與發育",
        slugs: ["short-stature", "bone-age", "precocious-puberty", "puberty-growth-care", "childhood-overweight", "poor-appetite"]
      },
      {
        title: "過敏、呼吸道與發燒",
        slugs: ["child-atopic-dermatitis", "child-allergic-rhinitis", "child-asthma", "recurrent-colds", "child-snoring", "child-fever"]
      },
      {
        title: "腸胃、尿床與抽動",
        slugs: ["child-constipation", "child-abdominal-pain", "bedwetting", "tics-tourette"]
      },
      { title: "居家照顧", slugs: ["pediatric-tuina"] }
    ]
  },
  {
    title: "免疫與過敏",
    id: "immune",
    featured: ["sjogrens-disease", "rheumatoid-arthritis", "allergic-rhinitis", "asthma", "lupus", "ankylosing-spondylitis"],
    sections: [
      {
        title: "自體免疫",
        slugs: ["sjogrens-disease", "rheumatoid-arthritis", "lupus", "ankylosing-spondylitis", "autoimmune-thyroid"]
      },
      { title: "過敏與呼吸道", slugs: ["allergic-rhinitis", "asthma", "sinusitis", "food-allergy"] }
    ]
  },
  {
    title: "皮膚",
    id: "skin",
    featured: ["atopic-dermatitis", "eczema", "acne", "psoriasis", "urticaria", "hand-eczema"],
    sections: [
      {
        title: "濕疹與過敏",
        slugs: ["atopic-dermatitis", "eczema", "hand-eczema", "seborrheic-dermatitis", "urticaria", "sensitive-skin"]
      },
      {
        title: "臉部、頭髮與其他皮膚病",
        slugs: ["acne", "rosacea", "melasma", "psoriasis", "vitiligo", "hair-loss", "shingles"]
      }
    ]
  }
];

export const conditionGroups = conditionCategories.map((category) => ({
  ...category,
  slugs: category.sections.flatMap((section) => section.slugs)
}));

const skinAndAirwayContent = {
  eczema: {
    publicTitle: "濕疹反覆發作，不一定只是過敏：先分清刺激、屏障與發炎",
    subtitle:
      "濕疹是一群會造成紅、癢、乾、脫屑或滲液的皮膚發炎狀態。想要改善，重點不是一直換保養品，而是找出刺激來源、修復屏障，並在發作時控制發炎。",
    evidenceLevel: "皮膚科教科書 + AAD 異位性皮膚炎指引 + 接觸性皮膚炎與濕疹綜述",
    keyPoints: [
      "濕疹不是單一疾病，常見類型包含異位性皮膚炎、刺激性接觸皮膚炎、過敏性接觸皮膚炎、脂漏性皮膚炎與汗皰疹等。",
      "反覆濕疹常與皮膚屏障受損、清潔過度、香精防腐劑、金屬、職業接觸、汗水與摩擦有關。",
      "保濕與溫和清潔是基礎；發作時可能需要外用抗發炎藥物，不應只靠止癢或一直更換保養品。",
      "若懷疑過敏性接觸皮膚炎，可由醫師評估貼布測試，而不是只做抽血過敏原檢查。",
      "若出現滲液、黃痂、疼痛、快速擴散或反覆感染，需要回診排除感染與其他皮膚病。"
    ],
    articleSections: [
      {
        heading: "濕疹是一種表現，不是只有一個原因",
        body:
          "民眾常把紅、癢、脫皮都叫濕疹，但醫師會進一步判斷它是異位性、接觸性、脂漏性、汗皰疹或其他發炎性皮膚病。不同原因會影響治療方向：有些要避開刺激物，有些需要規律抗發炎，有些則要考慮黴菌、細菌感染或其他診斷。"
      },
      {
        heading: "先檢查生活中的刺激：洗、擦、碰、流汗",
        body:
          "過度清潔、熱水、磨砂、香精、精油、染髮劑、金屬飾品、手套、清潔劑、酒精乾洗手與長時間悶汗，都可能讓皮膚屏障更脆弱。手部濕疹、眼皮濕疹或反覆局部發作時，尤其要回頭看接觸史。"
      },
      {
        heading: "保濕是地基，藥物是發作期的滅火器",
        body:
          "保濕不是保養而已，而是降低乾裂、刺痛與搔癢的重要基礎。發作時若已經紅腫、滲液或癢到睡不好，單靠乳液通常不夠，需要由醫師依部位與嚴重度選擇外用類固醇或非類固醇抗發炎藥物。"
      },
      {
        heading: "一直復發時，可能需要找出真正的過敏或刺激來源",
        body:
          "若濕疹總是在同一部位反覆，例如眼皮、嘴周、手指、頸部或耳後，可能與接觸性過敏有關。貼布測試可協助找出常見接觸過敏原，例如鎳、香精、防腐劑、染髮成分或橡膠相關物質。"
      }
    ],
    faqs: [
      {
        question: "濕疹可以擦凡士林嗎？",
        answer:
          "凡士林可作為封閉性保濕，對乾裂與屏障修復有幫助，但若已經明顯感染、滲液或悶住後更癢，需要先讓醫師評估。"
      },
      {
        question: "濕疹是不是代表我免疫力很差？",
        answer:
          "不一定。濕疹多半是屏障、發炎與外界刺激交互作用，不等於免疫力差。真正重要的是找出誘因並控制發炎。"
      },
      {
        question: "一直換保養品會比較好嗎？",
        answer:
          "不建議。頻繁更換產品反而增加刺激和接觸過敏機會。發作期應使用成分單純、低刺激的產品，並暫停非必要活性成分。"
      }
    ],
    references: [
      {
        label: "美國皮膚科醫學會 AAD：異位性皮膚炎臨床指引與濕疹相關照護架構。",
        url: "https://www.aad.org/member/clinical-quality/guidelines/atopic-dermatitis"
      },
      {
        label: "Bolognia Dermatology 第 5 版：濕疹與接觸性皮膚炎章節。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      },
      {
        label: "Fitzpatrick's Dermatology 第 9/10 版：濕疹性皮膚炎與鑑別診斷。",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      }
    ]
  },
  psoriasis: {
    publicTitle: "乾癬不是傳染病：皮膚斑塊背後，是免疫發炎需要長期管理",
    subtitle:
      "乾癬常見為界線清楚、會脫屑的紅色斑塊，但它不只是皮膚表面問題，也可能和關節、代謝與心血管風險相關。治療重點是依嚴重度、部位與共病選擇長期策略。",
    evidenceLevel: "AAD-NPF 乾癬指引 + 皮膚科教科書 + 同儕審查期刊綜述",
    keyPoints: [
      "乾癬不是傳染病，不會因接觸皮屑而傳染給家人。",
      "常見部位包含頭皮、手肘、膝蓋、下背、指甲，也可能影響外陰或皺摺處。",
      "關節疼痛、晨僵、指甲變形或香腸指要注意乾癬性關節炎，需及早評估。",
      "治療選項包含外用藥、光照治療、傳統全身藥物、生物製劑與小分子標靶藥物。",
      "肥胖、抽菸、酒精、壓力與感染可能影響發作與治療反應。"
    ],
    articleSections: [
      {
        heading: "乾癬不是髒，也不是感染",
        body:
          "乾癬是一種免疫相關的慢性發炎性皮膚病。皮膚細胞更新速度加快，形成紅色斑塊與銀白色脫屑。它會反覆波動，但不是細菌或黴菌傳染，家人同住、握手或接觸皮屑不會被傳染。"
      },
      {
        heading: "不只皮膚：關節與共病也要一起看",
        body:
          "部分乾癬患者會合併乾癬性關節炎，出現關節腫痛、晨僵、腳跟痛、手指腳趾腫脹或指甲凹洞。乾癬也與代謝症候群、心血管風險、脂肪肝與情緒困擾有關，因此治療不只是讓皮膚看起來好一點。"
      },
      {
        heading: "治療要看嚴重度、位置與生活影響",
        body:
          "輕度局部乾癬常以外用類固醇、維生素 D 類似物、角質調節與保濕為主。若面積較大、頭皮或指甲嚴重、影響生活品質，或外用治療控制不佳，可能需要光照治療、口服藥、生物製劑或小分子藥物。"
      },
      {
        heading: "不要自行停藥，也不要只靠偏方",
        body:
          "乾癬治療常需要長期規劃。自行停藥、過度摩擦去屑或使用來路不明藥膏，可能導致反彈、刺激或副作用。可以搭配中醫調理和生活調整，同時保留皮膚科的診斷與追蹤。"
      }
    ],
    faqs: [
      {
        question: "乾癬會傳染嗎？",
        answer:
          "不會。乾癬是免疫發炎相關疾病，不是感染病。接觸皮屑、共用空間或握手不會傳染。"
      },
      {
        question: "乾癬可以根治嗎？",
        answer:
          "目前多以長期控制為目標。治療可以大幅改善皮膚、降低發作與生活影響，但仍需要依病情調整。"
      },
      {
        question: "關節痛跟乾癬有關嗎？",
        answer:
          "可能有關。若有晨僵、腫痛、指甲變形或腳跟痛，應告訴醫師，必要時轉介風濕免疫科評估。"
      }
    ],
    references: [
      {
        label: "美國皮膚科醫學會 AAD：乾癬臨床指引頁，包含外用、光照、全身性與生物製劑治療。",
        url: "https://www.aad.org/member/clinical-quality/guidelines/psoriasis"
      },
      {
        label: "National Psoriasis Foundation：乾癬與乾癬性關節炎照護指引與病人教育資源。",
        url: "https://www.psoriasis.org/guidelines/"
      },
      {
        label: "Bolognia Dermatology 第 5 版：Psoriasis 章節，臨床表現、共病與治療架構。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      }
    ]
  },
  "atopic-dermatitis": {
    publicTitle: "異位性皮膚炎一直復發？先修復皮膚屏障，再談控制發炎",
    subtitle:
      "異位性皮膚炎不是單純皮膚太乾，也不是只靠擦強效藥就能長期穩定。它牽涉皮膚屏障、免疫發炎、搔癢循環、環境刺激與規律照護。",
    evidenceLevel: "國際臨床指引 + 皮膚科教科書 + 同儕審查期刊綜述",
    keyPoints: [
      "核心問題之一是皮膚屏障功能不穩定，保濕與刺激物管理不是輔助，而是長期控制的基礎。",
      "發作期需要控制發炎與搔癢；穩定期則要維持屏障、減少誘發因子，並避免反覆抓搔造成惡性循環。",
      "外用類固醇、外用鈣調神經磷酸酶抑制劑、PDE-4 抑制劑、JAK 抑制劑、光照治療與生物製劑各有適應症與風險，需要依嚴重度與年齡評估。",
      "食物、塵蟎、壓力、睡眠、汗水、清潔產品都可能影響症狀，但不應在沒有明確證據下過度忌口或自行停藥。",
      "若反覆感染、睡眠受影響、全身面積大、一般外用治療效果不佳，應由皮膚科或過敏免疫相關專業評估。"
    ],
    articleSections: [
      {
        heading: "為什麼異位性皮膚炎會一直反覆？",
        body:
          "異位性皮膚炎是一種慢性、反覆發作的發炎性皮膚病。常見表現包括乾燥、紅疹、搔癢、脫屑、滲液或苔蘚化。許多患者會覺得「擦藥好了又復發」，原因通常不是單一因素，而是皮膚屏障脆弱、免疫發炎反應偏高、外界刺激與抓癢循環彼此加成。"
      },
      {
        heading: "第一步不是追求最強的藥，而是穩住皮膚屏障",
        body:
          "國際指引普遍強調保濕、溫和清潔、避免刺激物與規律外用治療。保濕可以降低乾燥與刺激感，也有助於減少復發頻率。民眾常忽略的是：保濕不是只有癢的時候才擦，而是穩定期也要持續做。"
      },
      {
        heading: "發作期要控制發炎，穩定期要預防復燃",
        body:
          "發作時，醫師可能依部位、年齡與嚴重度選擇外用類固醇或非類固醇抗發炎藥物。臉部、眼周、皺摺處與兒童使用藥物時更需要個別評估。對中重度或反覆控制不佳的患者，可能需要光照治療、全身性免疫調節藥物、生物製劑或 JAK 抑制劑。"
      },
      {
        heading: "食物過敏與異位性皮膚炎：不要自己過度忌口",
        body:
          "部分患者同時有食物過敏，但異位性皮膚炎不等於一定是食物造成。沒有明確病史或檢查支持時，過度忌口可能造成營養不均，尤其兒童更要小心。若懷疑食物誘發，應由醫師評估病史、檢查與必要的排除或挑戰測試。"
      },
      {
        heading: "中西醫怎麼一起照顧",
        body:
          "西醫負責診斷和控制發炎；中醫會看紅熱、濕、乾燥和體質，一起調整睡眠、壓力、腸胃和生活作息。兩邊一起進行時，請告訴醫師正在用的藥，留意藥物交互作用；懷孕、哺乳、兒童或肝腎功能不好的人，要更仔細評估。異位性皮膚炎需要長期照顧，沒有任何治療可以保證根治。"
      }
    ],
    faqs: [
      {
        question: "異位性皮膚炎會不會根治？",
        answer:
          "很多患者會隨年齡改善，但它通常被視為慢性、容易反覆的疾病。治療目標是降低發作頻率、改善睡眠與生活品質、減少感染與長期皮膚變厚。"
      },
      {
        question: "類固醇是不是一定不能擦？",
        answer:
          "不是。外用類固醇是發作期常用且有效的抗發炎治療，但要依部位、強度、時間與年齡正確使用。害怕類固醇而完全不用，反而可能讓發炎持續惡化。"
      },
      {
        question: "保濕乳液要怎麼選？",
        answer:
          "原則是成分單純、低刺激、無香精或少香精，質地能維持足夠保濕。洗澡後與皮膚仍微濕時使用，通常比乾了很久才擦更有幫助。"
      },
      {
        question: "什麼情況應該回診？",
        answer:
          "若出現滲液、黃痂、疼痛、發燒、睡眠嚴重受影響、大片發炎、眼周症狀，或規律治療仍無法控制，應回診評估感染、治療強度與其他診斷可能。"
      }
    ],
    references: [
      {
        label:
          "美國皮膚科醫學會 AAD：異位性皮膚炎臨床指引頁，包含外用、全身性治療、光照治療與共病指引連結。",
        url: "https://www.aad.org/member/clinical-quality/guidelines/atopic-dermatitis"
      },
      {
        label:
          "Eichenfield LF 等，成人異位性皮膚炎外用治療照護指引，Journal of the American Academy of Dermatology，2023。",
        url: "https://www.jaad.org/article/S0190-9622(23)00004-X/fulltext"
      },
      {
        label:
          "Davis DMR 等，成人異位性皮膚炎光照治療與全身性治療照護指引，Journal of the American Academy of Dermatology，2024。",
        url: "https://www.jaad.org/article/S0190-9622(23)02878-5/fulltext"
      },
      {
        label:
          "Fitzpatrick's Dermatology 第 9/10 版：異位性皮膚炎章節，臨床表現、屏障功能異常與鑑別診斷。",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      },
      {
        label:
          "Bolognia Dermatology 第 5 版：異位性皮膚炎章節，流行病學、致病機轉與治療架構。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      }
    ]
  },
  acne: {
    publicTitle: "青春痘不是只因為沒洗乾淨：粉刺、發炎、荷爾蒙與疤痕預防",
    subtitle:
      "痤瘡是一種毛囊皮脂腺單位的慢性發炎疾病，牽涉角質阻塞、皮脂分泌、Cutibacterium acnes、免疫發炎與荷爾蒙影響。治療重點不是把臉洗到乾，而是依型態與嚴重度選擇正確組合。",
    evidenceLevel: "AAD 2024 臨床指引 + 皮膚科教科書 + 同儕審查期刊綜述",
    keyPoints: [
      "青春痘不是髒造成的，過度清潔或磨砂反而可能刺激皮膚、讓屏障更不穩。",
      "粉刺型、發炎型、結節囊腫型痤瘡治療策略不同，越早控制發炎，越能降低色素沉澱與疤痕風險。",
      "常見外用治療包含 benzoyl peroxide、外用 retinoid、azelaic acid、salicylic acid、外用抗生素與 clascoterone；通常需要數週到數月才看得到穩定改善。",
      "口服抗生素不應無限制長期使用，國際指引建議限制療程，並搭配 benzoyl peroxide 與外用治療以降低抗藥性風險。",
      "女性成人痘常與荷爾蒙有關，可由醫師評估複方口服避孕藥或 spironolactone；嚴重結節囊腫、疤痕風險高或反覆治療失敗者可評估 isotretinoin。"
    ],
    articleSections: [
      {
        heading: "青春痘不是清潔不夠，而是毛囊皮脂腺發炎",
        body:
          "痤瘡常被誤會是臉沒洗乾淨，但真正機轉包括毛囊角化異常、皮脂分泌增加、Cutibacterium acnes 增生與免疫發炎反應。這也是為什麼只靠洗臉通常無法治好痘痘；治療需要針對粉刺、發炎、皮脂與細菌環境做組合管理。"
      },
      {
        heading: "先分型：粉刺、紅腫膿皰、結節囊腫不是同一件事",
        body:
          "如果主要是黑頭、白頭粉刺，外用 retinoid、azelaic acid、salicylic acid 等角質調節策略常是重點。若有紅腫、膿皰，可能需要 benzoyl peroxide、外用抗生素或短期口服抗生素搭配。若出現深層疼痛結節、囊腫或疤痕，應及早就醫評估更積極治療。"
      },
      {
        heading: "外用藥需要時間，不是擦兩天沒效就換",
        body:
          "許多痤瘡外用藥一開始可能刺激、乾燥或脫屑，但只要使用方式正確，通常需要 6 到 12 週才較能評估效果。使用 retinoid 時可從低頻率開始，搭配保濕與防曬，以提高耐受度。"
      },
      {
        heading: "抗生素不是越久越好",
        body:
          "口服抗生素對中重度發炎型痤瘡有角色，但不應長期單獨使用。AAD 指引強調限制 systemic antibiotic 使用，並搭配 benzoyl peroxide 與其他外用治療，以改善療效並降低抗藥性。"
      },
      {
        heading: "成人女性痘、月經前惡化與荷爾蒙治療",
        body:
          "下巴、下顎線反覆發作、月經前惡化或成人才開始明顯長痘時，可考慮荷爾蒙因素。複方口服避孕藥與 spironolactone 在合適對象中可作為治療選項，但需評估禁忌症、懷孕計畫、血壓、藥物交互作用與個人風險。"
      },
      {
        heading: "疤痕風險高時，不要只等保養品慢慢改善",
        body:
          "凹洞疤痕一旦形成，治療成本與時間都會增加。若痘痘深、痛、反覆結節囊腫、家族疤痕傾向或已出現凹陷，應提早就醫。Isotretinoin 是嚴重或難治型痤瘡的重要選項，但需嚴格評估懷孕風險、肝功能、血脂與副作用監測。"
      }
    ],
    faqs: [
      {
        question: "青春痘可以靠洗臉洗好嗎？",
        answer:
          "通常不行。清潔可以減少油脂與髒污，但痤瘡的核心包含毛囊角化、皮脂、細菌環境與發炎。過度清潔、刷洗或去角質可能讓皮膚更刺激。"
      },
      {
        question: "擠痘痘會比較快好嗎？",
        answer:
          "自行擠壓可能增加發炎、感染、色素沉澱與疤痕風險。若有大型囊腫或疼痛結節，應由醫師評估是否需要局部注射、口服藥或其他治療。"
      },
      {
        question: "痘痘藥擦了變乾、脫皮，是不是過敏？",
        answer:
          "不一定。外用 retinoid 或 benzoyl peroxide 常見乾燥、刺痛、脫屑。可調整使用頻率、用量、保濕與防曬；若紅腫灼熱明顯或起水泡，則應停用並回診。"
      },
      {
        question: "口服 A 酸是不是很可怕？",
        answer:
          "Isotretinoin 對嚴重、疤痕風險高或難治型痤瘡很重要，但需要醫師評估與監測。最重要的是懷孕禁忌、肝功能、血脂、皮膚黏膜乾燥與其他副作用管理。"
      }
    ],
    references: [
      {
        label:
          "美國皮膚科醫學會 AAD：痤瘡臨床指引頁，包含 2024 年 JAAD 指引重點。",
        url: "https://www.aad.org/member/clinical-quality/guidelines/acne"
      },
      {
        label:
          "Reynolds RV 等，尋常性痤瘡照護指引，Journal of the American Academy of Dermatology，2024。",
        url: "https://www.jaad.org/article/S0190-9622(23)03389-3/fulltext"
      },
      {
        label:
          "Zaenglein AL 等，尋常性痤瘡照護指引，Journal of the American Academy of Dermatology，2016。",
        url: "https://www.jaad.org/article/S0190-9622(15)02614-6/fulltext"
      },
      {
        label:
          "Bolognia Dermatology 第 5 版：尋常性痤瘡章節，致病機轉、臨床型態與治療策略。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      },
      {
        label:
          "Fitzpatrick's Dermatology 第 9/10 版：尋常性痤瘡章節，毛囊阻塞、發炎與全身性治療架構。",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      }
    ]
  },
  vitiligo: {
    publicTitle: "白斑不是皮膚沒洗乾淨：色素流失、免疫與治療期待一次看懂",
    subtitle:
      "白斑是黑色素細胞功能受影響或消失造成的色素脫失。它不會傳染，但可能影響外觀、自信與生活品質；治療重點是穩定病情、促進復色並設定合理期待。",
    evidenceLevel: "皮膚科教科書 + 國際白斑治療綜述 + 同儕審查期刊",
    keyPoints: [
      "白斑不會傳染，也不是清潔不足或皮膚髒造成。",
      "常見表現是邊界較清楚的白色斑塊，可能出現在臉、手、關節、嘴唇周圍或摩擦處。",
      "白斑和自體免疫相關，部分患者需評估甲狀腺或其他自體免疫疾病線索。",
      "治療包含外用抗發炎藥物、光照治療、局部 JAK 抑制劑、手術移植等，需依型態與穩定度評估。",
      "防曬很重要，因為白斑區缺乏黑色素保護，較容易曬傷且色差會更明顯。"
    ],
    articleSections: [
      {
        heading: "白斑不是感染，也不是髒",
        body:
          "白斑的核心是色素細胞受到免疫或其他因素影響，導致皮膚出現白色斑塊。它不會因接觸而傳染，也不是因為洗不乾淨。真正需要注意的是病灶是否擴大、是否快速增加，以及是否影響眼周、嘴唇、手腳等部位。"
      },
      {
        heading: "治療目標不是一夜變回來，而是穩定與復色",
        body:
          "白斑復色通常需要時間，常以數月為單位觀察。臉部和軀幹有時反應較好，手指、腳趾、嘴唇等末端部位治療較困難。若白斑仍快速擴散，醫師會先考慮穩定病情，再討論復色策略。"
      },
      {
        heading: "光照治療與外用藥各有角色",
        body:
          "常見治療包含外用類固醇、外用鈣調神經磷酸酶抑制劑、窄波 UVB 光照治療，以及特定情境下的局部 JAK 抑制劑。治療選擇需考量年齡、部位、面積、病程與副作用風險。"
      },
      {
        heading: "心理壓力也需要被看見",
        body:
          "白斑本身不會危及生命，但外觀變化可能帶來焦慮、社交壓力或自我形象困擾。衛教、遮瑕、防曬、同儕支持與穩定追蹤，都是照護的一部分。"
      }
    ],
    faqs: [
      {
        question: "白斑會傳染給家人嗎？",
        answer: "不會。白斑不是感染症，不會因接觸、共用毛巾或同住而傳染。"
      },
      {
        question: "白斑一定會越來越多嗎？",
        answer:
          "不一定。有些人穩定多年，有些人會階段性擴大。若短期快速增加，應及早就醫評估活動度與治療策略。"
      },
      {
        question: "白斑需要防曬嗎？",
        answer:
          "需要。白斑區較容易曬傷，周圍皮膚曬黑後也會讓色差更明顯。防曬是日常照護的重要部分。"
      }
    ],
    references: [
      {
        label: "Bolognia Dermatology 第 5 版：Vitiligo 章節，分類、臨床表現與治療。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      },
      {
        label: "Fitzpatrick's Dermatology 第 9/10 版：白斑與色素脫失疾病章節。",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      },
      {
        label: "British Journal of Dermatology：英國皮膚科醫學會白斑管理指引與治療討論。",
        url: "https://academic.oup.com/bjd"
      }
    ]
  },
  urticaria: {
    publicTitle: "蕁麻疹一塊一塊冒出來：先分急性、慢性，再找警訊",
    subtitle:
      "蕁麻疹常表現為會癢、會移動、通常 24 小時內消退的風疹塊。多數急性蕁麻疹會自行緩解；若反覆超過 6 週，需評估慢性蕁麻疹與治療階梯。",
    evidenceLevel: "EAACI/GA2LEN/EuroGuiDerm/APAAACI 國際指引 + 過敏免疫綜述",
    keyPoints: [
      "蕁麻疹的單一疹塊通常 24 小時內會退，退了又在別處出現是常見特徵。",
      "急性蕁麻疹常和感染、藥物、食物或不明誘因有關；慢性蕁麻疹不一定找得到單一過敏原。",
      "慢性自發性蕁麻疹超過 6 週，重點是控制症狀與排除警訊，不是無止境做過敏原檢查。",
      "第二代抗組織胺是常見第一線治療，劑量調整需由醫師評估。",
      "若合併呼吸困難、喉嚨緊、暈眩、血壓下降或嘴唇舌頭腫，需緊急就醫。"
    ],
    articleSections: [
      {
        heading: "蕁麻疹的重點：會癢、會腫、會跑來跑去",
        body:
          "典型蕁麻疹像蚊子咬一樣鼓起來，可能一片片融合，常伴隨明顯搔癢。單一疹塊多在 24 小時內消退，但新的疹塊可能在其他地方出現。若同一塊持續超過 24 到 48 小時、疼痛、瘀青或留下色素，需考慮其他診斷。"
      },
      {
        heading: "慢性蕁麻疹不等於一直吃錯食物",
        body:
          "很多慢性蕁麻疹患者會以為一定是食物過敏，但慢性自發性蕁麻疹常找不到單一外在過敏原，可能和肥大細胞活化、自體免疫機轉或感染後免疫變化有關。過度忌口不一定有幫助，反而可能造成營養與生活壓力。"
      },
      {
        heading: "抗組織胺不是只在癢時救急",
        body:
          "第二代抗組織胺常作為治療基礎。慢性蕁麻疹有時需要規律使用，而不是等大爆發才吃。若控制不佳，醫師可能依指引調整劑量或評估其他治療，例如 omalizumab。"
      },
      {
        heading: "什麼時候不是普通蕁麻疹？",
        body:
          "若出現呼吸困難、喘鳴、喉嚨緊、聲音沙啞、暈眩、嘔吐、血壓下降，可能是嚴重過敏反應，需要急診處理。若皮疹疼痛、固定不退或伴隨發燒關節痛，也應回診排除血管炎或其他疾病。"
      }
    ],
    faqs: [
      {
        question: "蕁麻疹一定要驗過敏原嗎？",
        answer:
          "不一定。急性且有明確誘因時可依病史判斷；慢性蕁麻疹常不需要全面過敏原篩檢，應由醫師決定檢查方向。"
      },
      {
        question: "抗組織胺會不會傷身？",
        answer:
          "第二代抗組織胺通常較不嗜睡且安全性較好，但仍要依年齡、肝腎功能、懷孕哺乳與其他藥物評估。"
      },
      {
        question: "蕁麻疹超過 6 週代表很嚴重嗎？",
        answer:
          "代表進入慢性蕁麻疹定義，不一定危險，但需要規律治療與追蹤，避免反覆發作影響睡眠與生活。"
      }
    ],
    references: [
      {
        label: "EAACI/GA2LEN/EuroGuiDerm/APAAACI：蕁麻疹定義、分類、診斷與治療國際指引。",
        url: "https://doi.org/10.1111/all.15090"
      },
      {
        label: "Bolognia Dermatology 第 5 版：Urticaria and angioedema 章節。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      },
      {
        label: "Fitzpatrick's Dermatology 第 9/10 版：蕁麻疹、血管性水腫與鑑別診斷。",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      }
    ]
  },
  "hair-loss": {
    publicTitle: "掉髮突然變多？先看型態，再談生髮水或抽血",
    subtitle:
      "落髮原因很多，包含雄性禿、休止期落髮、圓形禿、頭皮發炎、缺鐵、甲狀腺、產後與藥物影響。治療前先分型，才不會錯過真正原因。",
    evidenceLevel: "皮膚科教科書 + AAD 落髮衛教 + 同儕審查綜述",
    keyPoints: [
      "掉髮要先分型：整頭變稀、髮線後退、圓形斑禿、局部斷髮或頭皮紅癢脫屑代表不同方向。",
      "雄性禿常是漸進式，休止期落髮常在壓力、感染、手術、快速減重或產後 2 到 3 個月後出現。",
      "圓形禿屬於自體免疫相關落髮，可能突然出現一塊或多塊圓形掉髮。",
      "頭皮疼痛、紅腫、膿疱、結痂或疤痕性落髮需要盡早就醫，避免永久毛囊受損。",
      "生髮治療通常需要數月評估，不應期待一兩週就明顯長回來。"
    ],
    articleSections: [
      {
        heading: "先不要急著買生髮產品，先看掉髮型態",
        body:
          "落髮不是只有一種原因。髮線後退、頭頂變稀常見於雄性禿；洗頭梳頭大量掉髮可能是休止期落髮；突然一塊圓形光滑掉髮要考慮圓形禿；若合併頭皮紅、痛、癢、膿疱或結痂，可能是發炎或感染。"
      },
      {
        heading: "休止期落髮常有時間差",
        body:
          "高燒感染、重大壓力、手術、快速減重、產後、缺鐵或藥物影響，可能讓大量毛髮進入休止期，通常在事件後數週到數月才明顯掉髮。這類落髮常讓人焦慮，但找出誘因與恢復身體狀態很重要。"
      },
      {
        heading: "雄性禿要早期管理，圓形禿要評估活動度",
        body:
          "雄性禿與遺傳、荷爾蒙敏感性相關，治療可能包含外用 minoxidil、口服藥物或其他輔助治療。圓形禿則是免疫相關，局部注射、外用治療或較新型全身治療需依範圍與嚴重度評估。"
      },
      {
        heading: "什麼情況需要盡快看醫師？",
        body:
          "若掉髮區皮膚發亮萎縮、毛孔消失、頭皮疼痛灼熱、膿疱結痂、快速擴大，或合併眉毛睫毛掉落，應盡早看診。疤痕性落髮若拖太久，毛囊可能永久受損。"
      }
    ],
    faqs: [
      {
        question: "每天掉幾根頭髮算正常？",
        answer:
          "一般每天掉數十到約百根頭髮可屬正常範圍，但比數字更重要的是是否突然大量增加、髮量變薄或局部出現空洞。"
      },
      {
        question: "生髮水擦多久才知道有沒有效？",
        answer:
          "多數治療需要至少 3 到 6 個月觀察，且初期可能有換髮期掉髮增加。應依診斷與醫師建議追蹤。"
      },
      {
        question: "落髮一定要抽血嗎？",
        answer:
          "不一定。若懷疑缺鐵、甲狀腺、荷爾蒙、營養或自體免疫問題，醫師才會依病史與檢查安排抽血。"
      }
    ],
    references: [
      {
        label: "美國皮膚科醫學會 AAD：落髮類型與治療衛教資源。",
        url: "https://www.aad.org/public/diseases/hair-loss"
      },
      {
        label: "Bolognia Dermatology 第 5 版：Alopecia 章節，落髮分類與診斷。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      },
      {
        label: "Fitzpatrick's Dermatology 第 9/10 版：毛髮疾病與疤痕性落髮鑑別。",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      }
    ]
  },
  asthma: {
    publicTitle: "氣喘不是喘了才需要管：慢性呼吸道發炎要靠控制，而不是硬撐",
    subtitle:
      "氣喘是一種慢性呼吸道發炎疾病，可能出現喘鳴、胸悶、咳嗽、呼吸困難，常在夜間、運動、感冒或接觸過敏原後惡化。重點是確認診斷、規律控制與急性惡化計畫。",
    evidenceLevel: "GINA 2026 官方報告 + 過敏免疫與呼吸道指引",
    keyPoints: [
      "氣喘症狀會波動，平常沒喘不代表呼吸道沒有發炎或風險。",
      "常見表現包含夜咳、運動後咳嗽、胸悶、喘鳴與反覆感冒後咳很久。",
      "吸入型藥物是氣喘控制核心，正確吸入技巧和規律使用非常重要。",
      "單靠短效支氣管擴張劑救急不是好的長期控制策略，需依醫師評估控制藥物。",
      "若說話困難、嘴唇發紫、呼吸很費力或救急藥效果差，需緊急就醫。"
    ],
    articleSections: [
      {
        heading: "氣喘是呼吸道發炎，不只是支氣管比較敏感",
        body:
          "氣喘的呼吸道容易因過敏原、病毒感染、冷空氣、運動、空污或煙霧刺激而收縮與發炎。症狀可能時好時壞，因此需要用症狀、誘發因子、肺功能與治療反應一起評估。"
      },
      {
        heading: "夜咳、運動後咳，也可能是氣喘線索",
        body:
          "不是每個氣喘患者都會明顯喘鳴。有些人主要是夜間咳嗽、運動後咳嗽、胸悶或感冒後咳嗽拖很久。若反覆出現這些狀況，尤其合併過敏性鼻炎或異位性體質，應評估氣喘可能。"
      },
      {
        heading: "吸入器技巧比你想像中重要",
        body:
          "吸入藥物如果使用方式不對，藥物可能停在口咽而不是進入下呼吸道。不同吸入器有不同吸氣速度、按壓時機與清潔方式，回診時可以請醫療人員確認使用技巧。"
      },
      {
        heading: "需要一份急性惡化行動計畫",
        body:
          "氣喘控制不只是平常吃藥或噴藥，也要知道惡化時怎麼辦：何時增加藥物、何時聯絡醫師、何時急診。若救急藥需求變頻繁，代表控制可能不足。"
      }
    ],
    faqs: [
      {
        question: "氣喘好了可以自己停藥嗎？",
        answer:
          "不建議自行停藥。症狀改善後是否降階治療，應由醫師依控制狀態、惡化風險與肺功能評估。"
      },
      {
        question: "吸入型類固醇很可怕嗎？",
        answer:
          "吸入型類固醇是氣喘控制的重要藥物，局部作用為主。正確劑量與漱口可降低副作用，風險需與氣喘失控風險一起評估。"
      },
      {
        question: "氣喘可以運動嗎？",
        answer:
          "多數患者在控制良好下可以運動。若運動常誘發咳嗽或喘，需要調整控制與暖身策略，而不是完全不動。"
      }
    ],
    references: [
      {
        label: "GINA 2026 Reports：全球氣喘管理與預防策略、重症氣喘指引與摘要資源。",
        url: "https://ginasthma.org/reports/"
      },
      {
        label: "ARIA：過敏性鼻炎與氣喘共病照護路徑。",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7066682/"
      },
      {
        label: "National Heart, Lung, and Blood Institute：氣喘診斷、監測與治療資源。",
        url: "https://www.nhlbi.nih.gov/health/asthma"
      }
    ]
  },
  "sensitive-skin": {
    publicTitle: "敏感肌不是一種膚質標籤：刺、癢、泛紅，先讓屏障安靜下來",
    subtitle:
      "敏感肌常表現為刺痛、灼熱、緊繃、癢或泛紅，但原因可能是屏障受損、玫瑰斑、接觸性皮膚炎、過度保養或術後恢復。照護重點是減少刺激、簡化保養並排除真正疾病。",
    evidenceLevel: "皮膚科教科書 + 敏感肌國際共識綜述 + AAD 皮膚照護資源",
    keyPoints: [
      "敏感肌是一組症狀描述，不等於單一診斷。",
      "常見感受包含刺痛、灼熱、緊繃、癢、泛紅，外觀看起來可能不一定很嚴重。",
      "過度去角質、酸類疊加、香精、酒精、熱水、摩擦與術後恢復期都可能讓屏障更不穩。",
      "照護原則是簡化流程：溫和清潔、保濕、防曬，暫停非必要活性成分。",
      "若反覆紅腫、丘疹膿疱、血管擴張或眼睛不適，需評估玫瑰斑或其他皮膚病。"
    ],
    articleSections: [
      {
        heading: "敏感肌不只是『皮膚比較薄』",
        body:
          "敏感肌常是神經感受、皮膚屏障、血管反應與外界刺激共同作用。有人外觀看起來只是微紅，卻覺得刺痛灼熱；也有人其實是玫瑰斑、接觸性皮膚炎或脂漏性皮膚炎，需要診斷而不是一直換保養品。"
      },
      {
        heading: "先把保養流程減到最少",
        body:
          "發作期建議暫停酸類、A 醇、美白精華、去角質、香氛產品與來路不明藥膏。保留溫和清潔、簡單保濕與防曬，讓皮膚先穩定，再一樣一樣重新導入。"
      },
      {
        heading: "術後或醫美後更要避免急著加料",
        body:
          "雷射、換膚、微針或其他治療後，皮膚短期內屏障較脆弱。此時不適合急著追求美白、抗老或強效酸類，應依醫師指示修復、防曬與觀察紅腫熱痛變化。"
      },
      {
        heading: "一直泛紅刺痛，要排除玫瑰斑與接觸性皮膚炎",
        body:
          "若臉部反覆潮紅、血管明顯、丘疹膿疱、眼睛乾澀刺激，可能是玫瑰斑。若特定產品一用就癢紅，或眼皮嘴周反覆，可能是接觸性皮膚炎。這些情況需要醫師判斷。"
      }
    ],
    faqs: [
      {
        question: "敏感肌可以刷酸嗎？",
        answer:
          "發作期不建議。穩定後若要使用酸類，應低濃度、低頻率、一次只加一種，並觀察刺激反應。"
      },
      {
        question: "天然保養品一定比較安全嗎？",
        answer:
          "不一定。精油、植物萃取與香精都可能刺激或造成接觸過敏。敏感時應以成分單純、低刺激為優先。"
      },
      {
        question: "泛紅是不是皮膚屏障壞掉？",
        answer:
          "可能是屏障受損，也可能是玫瑰斑、脂漏性皮膚炎、接觸性皮膚炎或其他問題。反覆或明顯泛紅建議看診。"
      }
    ],
    references: [
      {
        label: "美國皮膚科醫學會 AAD：乾燥與敏感皮膚日常照護建議。",
        url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief"
      },
      {
        label: "Bolognia Dermatology 第 5 版：敏感、刺激與接觸性皮膚炎相關章節。",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      },
      {
        label: "Fitzpatrick's Dermatology 第 9/10 版：皮膚屏障、刺激性皮膚炎與鑑別診斷。",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      }
    ]
  }
};

export const medicalConditionContent = {
  ...skinAndAirwayContent,
  ...coreTopicContent,
  ...kidsTopicContent,
  ...immuneSkinContent
};

// youtubeId 填入後，影音頁會自動改為可播放。
export const videoTopics: { title: string; group: string; youtubeId?: string }[] = [
  { title: "藥膏擦了就好，停了又癢？", group: "皮膚" },
  { title: "類固醇藥膏，會把皮膚擦薄嗎？", group: "皮膚" },
  { title: "有異膚，牛奶、雞蛋、海鮮，通通不能吃？", group: "皮膚" },
  { title: "異膚的人，是不是少洗澡比較好？", group: "皮膚" }
];

export const pillars = [
  {
    title: "皮膚疾病",
    summary: "異位性皮膚炎、乾癬、青春痘、白斑、蕁麻疹與落髮衛教。",
    icon: Stethoscope
  },
  {
    title: "過敏與免疫",
    summary: "過敏性鼻炎、氣喘、乾燥症與類風濕性關節炎。",
    icon: ShieldCheck
  },
  {
    title: "兒童成長",
    summary: "生長曲線、骨齡、體重、食慾與青春期發育。",
    icon: Activity
  },
  {
    title: "整合醫學",
    summary: "實證中醫、中西醫整合照護與臨床證據轉譯。",
    icon: HeartPulse
  },
  {
    title: "生活型態醫學",
    summary: "睡眠、運動、營養、壓力、預防醫學與日常健康習慣。",
    icon: Activity
  },
  {
    title: "醫師筆記",
    summary: "病人常見提問、臨床觀察與最新醫學證據整理。",
    icon: MessageSquareText
  }
];

export const featuredArticles = [
  {
    title: "異位性皮膚炎：先修復屏障，再談進階治療",
    slug: "atopic-dermatitis-barrier-repair",
    category: "皮膚疾病",
    status: "衛教文章",
    readTime: "7 分鐘",
    excerpt: "從皮膚屏障出發，幫助民眾理解搔癢、反覆發作與治療升級前的照護重點。"
  },
  {
    title: "常見的過敏迷思",
    slug: "allergy-myths-patients-ask",
    category: "迷思破解",
    status: "衛教文章",
    readTime: "5 分鐘",
    excerpt: "用短篇證據檢核方式，釐清過敏、免疫、食物誘發與網路常見說法。"
  },
  {
    title: "慢性發炎照護中的實證中醫",
    slug: "evidence-based-tcm-chronic-inflammation",
    category: "整合醫學",
    status: "衛教文章",
    readTime: "9 分鐘",
    excerpt: "中醫和西醫怎麼分工、怎麼一起用藥，照顧皮膚、過敏與免疫的慢性發炎。"
  },
  {
    title: "醫美或治療後的敏感肌照護",
    slug: "sensitive-skin-post-procedure",
    category: "皮膚保健",
    status: "衛教文章",
    readTime: "6 分鐘",
    excerpt: "以屏障優先為核心，安排泛紅、乾燥與重新導入保養品的步驟。"
  },
  {
    title: "睡眠、搔癢與發炎循環",
    slug: "sleep-itch-inflammation",
    category: "生活型態醫學",
    status: "衛教文章",
    readTime: "8 分鐘",
    excerpt: "用民眾聽得懂的方式解釋搔癢抓癢循環，以及睡眠安排為什麼重要。"
  },
  {
    title: "膠原蛋白補充真的有效嗎？",
    slug: "collagen-supplementation-evidence",
    category: "迷思破解",
    status: "衛教文章",
    readTime: "5 分鐘",
    excerpt: "整理膠原蛋白研究能告訴我們什麼，以及目前還不能下定論的地方。"
  }
];

export const articleContent = {
  "atopic-dermatitis-barrier-repair": {
    keyTakeaways: [
      "異位性皮膚炎的長期控制不能只靠發作時擦藥，穩定期的保濕與刺激物管理同樣重要。",
      "皮膚屏障不穩會讓乾燥、搔癢、發炎與抓癢循環互相加重。",
      "若反覆睡不好、感染或外用治療控制不佳，應回診評估治療升級。"
    ],
    sections: [
      {
        heading: "為什麼先談屏障？",
        body:
          "皮膚屏障像是一道保護牆，幫助保留水分、阻隔刺激物與降低外界誘發發炎的機會。異位性皮膚炎患者常有屏障功能不穩，乾燥和搔癢會讓人反覆抓，抓傷後又更容易發炎。"
      },
      {
        heading: "保濕不是保養，是治療計畫的一部分",
        body:
          "規律保濕、溫和清潔、避免香精與刺激性產品，是長期照護的基本功。洗澡後皮膚仍微濕時擦保濕，通常比等到很乾才補擦更有幫助。"
      },
      {
        heading: "什麼時候需要進階治療？",
        body:
          "如果外用藥與照護已規律執行，仍反覆大片發炎、睡眠受影響、感染或生活品質明顯下降，醫師可能評估光照治療、全身性藥物、生物製劑或 JAK 抑制劑。"
      }
    ],
    references: [
      {
        label: "AAD 異位性皮膚炎臨床指引",
        url: "https://www.aad.org/member/clinical-quality/guidelines/atopic-dermatitis"
      },
      {
        label: "Eichenfield LF 等，JAAD 2023 成人異位性皮膚炎外用治療指引",
        url: "https://www.jaad.org/article/S0190-9622(23)00004-X/fulltext"
      }
    ]
  },
  "allergy-myths-patients-ask": {
    keyTakeaways: [
      "過敏不是只有食物造成，塵蟎、花粉、黴菌、動物皮屑、感染與刺激物都可能參與。",
      "慢性蕁麻疹和鼻過敏不一定需要無限制忌口。",
      "過敏原檢查要回到症狀與病史解讀，不能只看陽性項目就判定不能吃或不能碰。"
    ],
    sections: [
      {
        heading: "迷思一：過敏就是免疫力太差",
        body:
          "過敏比較像免疫系統對特定刺激反應過強或調節失衡，不是單純免疫力差。把過敏解釋成免疫力差，容易導向過度進補或忽略真正誘因。"
      },
      {
        heading: "迷思二：驗到陽性就永遠不能吃",
        body:
          "過敏原檢查需要搭配症狀與時間關係判讀。尤其 IgE 或其他檢測若沒有對應症狀，未必代表臨床上真的會過敏。兒童或特殊族群過度忌口更要小心營養問題。"
      },
      {
        heading: "迷思三：過敏體質只能靠保健品調整",
        body:
          "保健品不應取代正規診斷與治療。過敏性鼻炎、氣喘、異位性皮膚炎與蕁麻疹都有各自的治療階梯，環境控制、正確用藥與追蹤通常比盲目補充更重要。"
      }
    ],
    references: [
      {
        label: "ARIA 過敏性鼻炎與氣喘照護路徑",
        url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7066682/"
      },
      {
        label: "EAACI/GA2LEN/EuroGuiDerm/APAAACI 蕁麻疹國際指引",
        url: "https://doi.org/10.1111/all.15090"
      }
    ]
  },
  "evidence-based-tcm-chronic-inflammation": {
    keyTakeaways: [
      "西醫把診斷和發炎控制好，中醫調理體質與生活，兩邊分工合作。",
      "調理體質要有具體目標，例如搔癢、睡眠、排便和疲倦，不是籠統的排毒或提升免疫力。",
      "中藥、保健品與西藥可能有交互作用，尤其肝腎功能、孕哺與免疫抑制治療者要更謹慎。"
    ],
    sections: [
      {
        heading: "先有診斷，再談整合",
        body:
          "皮膚、過敏與免疫疾病，要先有清楚的診斷。中醫再從體質、睡眠、壓力、腸胃與生活型態切入，和抗發炎治療互相配合。出現警訊時，先完成必要的檢查，不要延誤治療。"
      },
      {
        heading: "調理體質，要有具體目標",
        body:
          "中醫會先辨證，再訂出可以追蹤的目標，例如搔癢、睡眠、排便或疲倦有沒有改善，並依變化調整用藥。『根治』『排毒』『提升免疫力就會好』這類說法過度簡化，請不要輕信。"
      },
      {
        heading: "安全比堆疊療法更重要",
        body:
          "正在使用免疫調節藥物、生物製劑、抗凝血藥、肝腎功能異常、懷孕哺乳或兒童族群，都需要更仔細評估中藥與保健品。整合照護應該讓治療更安全，而不是讓用藥變得更混亂。"
      }
    ],
    references: [
      {
        label: "Bolognia Dermatology 第 5 版：皮膚發炎疾病與治療安全架構",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      }
    ]
  },
  "sensitive-skin-post-procedure": {
    keyTakeaways: [
      "術後或治療後皮膚短期內屏障較脆弱，重點是修復、防曬與避免刺激。",
      "不要急著加入酸類、A 醇、美白或去角質產品。",
      "若出現越來越紅、熱、痛、膿疱、水泡或大片滲液，需回診排除感染或不良反應。"
    ],
    sections: [
      {
        heading: "術後保養先求穩，不求多",
        body:
          "雷射、換膚、微針或其他皮膚治療後，角質層與屏障可能短暫受影響。這段時間應以溫和清潔、保濕、防曬為主，暫停刺激性活性成分。"
      },
      {
        heading: "重新導入產品要一個一個來",
        body:
          "皮膚穩定後，若要重新加入酸類、A 醇或美白產品，建議一次只加一種，低頻率開始，觀察數天到一週。若刺痛、灼熱或泛紅明顯，應退回簡化流程。"
      },
      {
        heading: "警訊不是正常修復期",
        body:
          "輕微乾燥、緊繃或短暫泛紅可能是恢復過程，但若紅腫熱痛加劇、出現膿疱、水泡、大片滲液或發燒，應盡快回診。"
      }
    ],
    references: [
      {
        label: "AAD 乾燥與敏感皮膚日常照護建議",
        url: "https://www.aad.org/public/everyday-care/skin-care-basics/dry/dry-skin-relief"
      },
      {
        label: "Fitzpatrick's Dermatology 第 9/10 版：皮膚屏障、刺激與術後照護原則",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      }
    ]
  },
  "sleep-itch-inflammation": {
    keyTakeaways: [
      "搔癢會打斷睡眠，睡不好又可能降低癢感耐受度，形成惡性循環。",
      "夜間熱、汗水、乾燥、壓力與抓癢習慣都可能讓濕疹或異位性皮膚炎更難控制。",
      "改善睡眠不是替代治療，而是長期照護的一部分。"
    ],
    sections: [
      {
        heading: "為什麼晚上特別癢？",
        body:
          "夜間注意力變少、體溫變化、棉被悶熱、汗水、皮膚乾燥與發炎介質變化，都可能讓癢感更明顯。抓癢造成皮膚微傷口後，又會讓隔天更癢。"
      },
      {
        heading: "先把睡前刺激降到最低",
        body:
          "睡前避免熱水久洗、過度清潔與厚重悶汗。洗澡後保濕、選擇透氣衣物與寢具、維持適當室溫，對部分患者有幫助。"
      },
      {
        heading: "癢到睡不好代表控制不夠",
        body:
          "如果搔癢已經反覆影響睡眠，不應只靠意志力忍耐。這通常代表發炎、乾燥或誘發因子仍未控制好，應回診調整治療。"
      }
    ],
    references: [
      {
        label: "AAD 異位性皮膚炎臨床指引",
        url: "https://www.aad.org/member/clinical-quality/guidelines/atopic-dermatitis"
      },
      {
        label: "Bolognia Dermatology 第 5 版：搔癢、濕疹與異位性皮膚炎章節",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      }
    ]
  },
  "collagen-supplementation-evidence": {
    keyTakeaways: [
      "膠原蛋白補充的研究多集中在皮膚含水量、彈性與皺紋等替代指標，不能直接等同治療皮膚病。",
      "產品劑量、型態、研究設計與利益衝突會影響解讀。",
      "防曬、睡眠、營養均衡與不抽菸，仍是皮膚健康的基本盤。"
    ],
    sections: [
      {
        heading: "膠原蛋白吃下去，不是直接跑到臉上",
        body:
          "口服膠原蛋白通常會被分解成胜肽或胺基酸，再由身體利用。部分研究顯示特定膠原蛋白胜肽可能和皮膚含水量或彈性改善有關，但效果大小、產品差異與研究品質仍需謹慎解讀。"
      },
      {
        heading: "保健品不能取代疾病治療",
        body:
          "異位性皮膚炎、乾癬、痤瘡、蕁麻疹或落髮等問題，需要先有診斷與治療策略。膠原蛋白不應被宣稱能治療這些疾病。"
      },
      {
        heading: "真正穩定的皮膚照護基本功",
        body:
          "防曬、避免抽菸、足夠蛋白質與微量營養素、睡眠、壓力管理與規律治療，比單一保健品更重要。若有腎臟病、特殊飲食限制或懷孕哺乳，補充品應先詢問醫師。"
      }
    ],
    references: [
      {
        label: "Bolognia Dermatology 第 5 版：皮膚老化與結締組織相關基礎",
        url: "https://www.elsevier.com/books/dermatology/bolognia/978-0-7020-8613-9"
      },
      {
        label: "Fitzpatrick's Dermatology 第 9/10 版：皮膚老化、光老化與膠原相關章節",
        url: "https://accessmedicine.mhmedical.com/book.aspx?bookID=2570"
      }
    ]
  }
};

export const contactIntents = [
  {
    title: "演講邀約",
    detail: "研討會、醫院教育、企業健康講座或專業培訓。",
    icon: CalendarCheck
  },
  {
    title: "媒體採訪",
    detail: "皮膚、免疫、兒童成長或中西醫整合相關主題。",
    icon: Video
  },
  {
    title: "合作洽詢",
    detail: "研究、病人衛教、內容合作或醫療健康專案。",
    icon: FileCheck2
  },
  {
    title: "一般聯絡",
    detail: "給 MJ Channel 團隊的非緊急專業訊息。",
    icon: Mail
  }
];


// 衛教內容的製作與更新日期。修改內文時，請把 updated 改成當天日期。
export type ContentDates = { created: string; updated?: string };

const updatedJune = (updated?: string): ContentDates => ({ created: "2026-06-27", updated });

const conditionDates: Record<string, ContentDates> = Object.fromEntries(
  [...skinAndAirwayPages.map((page) => page.slug), "allergic-rhinitis"].map((slug) => [slug, updatedJune("2026-12-27")])
);

export function getConditionDates(slug: string): ContentDates {
  return conditionDates[slug] ?? { created: "2026-12-27" };
}

const articleDates: Record<string, ContentDates> = {
  "evidence-based-tcm-chronic-inflammation": updatedJune("2026-12-27")
};

export function getArticleDates(slug: string): ContentDates {
  return articleDates[slug] ?? updatedJune();
}
