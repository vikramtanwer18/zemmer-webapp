import type { Metadata } from "next";
import { pageSeo, type SeoPath } from "@/content/seo";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/env";

export interface PageMeta {
  /** 50 to 60 characters including " | Zemmer", which is added here. */
  title: string;
  /** 140 to 155 characters. */
  description: string;
  /** Path starting with "/", used for the canonical URL. */
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  /** Set when the route has its own opengraph-image file, so that file is used. */
  ownImage?: boolean;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/** Builds per-page metadata: title with the brand, canonical, en-IN locale, Open Graph and Twitter cards. */
export function pageMetadata(meta: PageMeta): Metadata {
  const title = `${meta.title} | ${site.name}`;
  return {
    title: { absolute: title },
    description: meta.description,
    alternates: { canonical: absoluteUrl(meta.path) },
    robots: meta.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description: meta.description,
      url: absoluteUrl(meta.path),
      siteName: site.name,
      locale: "en_IN",
      type: meta.type ?? "website",
      // A page's openGraph replaces the inherited one, so name the default image here,
      // unless the route draws its own (opengraph-image file next to the page).
      ...(meta.ownImage
        ? {}
        : {
            images: [
              {
                url: "/opengraph-image.png",
                width: 1200,
                height: 630,
                alt: `${site.name}: gym management software for India`,
              },
            ],
          }),
      ...(meta.publishedTime ? { publishedTime: meta.publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: meta.description,
    },
  };
}

/** Metadata for a route in content/seo.ts. Pass `overrides` for what is only known at build time. */
export function routeMetadata(
  path: SeoPath,
  overrides: Partial<Pick<PageMeta, "description" | "noindex" | "ownImage">> = {},
): Metadata {
  const { title, description } = pageSeo[path];
  return pageMetadata({ title, description, path, ...overrides });
}
