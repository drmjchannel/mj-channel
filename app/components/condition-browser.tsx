"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

type Item = { title: string; slug: string; summary: string };

export function ConditionBrowser({ groups }: { groups: { title: string; items: Item[] }[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim();
  const shown = groups
    .map((group) => ({ ...group, items: group.items.filter((item) => !q || (item.title + item.summary + group.title).includes(q)) }))
    .filter((group) => group.items.length > 0);

  return (
    <div>
      <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-ink/20 bg-white px-4 focus-within:border-rust md:max-w-md">
        <Search size={18} className="text-moss" aria-hidden="true" />
        <span className="sr-only">搜尋症狀或疾病</span>
        <input
          className="w-full bg-transparent text-base outline-none"
          placeholder="例如：鼻塞、口乾、骨齡"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      {shown.length === 0 ? <p className="mt-8 text-base">找不到「{q}」，請換個說法試試看。</p> : null}
      {shown.map((group) => (
        <section className="mt-10" key={group.title}>
          <h2 className="font-serif text-2xl font-bold text-rust">{group.title}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {group.items.map((item) => (
              <Link
                href={`/conditions/${item.slug}`}
                className="rounded-lg border border-ink/10 bg-white p-5 transition hover:border-rust"
                key={item.slug}
              >
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-ink/75">{item.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
