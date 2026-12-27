import type { ContentDates } from "@/lib/content";

const show = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return `${year} 年 ${month} 月 ${day} 日`;
};

export function ContentDatesLine({ dates }: { dates: ContentDates }) {
  return (
    <p className="text-base leading-7 text-ink/75">
      製作日期：<time dateTime={dates.created}>{show(dates.created)}</time>
      {dates.updated ? (
        <>
          <span aria-hidden="true">　｜　</span>更新日期：<time dateTime={dates.updated}>{show(dates.updated)}</time>
        </>
      ) : null}
    </p>
  );
}
