import type { Metadata } from "next";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/env";

export interface PageMeta {
  /** Under 60 characters including " | Zemmer". */
  title: string;
  /** Under 155 characters. */
  description: string;
  /** Path starting with "/", used for the canonical URL. */
  path: string;
  noindex?: boolean;
  /** Use the title as-is, without the " | Zemmer" suffix (home page). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  /** Set when the route has its own opengraph-image file, so that file is used. */
  ownImage?: boolean;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/** Builds per-page metadata: canonical, en-IN locale, Open Graph and Twitter cards. */
export function pageMetadata(meta: PageMeta): Metadata {
  const title = meta.absoluteTitle ? meta.title : `${meta.title} | ${site.name}`;
  return {
    title: meta.absoluteTitle ? { absolute: meta.title } : meta.title,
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

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: SITE_URL,
    logo: absoluteUrl("/icon-512.png"),
    email: site.contact.supportEmail,
    areaServed: "IN",
    sameAs: site.social.map((s) => s.href),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
