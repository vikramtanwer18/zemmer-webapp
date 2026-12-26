import { DOMAIN } from "@/lib/env";

/**
 * Company details, contacts and navigation. Edit text here, not in components.
 * Anything left empty is hidden on the site rather than shown as a placeholder.
 */
export const site = {
  name: "Zemmer",
  description:
    "Gym management software for India: memberships, GST bills, UPI payments, QR check-ins, CRM, WhatsApp automation and an AI business copilot.",

  company: {
    /** Name shown in the footer, copyright and legal pages. */
    legalName: "Zemmer",
    address: "SB-8A, Rajni Vihar, Jaipur, Rajasthan, India",
    city: "Jaipur",
    /** The same address in parts, for structured data. Keep it in step with `address`. */
    postalAddress: { street: "SB-8A, Rajni Vihar", city: "Jaipur", region: "Rajasthan", country: "IN" },
  },

  contact: {
    supportEmail: `support@${DOMAIN}`,
    /** Sales and support share one inbox and one number. */
    salesEmail: `support@${DOMAIN}`,
    /** E.164, used for tel: links. */
    phone: "+919352745868",
    phoneDisplay: "+91 93527 45868",
    /** Digits only, used for wa.me links. */
    whatsapp: "919352745868",
    supportHours: "9 am to 7 pm IST",
  },

  social: [] as { label: string; href: string }[],

  /** Shown above the header when `enabled`. Keep it to one sentence. */
  announcement: {
    enabled: false,
    text: "",
    href: "",
  },

  /** Founding-gyms programme (plan §4.8). The page stays hidden while `enabled` is false. */
  foundingGyms: {
    enabled: false,
    places: 0,
    benefits: [] as string[],
    asks: [] as string[],
  },

  /** Sections that stay hidden (no menu links, no sitemap, pages return 404) until there's content. */
  sections: {
    blog: false,
    changelog: false,
  },

  /** Success message after a demo request. */
  demoResponsePromise: "We'll call you soon to fix a time that suits you.",
} as const;

export const telHref = `tel:${site.contact.phone}`;
export const whatsappHref = `https://wa.me/${site.contact.whatsapp}`;

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export const solutionsNav: NavLink[] = [
  { label: "Independent gyms", href: "/solutions/independent-gyms", description: "One location, run by the owner" },
  { label: "Multi-branch chains", href: "/solutions/multi-branch", description: "Two to ten branches, one login" },
  { label: "Studios", href: "/solutions/studios", description: "Yoga, Pilates, dance, martial arts, CrossFit" },
  {
    label: "Personal training",
    href: "/solutions/personal-training",
    description: "PT studios and independent trainers",
  },
];

export const resourcesNav: NavLink[] = [
  ...(site.sections.blog ? [{ label: "Blog", href: "/blog", description: "Guides for gym owners" }] : []),
  ...(site.sections.changelog
    ? [{ label: "Changelog", href: "/changelog", description: "What shipped, newest first" }]
    : []),
  { label: "Security", href: "/security", description: "How your gym's data is protected" },
  { label: "Why Zemmer", href: "/why-zemmer", description: "Compared with registers and desktop software" },
];

export const companyNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Book a demo", href: "/demo" },
];

export const legalNav: NavLink[] = [
  { label: "Privacy policy", href: "/legal/privacy" },
  { label: "Terms of service", href: "/legal/terms" },
  { label: "Refund and cancellation", href: "/legal/refund-cancellation" },
  { label: "Cookie notice", href: "/legal/cookies" },
];
