"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

type Item = { title: string; slug: string; summary: string; keywords: string };
type Section = { title: string; items: Item[] };
type Group = { title: string; id: string; sections: Section[] };

export function ConditionBrowser({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim();
  const shown = groups
    .map((group) => ({
      ...group,
      sections: group.sections
        .map((section) => ({
          ...section,
          items: section.items.filter((item) => !q || (item.title + item.summary + item.keywords + section.title + group.title).includes(q))
        }))
        .filter((section) => section.items.length > 0)
    }))
    .filter((group) => group.sections.length > 0);

  return (
    <div>
      <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-ink/20 bg-white px-4 focus-within:border-rust md:max-w-md">
        <Search size={18} className="text-moss" aria-hidden="true" />
        <span className="sr-only">搜尋症狀或疾病</span>
        <input
          className="w-full bg-transparent text-base outline-none"
          placeholder="例如：鼻塞、口乾、骨齡、尿床"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <nav aria-label="疾病分類" className="mt-5 flex flex-wrap gap-3">
        {shown.map((group) => (
          <a href={`#${group.id}`} className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-white px-5 font-bold hover:border-rust" key={group.id}>
            {group.title}
          </a>
        ))}
      </nav>
      {shown.length === 0 ? <p className="mt-8 text-base">找不到「{q}」，請換個說法試試看。</p> : null}
      {shown.map((group) => (
        <section className="mt-14 scroll-mt-32 border-t-4 border-rust pt-5 lg:scroll-mt-24" id={group.id} key={group.id}>
          <h2 className="font-serif text-3xl font-bold text-rust">{group.title}</h2>
          {group.sections.map((section) => (
            <div className="mt-7" key={section.title}>
              <h3 className="text-xl font-bold">{section.title}</h3>
              <div className="mt-3 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {section.items.map((item) => (
                  <Link
                    href={`/conditions/${item.slug}`}
                    className="rounded-lg border border-ink/10 bg-white p-5 transition hover:border-rust"
                    key={item.slug}
                  >
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    <p className="mt-2 text-[15px] leading-7 text-ink/75">{item.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
