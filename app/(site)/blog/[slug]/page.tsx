import type { Metadata } from "next";
import Link from "@/components/ui/link";
import { notFound } from "next/navigation";
import { DraftBanner } from "@/components/content/draft-banner";
import { TableOfContents } from "@/components/content/toc";
import { CtaBand } from "@/components/ui/cta-band";
import { Container } from "@/components/ui/layout";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/content/site";
import { formatDate, getEntry, listEntries, type Entry } from "@/lib/content/mdx";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { blogPosts } from "@/content/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = (await listEntries("blog")).filter((p) => !p.frontmatter.draft);
  // Cache Components needs at least one path; with no posts, one path that always 404s.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "no-posts" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getEntry("blog", slug);
  if (!post) return {};
  return pageMetadata({
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    path: `/blog/${slug}`,
    noindex: post.frontmatter.draft,
    type: "article",
    publishedTime: post.frontmatter.date,
  });
}

/** Up to three posts sharing a tag, newest first; falls back to the newest other posts. */
function relatedPosts(all: Entry<"blog">[], post: Entry<"blog">): Entry<"blog">[] {
  const others = all.filter((p) => p.slug !== post.slug);
  const sharing = others.filter((p) => p.frontmatter.tags.some((t) => post.frontmatter.tags.includes(t)));
  const rest = others.filter((p) => !sharing.includes(p));
  return [...sharing, ...rest].slice(0, 3);
}

export default async function BlogPostPage({ params }: Props) {
  // Hidden until there is content to publish (content/site.ts → sections).
  if (!site.sections.blog) notFound();
  const { slug } = await params;
  const post = await getEntry("blog", slug);
  if (!post || post.frontmatter.draft) notFound();

  const load = blogPosts[slug];
  if (!load) notFound();
  const { default: Body } = await load();
  const all = (await listEntries("blog")).filter((p) => !p.frontmatter.draft);
  const related = relatedPosts(all, post);
  const fm = post.frontmatter;
  const showToc = post.headings.length >= 4;

  return (
    <>
      <article className="pt-10 pb-16 md:pt-16 md:pb-24">
        <Container>
          <nav aria-label="Breadcrumb" className="text-small text-graphite">
            <Link href="/blog" className="hover:text-link hover:underline">
              Blog
            </Link>
          </nav>

          <header className="mt-6 max-w-[48rem]">
            <h1 className="font-display text-h1 font-extrabold">{fm.title}</h1>
            <p className="mt-5 text-lead text-graphite">{fm.description}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-small text-graphite tabular">
              <span>By {fm.author}</span>
              <time dateTime={fm.date}>{formatDate(fm.date)}</time>
              <span>{post.readingMinutes} min read</span>
              <span>{fm.tags.join(", ")}</span>
            </div>
            {fm.draft ? <DraftBanner className="mt-6" /> : null}
          </header>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            {showToc ? (
              <aside className="lg:order-2 lg:col-span-3 lg:col-start-10">
                <TableOfContents headings={post.headings} className="lg:sticky lg:top-24" />
              </aside>
            ) : null}
            <div className="prose-zm lg:order-1 lg:col-span-8">
              <Body />
            </div>
          </div>
        </Container>
      </article>

      {related.length ? (
        <section aria-labelledby="related-heading" className="border-t border-steel py-16 md:py-20">
          <Container>
            <h2 id="related-heading" className="font-display text-h2 font-extrabold">
              Read next
            </h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug} className="border-t border-ink pt-4">
                  <Link href={`/blog/${p.slug}`} className="text-body font-semibold hover:text-link hover:underline">
                    {p.frontmatter.title}
                  </Link>
                  <p className="mt-2 text-small text-graphite">{p.frontmatter.description}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <CtaBand location="blog-post" />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: fm.title,
            description: fm.description,
            datePublished: fm.date,
            dateModified: fm.date,
            author: { "@type": "Organization", name: fm.author },
            publisher: {
              "@type": "Organization",
              name: site.name,
              logo: { "@type": "ImageObject", url: absoluteUrl("/icon-512.png") },
            },
            mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
            inLanguage: "en-IN",
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: fm.title, path: `/blog/${slug}` },
          ]),
        ]}
      />
    </>
  );
}
