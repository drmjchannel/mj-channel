// 各疾病頁的「常見表現」與俗稱。只列該頁內文已經說明的症狀；修改內文時請一起更新。
type Entry = { symptoms: string[]; aliases?: string[]; label?: string };

export const conditionSymptoms: Record<string, Entry> = {
  "short-stature": { label: "家長常注意到", symptoms: ["比同學矮", "一年長不到 4 公分", "生長曲線往下掉", "低於第 3 百分位"], aliases: ["兒童身材矮小", "長不高"] },
  "childhood-overweight": { label: "家長常注意到", symptoms: ["體重突然增加", "體重增加但身高長得慢", "睡覺打呼"], aliases: ["兒童肥胖", "小孩過胖"] },
  "poor-appetite": { label: "家長常注意到", symptoms: ["吃幾口就飽", "挑食", "吃飯很慢", "害怕吃東西", "體重偏輕"], aliases: ["食慾不振", "餵食困難", "孩子太瘦"] },
  "precocious-puberty": { symptoms: ["女孩 8 歲前胸部發育", "男孩 9 歲前睪丸變大", "突然長得特別快", "骨齡超前"], aliases: ["提早發育", "發育太早"] },
  "sjogrens-disease": { symptoms: ["嘴巴乾", "眼睛乾澀", "吃餅乾要配水", "蛀牙突然變多", "臉頰兩側反覆腫", "疲倦、關節痛"], aliases: ["修格蘭氏症候群", "乾燥症候群"] },
  "rheumatoid-arthritis": { symptoms: ["早上手指僵硬超過 60 分鐘", "握不緊拳頭", "手指根部關節痛", "兩手小關節一起腫痛", "疲倦、輕微發燒"], aliases: ["類風濕", "類風濕關節炎"] },
  "bone-age": { label: "家長常遇到的情況", symptoms: ["骨齡比實際年齡大", "骨齡比實際年齡小", "長得特別快", "擔心生長板提早關閉"], aliases: ["骨齡檢查", "生長板"] },
  "puberty-growth-care": { label: "家長常想知道", symptoms: ["什麼時候開始轉骨", "變聲、長鬍子還會長高嗎", "初經來了還會長高嗎"], aliases: ["轉骨方", "轉大人", "轉骨湯"] },
  "child-atopic-dermatitis": { symptoms: ["臉頰紅疹", "手肘內側和膝窩癢", "皮膚乾癢", "癢到睡不好", "反覆發作"], aliases: ["寶寶濕疹", "兒童異膚", "嬰兒濕疹"] },
  "child-allergic-rhinitis": { symptoms: ["一直揉鼻子", "早晚打噴嚏", "流清鼻水", "鼻塞", "黑眼圈", "常清喉嚨", "張口睡覺"], aliases: ["小孩鼻子過敏", "兒童鼻過敏"] },
  "child-asthma": { symptoms: ["半夜咳嗽", "清晨咳嗽", "運動後咳嗽", "呼氣有咻咻聲", "每次感冒都咳很久"], aliases: ["小孩氣喘", "哮喘"] },
  "recurrent-colds": { label: "家長常注意到", symptoms: ["一直感冒", "上幼兒園後常生病", "咳嗽拖很久", "流鼻水"], aliases: ["抵抗力差", "久咳不好", "慢性咳嗽"] },
  "child-snoring": { symptoms: ["睡覺打呼", "張口呼吸", "睡到一半呼吸停頓", "睡覺時頭往後仰", "白天坐不住、注意力差"], aliases: ["腺樣體肥大", "扁桃腺肥大", "兒童睡眠呼吸中止"] },
  "child-fever": { label: "家長常注意到", symptoms: ["體溫 38 度以上", "退燒後又燒", "發冷", "沒精神"], aliases: ["小孩發高燒", "寶寶發燒"] },
  "child-constipation": { symptoms: ["好幾天沒大便", "大便又硬又痛", "憋便", "內褲常沾到稀便"], aliases: ["小孩便秘", "寶寶便秘"] },
  "child-abdominal-pain": { symptoms: ["肚臍周圍痛", "反覆肚子痛", "脹氣", "上學前肚子痛"], aliases: ["小孩肚子痛", "功能性腹痛"] },
  bedwetting: { symptoms: ["五歲以後還尿床", "晚上尿量多", "睡得太沉叫不醒", "白天漏尿"], aliases: ["夜尿症", "遺尿"] },
  "tics-tourette": { symptoms: ["一直眨眼", "清喉嚨", "聳肩", "不自主發出聲音", "緊張時變多、睡著後減少"], aliases: ["妥瑞氏症", "抽動症"] },
  "pediatric-tuina": { label: "家長常想改善的情況", symptoms: ["胃口不好", "脹氣", "睡不好"], aliases: ["小兒按摩", "寶寶按摩"] },
  sinusitis: { symptoms: ["黃鼻涕", "鼻塞", "鼻涕或咳嗽超過 10 天", "臉部脹痛", "嗅覺變差", "口臭"], aliases: ["副鼻竇炎"] },
  "food-allergy": { symptoms: ["吃完起疹子", "嘴唇腫", "嘔吐", "喘"], aliases: ["過敏原檢查", "海鮮過敏", "牛奶過敏"] },
  lupus: { symptoms: ["臉頰紅疹", "曬太陽後變嚴重", "多處關節痛", "口腔潰瘍", "掉髮", "疲倦"], aliases: ["全身性紅斑狼瘡", "SLE", "蝴蝶斑"] },
  "ankylosing-spondylitis": { symptoms: ["下背痛超過三個月", "早上僵硬", "半夜痛醒", "休息更僵、活動後改善", "屁股兩側輪流痛", "腳跟痛"], aliases: ["僵直性脊椎炎 AS", "發炎性背痛"] },
  "autoimmune-thyroid": { symptoms: ["疲倦、怕冷", "體重增加", "便祕", "心悸、手抖", "怕熱、變瘦", "脖子腫大"], aliases: ["甲狀腺低下", "甲狀腺亢進", "甲亢", "橋本氏甲狀腺炎"] },
  "atopic-dermatitis": { symptoms: ["皮膚乾燥", "反覆紅疹", "很癢", "脫屑", "流湯", "皮膚變厚變粗"], aliases: ["異膚", "異位性濕疹"] },
  eczema: { symptoms: ["皮膚紅", "很癢", "乾燥脫屑", "流湯", "乾裂、刺痛"], aliases: ["溼疹", "接觸性皮膚炎"] },
  psoriasis: { symptoms: ["界線清楚的紅色斑塊", "銀白色皮屑", "指甲凹洞或變形", "關節腫痛", "頭皮、手肘、膝蓋脫屑"], aliases: ["牛皮癬", "銀屑病"] },
  vitiligo: { symptoms: ["皮膚出現白色斑塊", "臉、手或嘴唇周圍變白", "白色範圍慢慢變大"], aliases: ["白癜風", "白斑症"] },
  acne: { symptoms: ["黑頭、白頭粉刺", "紅腫膿皰", "深層疼痛的結節", "痘疤、色素沉澱"], aliases: ["痘痘", "粉刺", "成人痘"] },
  urticaria: { symptoms: ["皮膚一塊一塊鼓起來", "很癢", "一天內消退又在別處冒出", "嘴唇或眼皮腫"], aliases: ["風疹塊", "起風疹", "急性蕁麻疹", "慢性蕁麻疹"] },
  "hair-loss": { symptoms: ["洗頭梳頭大量掉髮", "髮線後退", "頭頂變稀", "突然一塊圓形掉髮", "產後掉髮"], aliases: ["掉髮", "雄性禿", "圓形禿", "鬼剃頭"] },
  "allergic-rhinitis": { symptoms: ["打噴嚏", "流清鼻水", "鼻塞", "鼻子癢", "眼睛癢", "睡不好、疲倦"], aliases: ["鼻子過敏", "鼻過敏"] },
  asthma: { symptoms: ["喘", "胸悶", "半夜咳嗽", "運動後咳嗽", "呼吸有咻咻聲", "感冒後咳很久"], aliases: ["哮喘"] },
  "sensitive-skin": { symptoms: ["刺痛", "灼熱", "緊繃", "癢", "泛紅"], aliases: ["敏感性皮膚", "皮膚屏障受損"] },
  "hand-eczema": { symptoms: ["手指側邊冒小水泡", "手很癢", "手掌脫皮", "手指裂開"], aliases: ["汗疱疹", "富貴手", "主婦手"] },
  rosacea: { symptoms: ["臉頰、鼻子反覆泛紅", "臉發燙", "臉部灼熱刺痛", "看得到細血管", "像痘痘的紅疹"], aliases: ["酒糟性皮膚炎", "玫瑰斑", "酒糟鼻"] },
  "seborrheic-dermatitis": { symptoms: ["頭皮屑洗不掉", "頭皮癢", "鼻翼兩側脫皮", "眉毛、耳後發紅脫屑"], aliases: ["脂漏性濕疹", "脂漏性頭皮"] },
  melasma: { symptoms: ["兩頰對稱的褐色斑", "額頭、上唇有褐斑", "曬太陽後顏色變深"], aliases: ["黑斑", "黃褐斑"] },
  shingles: { symptoms: ["身體一側刺痛", "皮膚灼熱、碰到衣服就痛", "成片水泡", "疹子好了還會痛"], aliases: ["皮蛇", "帶狀皰疹", "疱疹後神經痛"] },
  hypertension: { label: "常見的情況", symptoms: ["多半沒有感覺", "居家血壓平均 130/80 以上", "頭脹、頭暈", "一進診間血壓就變高"], aliases: ["血壓高", "血壓偏高", "三高"] },
  "high-cholesterol": { label: "常見的情況", symptoms: ["多半沒有感覺", "健檢壞膽固醇紅字", "三酸甘油酯過高", "眼皮或手肘長黃色脂肪瘤"], aliases: ["膽固醇過高", "高膽固醇", "血脂異常", "三高"] },
  "metabolic-syndrome": { label: "常見的情況", symptoms: ["腰圍過粗", "空腹血糖偏高", "血壓偏高", "三酸甘油酯偏高", "好膽固醇偏低", "容易累、水腫"], aliases: ["肥胖", "減重", "內臟脂肪", "三高"] },
  "common-cold": { symptoms: ["流鼻水", "喉嚨痛", "怕冷", "咳嗽有痰", "發燒", "身體痠痛"], aliases: ["風寒", "風熱", "上呼吸道感染"] },
  "acid-reflux": { symptoms: ["胸口灼熱", "胃酸往上衝", "喉嚨卡卡", "久咳", "早上聲音沙啞", "打嗝、脹氣"], aliases: ["火燒心", "胃酸逆流", "溢赤酸"] },
  "knee-osteoarthritis": { symptoms: ["上下樓梯膝蓋痛", "久坐站起來卡卡的", "早上僵硬不到 30 分鐘", "膝蓋痠軟沒力", "天冷更痛"], aliases: ["膝蓋退化", "退化性關節炎", "膝蓋痛"] },
  insomnia: { symptoms: ["躺很久睡不著", "半夜醒來睡不回去", "太早醒", "多夢", "白天沒精神"], aliases: ["睡不著", "睡眠障礙", "不寐"] },
  headache: { symptoms: ["兩側緊緊悶悶的", "單側抽痛", "怕光、怕吵", "噁心想吐", "肩頸僵硬"], aliases: ["偏頭痛", "緊縮型頭痛", "緊張型頭痛"] },
  "menstrual-pain": { symptoms: ["下腹痛", "痛到要請假", "一年比一年痛", "平常也骨盆痛", "性交痛"], aliases: ["痛經", "生理痛", "巧克力囊腫", "子宮內膜異位"] },
  menopause: { label: "常見的變化", symptoms: ["潮熱、流汗", "睡不好", "心悸", "情緒起伏", "月經不規則", "陰道乾澀"], aliases: ["停經", "更年期症候群", "熱潮紅"] },
  pcos: { symptoms: ["月經超過 35 天才來", "長痘痘", "體毛變多", "體重增加", "不容易懷孕"], aliases: ["多囊", "多囊卵巢", "PCOS", "月經不規則"] },
  "first-period": { label: "家長常想知道", symptoms: ["第一次月經怎麼準備", "月經隔很久才來", "來了還會不會長高", "要不要喝四物湯"], aliases: ["初經", "初潮", "女兒第一次月經"] }
};

export type SymptomItem = { name: string; also?: string; hint: string; slugs: string[] };
export type SymptomGroup = { id: string; title: string; items: SymptomItem[] };

export const symptomGroups: SymptomGroup[] = [
  {
    id: "skin",
    title: "皮膚與頭髮",
    items: [
      { name: "皮膚很癢、反覆起紅疹", also: "皮膚乾癢、抓不停", hint: "會反覆、又乾又癢，家人也有過敏，要想到異位性皮膚炎；總在碰過某樣東西後發作，要考慮接觸性濕疹。", slugs: ["atopic-dermatitis", "eczema", "child-atopic-dermatitis"] },
      { name: "皮膚一塊一塊鼓起來，又自己消掉", also: "像蚊子咬、起風疹", hint: "同一塊通常 24 小時內消退、又在別處冒出，是蕁麻疹的特徵。", slugs: ["urticaria", "food-allergy"] },
      { name: "手指冒小水泡、脫皮、裂開", also: "富貴手、手癢", hint: "手指側邊的小水泡常是汗皰疹；只有一隻手脫皮，要檢查是不是黴菌感染。", slugs: ["hand-eczema", "eczema"] },
      { name: "臉紅、發燙、刺痛", also: "臉部泛紅、敏感肌", hint: "遇熱、曬太陽或吃辣就紅，可能是酒糟；換保養品後刺痛，可能是皮膚屏障受損。", slugs: ["rosacea", "sensitive-skin", "lupus"] },
      { name: "頭皮屑洗不掉、鼻翼脫皮", also: "頭皮癢", hint: "皮屑偏黃偏油，多是脂漏性皮膚炎；皮屑厚又白、界線清楚，要考慮乾癬。", slugs: ["seborrheic-dermatitis", "psoriasis"] },
      { name: "紅色斑塊和銀白色皮屑", also: "手肘、膝蓋脫屑", hint: "如果同時關節腫痛或指甲變形，請告訴醫師，可能和乾癬性關節炎有關。", slugs: ["psoriasis", "eczema"] },
      { name: "長痘痘、粉刺", also: "成人痘、下巴痘", hint: "粉刺、紅腫膿皰和深層結節的治療方式不同，早一點控制發炎，可以減少疤痕。", slugs: ["acne", "rosacea"] },
      { name: "臉上有褐色斑", also: "黑斑", hint: "兩頰對稱的褐斑常是肝斑；顏色不均、邊緣不規則或短時間變大，要先排除皮膚癌。", slugs: ["melasma"] },
      { name: "皮膚變白、出現白色斑塊", hint: "邊界清楚的白斑不會傳染，部分人需要一起評估甲狀腺。", slugs: ["vitiligo", "autoimmune-thyroid"] },
      { name: "掉髮變多", also: "髮線後退、圓形禿、產後掉髮", hint: "先看型態：整頭變稀、髮線後退，和突然一塊圓形掉髮，原因不同。", slugs: ["hair-loss", "autoimmune-thyroid", "lupus"] },
      { name: "身體一側刺痛，幾天後長水泡", also: "皮蛇", hint: "可能是帶狀疱疹，疹子出現 72 小時內開始用藥效果最好，請儘快就醫。", slugs: ["shingles"] }
    ]
  },
  {
    id: "airway",
    title: "鼻子、咳嗽與呼吸",
    items: [
      { name: "一直打噴嚏、流鼻水、鼻塞", also: "鼻子過敏", hint: "鼻子癢、鼻水清、沒有發燒又反覆發作，比較像過敏；感冒多在一到兩週內好轉。", slugs: ["allergic-rhinitis", "child-allergic-rhinitis"] },
      { name: "黃鼻涕、臉脹痛", also: "鼻涕倒流、口臭", hint: "鼻涕或咳嗽超過 10 天沒有改善，或快好了又變嚴重，要評估鼻竇炎。", slugs: ["sinusitis", "allergic-rhinitis"] },
      { name: "半夜咳、運動後咳、久咳不好", also: "感冒後一直咳", hint: "咳嗽集中在半夜、清晨或運動後，要考慮氣喘；超過四週就算慢性咳嗽。", slugs: ["asthma", "child-asthma", "recurrent-colds"] },
      { name: "胸悶、喘、呼吸有咻咻聲", hint: "可能是氣喘。說不完一句話、嘴唇發紫或呼吸很費力，請立刻打 119。", slugs: ["asthma", "child-asthma"] }
    ]
  },
  {
    id: "immune",
    title: "關節、口乾眼乾與疲倦",
    items: [
      { name: "嘴巴乾、眼睛乾", also: "口乾舌燥、乾眼", hint: "每天都乾、超過三個月，要找原因。藥物、更年期和睡眠不足也會造成乾，不一定是乾燥症。", slugs: ["sjogrens-disease"] },
      { name: "早上手指僵硬、關節腫痛", also: "晨僵、手指痛", hint: "僵硬超過 60 分鐘、兩手小關節一起腫，要評估類風濕性關節炎。", slugs: ["rheumatoid-arthritis", "lupus", "psoriasis"] },
      { name: "下背痛、腰痛，越休息越僵", also: "半夜痛醒", hint: "45 歲以前開始、超過三個月，而且動一動反而舒服，要評估僵直性脊椎炎。", slugs: ["ankylosing-spondylitis"] },
      { name: "一直很累、怕冷、變胖", also: "心悸、手抖、變瘦", hint: "很像壓力大，但也可能是甲狀腺功能太慢或太快，抽血就能分辨。", slugs: ["autoimmune-thyroid", "sjogrens-disease"] },
      { name: "臉頰紅疹、關節痛、嘴破", also: "曬太陽後變嚴重", hint: "這幾種情況同時出現，要檢查是不是紅斑性狼瘡。", slugs: ["lupus", "rosacea"] },
      { name: "吃完東西起疹子、嘴唇腫", also: "食物過敏", hint: "多在吃下後幾分鐘到兩小時內出現。合併喘、頭暈或昏倒，請立刻打 119。", slugs: ["food-allergy", "urticaria"] }
    ]
  },
  {
    id: "kids",
    title: "孩子的成長與日常",
    items: [
      { name: "孩子長不高、比同學矮", also: "身高不夠、骨齡落後", hint: "把每次身高畫成生長曲線。低於第 3 百分位、曲線往下掉，或一年長不到 4 公分，要就醫評估。", slugs: ["short-stature", "bone-age", "puberty-growth-care"] },
      { name: "孩子太早發育", also: "胸部發育、骨齡超前", hint: "女孩 8 歲前胸部發育、男孩 9 歲前睪丸變大，建議就醫評估。", slugs: ["precocious-puberty", "bone-age"] },
      { name: "孩子吃不下、太瘦、挑食", also: "食慾不好", hint: "先看有沒有照自己的曲線長，再分清楚是胃口小、挑食，還是害怕吃。", slugs: ["poor-appetite", "pediatric-tuina"] },
      { name: "孩子體重過重", also: "小孩太胖", hint: "孩子要看同年齡、同性別的 BMI 百分位，不能套用大人的標準。", slugs: ["childhood-overweight", "precocious-puberty"] },
      { name: "孩子一直揉鼻子、有黑眼圈", hint: "可能不是沒睡飽，而是鼻子過敏。", slugs: ["child-allergic-rhinitis"] },
      { name: "孩子睡覺打呼、張口呼吸", hint: "一週好幾晚都打呼、呼吸會停頓，要評估腺樣體或扁桃腺。", slugs: ["child-snoring", "child-allergic-rhinitis"] },
      { name: "孩子一直感冒、發燒", hint: "三個月以下的寶寶體溫 38 度以上，要立刻就醫。", slugs: ["recurrent-colds", "child-fever"] },
      { name: "孩子肚子痛、脹氣、便祕", also: "好幾天沒大便", hint: "固定痛在右下腹、痛到半夜醒來、血便或綠色嘔吐，要就醫。", slugs: ["child-abdominal-pain", "child-constipation"] },
      { name: "孩子尿床", hint: "五歲以後仍尿床才算夜尿症。突然又開始尿床，而且很渴、尿多、變瘦，要馬上檢查血糖。", slugs: ["bedwetting"] },
      { name: "孩子一直眨眼、清喉嚨、聳肩", hint: "可能是過敏，也可能是抽動；錄影給醫師看最清楚。", slugs: ["tics-tourette", "child-allergic-rhinitis"] }
    ]
  },
  {
    id: "daily",
    title: "頭痛、睡眠、腸胃與三高",
    items: [
      { name: "頭痛、頭悶、單側抽痛", also: "偏頭痛、後腦緊緊的", hint: "兩側緊緊的多是緊縮型；單側抽痛又怕光、想吐，多是偏頭痛。突然發生、從來沒有這麼痛過，請立刻打 119。", slugs: ["headache"] },
      { name: "睡不著、半夜醒來", also: "淺眠、多夢、太早醒", hint: "每週三晚以上、持續三個月並影響白天精神，就是慢性失眠。", slugs: ["insomnia", "menopause"] },
      { name: "火燒心、胃酸往上衝、喉嚨卡卡", also: "溢赤酸、打嗝", hint: "常和吃太飽、太晚吃有關。吞嚥困難、吐血、黑便或變瘦，要儘快就醫。", slugs: ["acid-reflux"] },
      { name: "喉嚨痛、流鼻水、怕冷、發燒", also: "感冒、風寒、風熱", hint: "一般感冒一到兩週內會好。突然高燒、全身痠痛，要考慮流感。", slugs: ["common-cold", "sinusitis"] },
      { name: "上下樓梯膝蓋痛", also: "膝蓋卡卡、蹲下去站不起來", hint: "休息會好、早上僵硬不到 30 分鐘，比較像退化。突然紅腫熱痛又發燒，要立刻就醫。", slugs: ["knee-osteoarthritis", "rheumatoid-arthritis"] },
      { name: "健檢紅字：血壓、膽固醇、腰圍", also: "三高、肚子變大", hint: "多半沒有感覺，更要定期量。五項代謝指標有三項異常，就是代謝症候群。", slugs: ["hypertension", "high-cholesterol", "metabolic-syndrome"] }
    ]
  },
  {
    id: "women",
    title: "月經與更年期",
    items: [
      { name: "經痛、下腹痛", also: "生理痛、痛經", hint: "痛到要請假，或一年比一年痛，要評估子宮內膜異位症。", slugs: ["menstrual-pain"] },
      { name: "月經很久才來、長痘痘、體毛變多", also: "月經不規則", hint: "超過三個月沒來要就醫，並先確認有沒有懷孕。", slugs: ["pcos", "acne"] },
      { name: "潮熱、流汗、心情起伏", also: "更年期", hint: "停經後又出血，不論多少都要檢查。", slugs: ["menopause", "insomnia"] },
      { name: "女兒第一次月經", also: "初經、月經剛開始不規則", hint: "前兩三年不規則很常見。一到兩小時就濕透一片衛生棉，要儘快就醫。", slugs: ["first-period", "precocious-puberty", "short-stature"] }
    ]
  }
];
