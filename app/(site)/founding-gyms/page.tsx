import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Container, Section } from "@/components/ui/layout";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

const programme = site.foundingGyms;

export const metadata: Metadata = pageMetadata({
  title: "Founding gyms programme",
  description:
    "Join Zemmer's founding gyms: early access in return for feedback. Read what you get, what we ask and how to apply.",
  path: "/founding-gyms",
  noindex: !programme.enabled,
});

/**
 * Plan §4.8. Only rendered when Zemmer runs the programme; every term comes from
 * content/site.ts; fill in the terms there before switching it on.
 */
export default function FoundingGymsPage() {
  if (!programme.enabled) notFound();

  return (
    <>
      <section className="pt-12 pb-12 md:pt-20 md:pb-16">
        <Container>
          <div className="max-w-[48rem]">
            <h1 className="font-display text-h1 font-extrabold">Founding gyms</h1>
            <p className="mt-6 text-lead text-graphite">
              A small group of gyms that start on Zemmer early and help shape it.
              {programme.places > 0 ? ` There are ${programme.places} places.` : ""}
            </p>
          </div>
        </Container>
      </section>

      <Section tone="paper" space="tight" className="border-y border-steel">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-h2 font-extrabold">What you get</h2>
            <ul className="mt-6 border-t border-steel">
              {programme.benefits.map((b) => (
                <li key={b} className="border-b border-steel py-4 text-body">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-h2 font-extrabold">What we ask</h2>
            <ul className="mt-6 border-t border-steel">
              {programme.asks.map((a) => (
                <li key={a} className="border-b border-steel py-4 text-body">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section space="tight">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-h2 font-extrabold">Apply for a place</h2>
          <ButtonLink href="/demo?interest=founding" size="lg" cta="founding-apply">
            Start your application
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
