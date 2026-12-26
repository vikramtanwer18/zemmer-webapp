import type { Metadata } from "next";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { Section } from "@/components/ui/layout";
import {
  AppAndBranches,
  BuiltForIndia,
  Calculator,
  ClosingCta,
  Features,
  Hero,
  PricingTeaser,
  Proof,
  Steps,
} from "@/components/sections/home/sections";
import { homeFaq } from "@/content/faq";
import { home } from "@/content/home";
import { getPlans } from "@/lib/plans";
import { routeMetadata } from "@/lib/seo";
import { softwareJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = routeMetadata("/");

/** Home. Rubber bands: the calculator and the footer. */
export default async function HomePage() {
  const plans = await getPlans();

  return (
    <>
      <JsonLd data={softwareJsonLd(plans)} />
      <Hero />
      <Features />
      <Steps />
      <Calculator />
      <AppAndBranches />
      <BuiltForIndia />
      <Proof />
      <PricingTeaser />
      <Section aria-labelledby="faq-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="faq-title" className="font-display text-h2 font-extrabold lg:col-span-4">
            {home.faqTitle}
          </h2>
          <div className="lg:col-span-8">
            <FaqList items={homeFaq} />
          </div>
        </div>
      </Section>
      <ClosingCta />
    </>
  );
}
