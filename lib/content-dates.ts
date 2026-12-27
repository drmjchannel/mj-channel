// 衛教內容的製作與更新日期。內容有實質修改時，請在 updated 加上該頁的更新日期。
export type ContentDate = { created: string; updated?: string };

const updated: Record<string, string> = {
  // 例："eczema": "2027-01-15"
};

export function contentDate(slug: string): ContentDate {
  return { created: "2026-06-27", updated: updated[slug] };
}
