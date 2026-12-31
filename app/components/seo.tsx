import Link from "next/link";
import type { Crumb } from "@/lib/seo";

export function JsonLd({ graph }: { graph: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function Breadcrumbs({ crumbs: all }: { crumbs: Crumb[] }) {
  // 文章標題太長時，畫面上只留上層連結；搜尋引擎仍讀得到完整路徑。
  const long = all[all.length - 1].name.length > 14;
  const crumbs = long ? all.slice(0, -1) : all;
  return (
    <nav aria-label="目前位置" className="mx-auto max-w-7xl px-5 pt-2 text-base text-ink/75">
      <ol className="flex flex-wrap items-center gap-x-2">
        {crumbs.map((crumb, index) => (
          <li key={crumb.path} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">›</span> : null}
            {long || index < crumbs.length - 1 ? (
              <Link href={crumb.path} className="flex min-h-11 items-center underline underline-offset-4 hover:text-rust">{crumb.name}</Link>
            ) : (
              <span aria-current="page">{crumb.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
