import type { MetadataRoute } from "next";
import { features, isIndexable } from "@/content/features";
import { proof } from "@/content/proof";
import { legalNav, site, solutionsNav } from "@/content/site";
import { listEntries } from "@/lib/content/mdx";
import { absoluteUrl } from "@/lib/seo";

/**
 * Only indexable pages (plan §8): no coming-soon modules and no drafts.
 * Pages that are noindex must never appear here.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, changelog, legal] = await Promise.all([
    listEntries("blog"),
    listEntries("changelog"),
    listEntries("legal"),
  ]);

  const publishedPosts = site.sections.blog ? posts.filter((p) => !p.frontmatter.draft) : [];
  const publishedChangelog = site.sections.changelog ? changelog.filter((e) => !e.frontmatter.draft) : [];
  const draftLegal = new Set(legal.filter((e) => e.frontmatter.draft).map((e) => `/legal/${e.slug}`));

  const paths: { path: string; lastModified?: string; priority?: number }[] = [
    { path: "/", priority: 1 },
    { path: "/pricing", priority: 0.9 },
    { path: "/product", priority: 0.8 },
    ...features.filter(isIndexable).map((f) => ({ path: `/product/${f.slug}`, priority: 0.8 })),
    { path: "/member-app", priority: 0.7 },
    ...solutionsNav.map((s) => ({ path: s.href, priority: 0.7 })),
    { path: "/why-zemmer", priority: 0.7 },
    { path: "/demo", priority: 0.8 },
    { path: "/contact", priority: 0.5 },
    { path: "/about", priority: 0.5 },
    { path: "/security", priority: 0.6 },
    ...(site.foundingGyms.enabled ? [{ path: "/founding-gyms", priority: 0.6 }] : []),
    ...(proof.length > 0 ? [{ path: "/customers", priority: 0.6 }] : []),
    ...(publishedPosts.length ? [{ path: "/blog", priority: 0.6 }] : []),
    ...publishedPosts.map((p) => ({ path: `/blog/${p.slug}`, lastModified: p.frontmatter.date, priority: 0.5 })),
    ...(publishedChangelog.length
      ? [{ path: "/changelog", lastModified: publishedChangelog[0].frontmatter.date, priority: 0.4 }]
      : []),
    // Legal pages stay linked in the footer either way; they enter the sitemap once reviewed.
    ...legalNav
      .filter((l) => !draftLegal.has(l.href))
      .map((l) => {
        const entry = legal.find((e) => `/legal/${e.slug}` === l.href);
        return { path: l.href, lastModified: entry?.frontmatter.updated, priority: 0.3 };
      }),
  ];

  return paths.map(({ path, lastModified, priority }) => ({
    url: absoluteUrl(path),
    ...(lastModified ? { lastModified } : {}),
    ...(priority !== undefined ? { priority } : {}),
  }));
}
