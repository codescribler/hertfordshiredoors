import Link from "next/link";
import { breadcrumbJsonLd, JsonLd } from "@/lib/schema";

export type Crumb = { name: string; path: string };

export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs tracking-[0.06em] text-cream-dim">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <ol className="flex flex-wrap gap-2">
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            {i > 0 && <span className="text-brass">/</span>}
            {i < crumbs.length - 1 ? (
              <Link href={c.path} className="hover:text-cream">{c.name}</Link>
            ) : (
              <span aria-current="page" className="text-cream">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
