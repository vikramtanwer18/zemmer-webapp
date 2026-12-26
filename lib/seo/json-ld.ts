import { features, memberApp } from "@/content/features";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/env";
import { cycleLabel, cycleSlug } from "@/lib/plans/derive";
import type { PlansData } from "@/lib/plans/schema";
import { absoluteUrl } from "./index";

/**
 * Structured data (schema.org). Everything here comes from content/ or the plans API. There are
 * no ratings or reviews: add them only when real, approved ones exist (CLAUDE.md §4).
 */

/** Stable ids let search engines join the pieces found on different pages. */
const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const SOFTWARE_ID = `${SITE_URL}/#software`;

export function organizationJsonLd() {
  const { company, contact, social } = site;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: site.name,
    url: SITE_URL,
    logo: absoluteUrl("/icon-512.png"),
    description: site.description,
    email: contact.supportEmail,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.postalAddress.street,
      addressLocality: company.postalAddress.city,
      addressRegion: company.postalAddress.region,
      addressCountry: company.postalAddress.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales and support",
      telephone: contact.phone,
      email: contact.supportEmail,
      areaServed: "IN",
    },
    areaServed: "IN",
    ...(social.length ? { sameAs: social.map((s) => s.href) } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": ORGANIZATION_ID },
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

const rupees = (paise: number) => (paise / 100).toFixed(2);

/** SoftwareApplication with live modules as features and one Offer per plan per billing period, from the API. */
export function softwareJsonLd(data: PlansData) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: site.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS",
    url: SITE_URL,
    description: site.description,
    image: absoluteUrl("/opengraph-image.png"),
    publisher: { "@id": ORGANIZATION_ID },
    featureList: [...features, memberApp].filter((f) => f.status === "live").map((f) => f.name),
    offers: data.plans.flatMap((plan) =>
      plan.prices.map((price) => ({
        "@type": "Offer",
        name: `${plan.name}, ${cycleLabel[price.cycle]}`,
        price: rupees(price.amountMinor),
        priceCurrency: plan.currency,
        url: absoluteUrl(`/pricing?period=${cycleSlug[price.cycle]}`),
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: rupees(price.amountMinor),
          priceCurrency: plan.currency,
          billingDuration: `P${price.months}M`,
          valueAddedTaxIncluded: data.taxInclusive,
        },
      })),
    ),
  };
}
