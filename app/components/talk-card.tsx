import type { Talk } from "@/lib/talks";

export function TalkCard({ talk }: { talk: Talk }) {
  return (
    <article className="rounded-lg border border-ink/15 bg-white p-6">
      <p className="text-base text-ink/75">
        {talk.host}・<time dateTime={talk.date}>{talk.dateLabel}</time>・線上衛教講座（已結束）
      </p>
      <h3 className="mt-2 text-xl font-bold leading-8">{talk.title}</h3>
      <p className="mt-2 text-lg leading-8 text-ink/85">{talk.summary}</p>
      <a href={talk.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex min-h-11 items-center font-bold text-rust underline underline-offset-4">
        到 WaCare 看講座介紹
      </a>
    </article>
  );
}
