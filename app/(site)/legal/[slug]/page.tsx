import { readFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "@/components/ui/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { Container } from "@/components/ui/layout";
import { JsonLd } from "@/components/ui/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

const LEGAL_SLUGS = ["privacy", "terms", "refund-cancellation", "cookies"] as const;
type LegalSlug = (typeof LEGAL_SLUGS)[number];

const frontmatterSchema = z.object({
  title: z.string(),
  /** Longer title for search results; the page itself shows `title`. */
  metaTitle: z.string(),
  description: z.string(),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  draft: z.boolean().default(false),
});

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Formats "2026-11-06" as "6 Nov 2026" (CLAUDE.md §6). */
function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

function isLegalSlug(slug: string): slug is LegalSlug {
  return (LEGAL_SLUGS as readonly string[]).includes(slug);
}

/** Reads front matter and h2 headings. Ids match rehype-slug (github-slugger over every heading, in order). */
async function getLegalDoc(slug: LegalSlug) {
  "use cache";
  cacheLife("max");
  const raw = await readFile(path.join(process.cwd(), "content", "legal", `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  const meta = frontmatterSchema.parse(data);

  const slugger = new GithubSlugger();
  const toc: { id: string; title: string }[] = [];
  let inFence = false;
  for (const line of content.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = match[2].replace(/[*_`]/g, "");
    const id = slugger.slug(text);
    if (match[1].length === 2) toc.push({ id, title: text });
  }
  return { ...meta, toc };
}

export function generateStaticParams() {
  return LEGAL_SLUGS.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegalSlug(slug)) return {};
  const doc = await getLegalDoc(slug);
  return pageMetadata({
    title: doc.metaTitle,
    description: doc.description,
    path: `/legal/${slug}`,
    noindex: doc.draft,
  });
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  if (!isLegalSlug(slug)) notFound();
  const doc = await getLegalDoc(slug);
  const { default: Content } = await import(`@/content/legal/${slug}.mdx`);

  return (
    <article className="py-12 md:py-16 lg:py-24">
      <Container>
        {doc.draft ? (
          <p
            role="note"
            className="mb-10 max-w-[68ch] rounded-panel border border-plate-yellow bg-paper p-4 text-small font-semibold"
          >
            Draft: this page is being updated and may change.
          </p>
        ) : null}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <header className="lg:col-span-12">
            <h1 className="max-w-[20ch] font-display text-h1 font-extrabold">{doc.title}</h1>
            <p className="mt-4 text-small text-graphite">
              Last updated <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
            </p>
          </header>

          {doc.toc.length > 2 ? (
            <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
              <p className="text-small font-semibold">On this page</p>
              <ol className="mt-3 grid gap-2 border-l border-steel pl-4 text-small">
                {doc.toc.map((item) => (
                  <li key={item.id}>
                    <Link href={`#${item.id}`} className="text-graphite hover:text-ink hover:underline">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="prose-zm lg:col-span-9">
            <Content />
          </div>
        </div>
      </Container>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: doc.title, path: `/legal/${slug}` },
        ])}
      />
    </article>
  );
}
