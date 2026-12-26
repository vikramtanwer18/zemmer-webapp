import { Check } from "lucide-react";
import type { Metadata } from "next";
import { Fragment } from "react";
import { AppScreenshot, hasScreenshot } from "@/components/ui/app-screenshot";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import Link from "@/components/ui/link";
import { PlateDot } from "@/components/ui/plate";
import { PlateTile } from "@/components/ui/plate-tile";
import { featuresByPlate, memberApp } from "@/content/features";
import { solutions } from "@/content/solutions";
import { signupUrl } from "@/lib/links";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = routeMetadata("/product");

const memberAppPoints = [
  "A QR pass that refreshes every 30 seconds",
  "Check-in history and streaks",
  "Pay dues and renew from the phone",
  "Book classes and see every invoice",
];

function FactList({ facts }: { facts: readonly string[] }) {
  return (
    <ul className="grid gap-3">
      {facts.map((fact) => (
        <li key={fact} className="flex gap-3 text-body">
          <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 size-4 shrink-0 text-plate-green" />
          {fact}
        </li>
      ))}
    </ul>
  );
}

export default function ProductPage() {
  const groups = featuresByPlate();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
        ])}
      />

      <section className="pt-12 pb-12 md:pt-16 md:pb-14">
        <Container>
          <div className="max-w-[48rem]">
            <h1 className="font-display text-h1 font-extrabold">
              Every feature in Zemmer&apos;s gym management software
            </h1>
            <p className="mt-6 text-lead text-graphite">
              Each part of Zemmer does one job you do by hand today. They&apos;re grouped by the colour code painted on
              bumper plates.
            </p>
            <p className="mt-4 text-body text-graphite">
              See how they fit your kind of gym:{" "}
              {solutions.map((s, i) => (
                <Fragment key={s.slug}>
                  {i > 0 ? ", " : ""}
                  <TextLink href={`/solutions/${s.slug}`}>{s.name}</TextLink>
                </Fragment>
              ))}
              .
            </p>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-small" aria-label="Module groups">
            {groups.map((g) => (
              <li key={g.plate}>
                <a
                  href={`#group-${g.plate}`}
                  className="inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
                >
                  <PlateDot plate={g.plate} size={14} />
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {groups.map((group) => (
        <section
          key={group.plate}
          id={`group-${group.plate}`}
          aria-labelledby={`group-${group.plate}-title`}
          className="scroll-mt-20 border-t border-steel py-12 md:py-14"
        >
          <Container>
            <h2
              id={`group-${group.plate}-title`}
              className="flex items-center gap-3 font-display text-h2 font-extrabold"
            >
              <PlateDot plate={group.plate} size={22} />
              {group.label}
            </h2>
            <ul className="mt-6">
              {group.items.map((feature) => (
                <li
                  key={feature.slug}
                  className="grid gap-6 border-t border-steel/80 py-8 first:border-t-0 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="flex gap-4 lg:col-span-6">
                    <PlateTile plate={feature.plate} slug={feature.slug} size={40} />
                    <div>
                      <h3 className="text-h3 font-semibold">
                        <Link href={`/product/${feature.slug}`} className="underline-offset-4 hover:underline">
                          {feature.name}
                        </Link>
                      </h3>
                      <p className="mt-2 max-w-[52ch] text-body text-graphite">{feature.description}</p>
                    </div>
                  </div>
                  <div className="lg:col-span-5 lg:col-start-8">
                    {hasScreenshot(feature.slug) ? (
                      <AppScreenshot id={feature.slug} className="max-w-[28rem]" />
                    ) : (
                      <FactList facts={feature.explorerFacts} />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}

      <Section tone="paper" aria-labelledby="member-app-title" className="border-t border-steel">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <PlateTile plate={memberApp.plate} slug="member-app" size={40} />
            <h2 id="member-app-title" className="mt-5 font-display text-h2 font-extrabold">
              And the app your members carry
            </h2>
            <p className="mt-4 text-lead text-graphite">
              Members open a link and get their QR pass, dues, class bookings and invoices on their phone. No app store,
              nothing to download.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={memberApp.href} variant="secondary" cta="product-member-app">
                See the member app
              </ButtonLink>
              <ButtonLink href={signupUrl({ location: "product-member-app" })} cta="product-member-app-trial">
                Start free trial
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {hasScreenshot("member-pass") ? (
              <AppScreenshot id="member-pass" frame="phone" />
            ) : (
              <div className="rounded-panel border border-steel bg-concrete p-6 md:p-8">
                <FactList facts={memberAppPoints} />
              </div>
            )}
          </div>
        </div>
      </Section>

      <CtaBand location="product-cta" />
    </>
  );
}
