import type { Heading } from "@/lib/content/mdx";
import { cx } from "@/components/ui/cx";

/** Table of contents for long-form pages (blog posts with 4+ headings, legal pages). */
export function TableOfContents({ headings, className }: { headings: Heading[]; className?: string }) {
  if (headings.length === 0) return null;
  return (
    <nav aria-label="On this page" className={cx("text-small", className)}>
      <p className="font-semibold">On this page</p>
      <ol className="mt-3 grid gap-2 border-l border-steel">
        {headings.map((h) => (
          <li key={h.id} className={h.depth === 3 ? "pl-7" : "pl-4"}>
            <a href={`#${h.id}`} className="text-graphite hover:text-link hover:underline">
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
