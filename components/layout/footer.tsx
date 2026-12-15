import { cacheLife } from "next/cache";
import Link from "@/components/ui/link";
import { features, memberApp } from "@/content/features";
import {
  companyNav,
  legalNav,
  resourcesNav,
  site,
  solutionsNav,
  telHref,
  whatsappHref,
  type NavLink,
} from "@/content/site";
import { Wordmark } from "./wordmark";

function FooterColumn({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="text-small font-semibold text-white">{title}</h2>
      <ul className="mt-4 grid gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-small text-fog hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** Rubber band footer (plan §3.2). Counts as one of the page's two rubber bands. */
export function SiteFooter() {
  const productLinks: NavLink[] = [
    ...features.map((f) => ({ label: f.shortName, href: `/product/${f.slug}` })),
    { label: memberApp.name, href: memberApp.href },
    { label: "All features", href: "/product" },
  ];

  return (
    <footer className="on-rubber bg-rubber text-white">
      <div className="container-site py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark onDark />
            <address className="mt-6 grid gap-1 text-small text-fog not-italic">
              <span>{site.company.address}</span>
              <a
                href={`mailto:${site.contact.supportEmail}`}
                className="mt-3 inline-flex min-h-6 w-fit items-center text-white underline-offset-4 hover:underline"
              >
                {site.contact.supportEmail}
              </a>
              <a
                href={telHref}
                className="inline-flex min-h-6 w-fit items-center text-white tabular underline-offset-4 hover:underline"
              >
                {site.contact.phoneDisplay}
              </a>
              <a
                href={whatsappHref}
                className="inline-flex min-h-6 w-fit items-center text-white underline-offset-4 hover:underline"
              >
                Chat on WhatsApp
              </a>
              <span>Support {site.contact.supportHours}</span>
            </address>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            <FooterColumn title="Product" links={productLinks} />
            <FooterColumn title="Solutions" links={solutionsNav} />
            <FooterColumn title="Company" links={companyNav} />
            <FooterColumn title="Resources" links={[...resourcesNav, { label: "Pricing", href: "/pricing" }]} />
            <FooterColumn title="Legal" links={legalNav} />
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-2 border-t border-white/15 pt-6 text-small text-fog sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {site.company.legalName}
          </p>
          <p>Prices in INR, including GST.</p>
        </div>
      </div>
    </footer>
  );
}
