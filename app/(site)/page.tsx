import type { Metadata } from "next";
import { FaqList } from "@/components/ui/faq-list";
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
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Zemmer: run your gym on one platform",
  description:
    "Gym software for India: members, QR check-in and check-out, GST billing, CRM, WhatsApp automation and an AI copilot.",
  path: "/",
  absoluteTitle: true,
});

/** Home. Rubber bands: the calculator and the footer. */
export default function HomePage() {
  return (
    <>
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
