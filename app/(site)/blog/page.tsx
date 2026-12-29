import { site } from "@/content/site";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PostList, type PostSummary } from "@/components/content/post-list";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/layout";
import { blogTags, formatDate, listEntries } from "@/lib/content/mdx";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await listEntries("blog");
  return routeMetadata("/blog", {
    // Keep the index out of search until at least one post is reviewed and published.
    noindex: posts.every((p) => p.frontmatter.draft),
  });
}

export default async function BlogIndexPage() {
  // Hidden until there is content to publish (content/site.ts → sections).
  if (!site.sections.blog) notFound();
  const posts = await listEntries("blog");
  const summaries: PostSummary[] = posts
    .filter((p) => !p.frontmatter.draft)
    .map((p) => ({
      slug: p.slug,
      title: p.frontmatter.title,
      description: p.frontmatter.description,
      date: p.frontmatter.date,
      dateLabel: formatDate(p.frontmatter.date),
      readingMinutes: p.readingMinutes,
      tags: p.frontmatter.tags,
      draft: p.frontmatter.draft,
    }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <Section space="tight">
        <h1 className="max-w-[16ch] font-display text-h1 font-extrabold">Guides for gym owners</h1>
        <p className="mt-5 max-w-[60ch] text-lead text-graphite">
          Plain advice on GST, renewals and the front desk, written for owners who run their gym every day.
        </p>
        <div className="mt-12">
          {summaries.length ? (
            <PostList posts={summaries} tags={blogTags} />
          ) : (
            <p className="text-body text-graphite">The first posts are on their way.</p>
          )}
        </div>
      </Section>
      <CtaBand location="blog-index" />
    </>
  );
}
