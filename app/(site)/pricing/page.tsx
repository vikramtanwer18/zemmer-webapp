import type { Metadata } from "next";
import { ComparisonTable } from "@/components/pricing/comparison-table";
import { PricingExplorer } from "@/components/pricing/pricing-explorer";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { TrialLine } from "@/components/ui/trial-line";
import { pricingFaq } from "@/content/faq";
import { site } from "@/content/site";
import { getPlans, type PlansData } from "@/lib/plans";
import { cycleLabel, cycleSlug, featureOf, gstNote } from "@/lib/plans/derive";
import { formatCount } from "@/lib/plans/format";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Pricing: gym software plans in INR",
  description:
    "Zemmer plans for single gyms and chains, priced in rupees. Compare members, branches and features, then start a free trial.",
  path: "/pricing",
});

function rupees(paise: number): string {
  return (paise / 100).toFixed(2);
}

/** SoftwareApplication with one Offer per plan per billing period, all from the API. */
function softwareJsonLd(data: PlansData) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS",
    url: absoluteUrl("/pricing"),
    description: site.description,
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

/** "5,000 to 20,000 WhatsApp messages a month", from the plans that include WhatsApp. */
function whatsappAllowance(data: PlansData): string | null {
  const values = data.plans
    .map((p) => featureOf(p, "whatsapp.monthly_messages")?.value)
    .filter((v): v is number => typeof v === "number" && v > 0);
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  return min === max ? formatCount(min) : `${formatCount(min)} to ${formatCount(max)}`;
}

export default async function PricingPage() {
  const data = await getPlans();
  const allowance = whatsappAllowance(data);

  return (
    <>
      <section className="pt-12 pb-16 md:pt-16 md:pb-24 lg:pt-20">
        <Container>
          <div className="max-w-[46rem]">
            <h1 className="font-display text-h1 font-extrabold">Simple plans for every size of gym</h1>
            <div className="mt-5 grid gap-1 text-lead text-graphite">
              <TrialLine className="text-lead text-ink" />
              <p>{data.taxInclusive ? "All prices in INR, including GST." : "All prices in INR, excluding 18% GST."}</p>
            </div>
          </div>
          <div className="mt-12">
            <PricingExplorer plans={data.plans} taxNote={gstNote(data)} />
          </div>
        </Container>
      </section>

      <Section tone="paper" space="tight" aria-labelledby="not-in-price">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="not-in-price" className="font-display text-h2 font-extrabold">
              What is not in the price
            </h2>
          </div>
          <ul className="grid gap-6 lg:col-span-8 lg:grid-cols-2">
            <li className="border-t border-steel pt-4">
              <h3 className="text-body font-semibold">Meta&apos;s WhatsApp charges</h3>
              <p className="mt-2 text-graphite">
                {allowance ? `Plans with WhatsApp include ${allowance} messages a month from Zemmer. ` : ""}
                Meta also charges for WhatsApp conversations and bills your own WhatsApp Business account directly.
                Those charges are not part of your Zemmer plan.
              </p>
            </li>
            <li className="border-t border-steel pt-4">
              <h3 className="text-body font-semibold">Payment gateway fees</h3>
              <p className="mt-2 text-graphite">
                Razorpay&apos;s payment gateway fees on UPI and card payments are charged by Razorpay to your own
                account. Zemmer doesn&apos;t add anything on top.
              </p>
            </li>
          </ul>
        </div>
      </Section>

      <Section id="compare-plans" aria-labelledby="compare">
        <SectionHeading id="compare" title="Compare plans" lead="Everything each plan includes, side by side." />
        <div className="mt-10">
          <ComparisonTable plans={data.plans} />
        </div>
      </Section>

      <Section tone="rubber" space="tight" aria-labelledby="chains">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 id="chains" className="font-display text-h2 font-extrabold">
              Moving a chain of branches?
            </h2>
            <p className="mt-4 max-w-[60ch] text-lead text-fog">
              Talk to us about your branches, staff and members. We&apos;ll help pick the plan and move your data
              across.
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <ButtonLink href="/demo?interest=chain" cta="pricing-chains" size="lg" onDark>
              Talk to sales
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="pricing-faq">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="pricing-faq" className="font-display text-h2 font-extrabold">
              Questions about pricing
            </h2>
            <p className="mt-4 text-graphite">
              Read the full <TextLink href="/legal/refund-cancellation">refund and cancellation policy</TextLink>.
            </p>
          </div>
          <FaqList items={pricingFaq} className="lg:col-span-8" />
        </div>
      </Section>

      <CtaBand location="pricing-cta" />

      <JsonLd data={softwareJsonLd(data)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
    </>
  );
}
