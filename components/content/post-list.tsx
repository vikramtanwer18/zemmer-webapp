"use client";

import Link from "@/components/ui/link";
import { useState } from "react";
import { cx } from "@/components/ui/cx";

export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  dateLabel: string;
  date: string;
  readingMinutes: number;
  tags: string[];
  draft: boolean;
}

/** Blog index list with a tag filter. The full list is server-rendered; filtering is client-side only. */
export function PostList({ posts, tags }: { posts: PostSummary[]; tags: readonly string[] }) {
  const [active, setActive] = useState<string | null>(null);
  const shown = active ? posts.filter((p) => p.tags.includes(active)) : posts;
  const usedTags = tags.filter((t) => posts.some((p) => p.tags.includes(t)));

  return (
    <div>
      {usedTags.length > 1 ? (
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
          {[null, ...usedTags].map((tag) => {
            const pressed = active === tag;
            return (
              <button
                key={tag ?? "all"}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActive(tag)}
                className={cx(
                  "inline-flex h-10 items-center rounded-control border px-4 text-small font-medium transition-colors duration-150",
                  pressed ? "border-ink bg-ink text-concrete" : "border-steel bg-paper text-ink hover:border-ink",
                )}
              >
                {tag ?? "All"}
              </button>
            );
          })}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "post" : "posts"}
        {active ? ` tagged ${active}` : ""}
      </p>

      <ul className="mt-10 border-t border-steel">
        {shown.map((post) => (
          <li key={post.slug} className="border-b border-steel">
            <article className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
              <div className="text-small text-graphite tabular md:col-span-3">
                <time dateTime={post.date}>{post.dateLabel}</time>
                <span className="block">{post.readingMinutes} min read</span>
              </div>
              <div className="md:col-span-9">
                <h2 className="text-h3 font-semibold">
                  <Link href={`/blog/${post.slug}`} className="hover:text-link hover:underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 max-w-[68ch] text-body text-graphite">{post.description}</p>
                <p className="mt-3 text-small text-graphite">
                  {post.tags.join(", ")}
                  {post.draft ? <span className="ml-3 font-semibold text-ink">Draft</span> : null}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
