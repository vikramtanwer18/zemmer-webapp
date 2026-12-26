import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import { z } from "zod";

/**
 * Loader for long-form content in content/<collection>/*.mdx (blog, changelog, legal).
 * Front matter is validated with Zod; a bad file fails the build instead of rendering wrong.
 * Rendering itself happens in the page with a dynamic `import()` of the .mdx file.
 */

/** YAML dates arrive as Date objects; normalise to "YYYY-MM-DD". */
const isoDate = z.union([z.string(), z.date()]).transform((value, ctx) => {
  const str = value instanceof Date ? value.toISOString().slice(0, 10) : value.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    ctx.addIssue({ code: "custom", message: `Expected a YYYY-MM-DD date, got "${str}"` });
    return z.NEVER;
  }
  return str;
});

export const blogTags = ["Running a gym", "Growth", "Money & GST", "Product"] as const;

const schemas = {
  blog: z.object({
    title: z.string().min(1).max(70),
    description: z.string().min(1).max(155),
    date: isoDate,
    author: z.string().min(1),
    tags: z.array(z.enum(blogTags)).min(1),
    draft: z.boolean().default(false),
  }),
  changelog: z.object({
    title: z.string().min(1),
    date: isoDate,
    modules: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
  legal: z.object({
    title: z.string().min(1),
    metaTitle: z.string().min(1).max(51),
    description: z.string().min(1).max(155),
    updated: isoDate,
    draft: z.boolean().default(false),
  }),
};

export type Collection = keyof typeof schemas;
export type Frontmatter<C extends Collection> = z.infer<(typeof schemas)[C]>;

export interface Heading {
  depth: 2 | 3;
  text: string;
  id: string;
}

export interface Entry<C extends Collection> {
  collection: C;
  slug: string;
  frontmatter: Frontmatter<C>;
  /** "YYYY-MM-DD": `date` for blog and changelog, `updated` for legal. */
  sortDate: string;
  readingMinutes: number;
  headings: Heading[];
}

const contentDir = (collection: Collection) => path.join(process.cwd(), "content", collection);

/** Plain heading text, the way rehype-slug sees it (markdown syntax removed). */
function headingText(raw: string): string {
  return raw
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|__|\*|_|~~)(.*?)\1/g, "$2")
    .replace(/<[^>]+>/g, "")
    .trim();
}

/** h2/h3 headings with the same ids rehype-slug gives them (it slugs every heading level). */
export function extractHeadings(body: string): Heading[] {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  let inFence = false;
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const text = headingText(match[2]);
    const id = slugger.slug(text);
    const depth = match[1].length;
    if (depth === 2 || depth === 3) headings.push({ depth, text, id });
  }
  return headings;
}

export function readingMinutes(body: string): number {
  const words = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function parseEntry<C extends Collection>(collection: C, slug: string, source: string): Entry<C> {
  const { data, content } = matter(source);
  const parsed = schemas[collection].safeParse(data);
  if (!parsed.success) {
    throw new Error(`content/${collection}/${slug}.mdx: invalid front matter: ${parsed.error.message}`);
  }
  const frontmatter = parsed.data as Frontmatter<C>;
  const sortDate = "updated" in frontmatter ? frontmatter.updated : (frontmatter as { date: string }).date;
  return {
    collection,
    slug,
    frontmatter,
    sortDate,
    readingMinutes: readingMinutes(content),
    headings: extractHeadings(content),
  };
}

/** Every entry in a collection, newest first. Returns [] when the folder doesn't exist yet. */
export async function listEntries<C extends Collection>(collection: C): Promise<Entry<C>[]> {
  "use cache";
  cacheLife("max");

  let files: string[];
  try {
    files = (await readdir(contentDir(collection))).filter((f) => f.endsWith(".mdx"));
  } catch {
    return [];
  }
  const entries = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "");
      const source = await readFile(path.join(contentDir(collection), file), "utf8");
      return parseEntry(collection, slug, source);
    }),
  );
  return entries.sort((a, b) =>
    a.sortDate < b.sortDate ? 1 : a.sortDate > b.sortDate ? -1 : a.slug.localeCompare(b.slug),
  );
}

export async function getEntry<C extends Collection>(collection: C, slug: string): Promise<Entry<C> | undefined> {
  const entries = await listEntries(collection);
  return entries.find((e) => e.slug === slug);
}

/** "2026-11-06" → "6 Nov 2026" (CLAUDE.md §6). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[m - 1]} ${y}`;
}
