import { Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { AppScreenshot, hasScreenshot } from "@/components/ui/app-screenshot";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { cx } from "@/components/ui/cx";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import Link from "@/components/ui/link";
import { plateBg, PlateDot, PlateTag } from "@/components/ui/plate";
import { PlateTile } from "@/components/ui/plate-tile";
import { TrialLine } from "@/components/ui/trial-line";
import { features, getFeature, isIndexable, type Feature } from "@/content/features";
import { isSeoPath } from "@/content/seo";
import { solutionsForModule } from "@/content/solutions";
import { signupUrl } from "@/lib/links";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

type Props = { params: Promise<{ module: string }> };

export function generateStaticParams() {
  return features.map((f) => ({ module: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module } = await params;
  const feature = getFeature(module);
  if (!feature) return {};
  const path = `/product/${feature.slug}`;
  return isSeoPath(path) ? routeMetadata(path, { ownImage: true, noindex: !isIndexable(feature) }) : {};
}

/** Shown in the hero until a real screenshot of this module is added (content/screenshots.ts). */
function HighlightsPanel({ feature }: { feature: Feature }) {
  return (
    <div className="overflow-hidden rounded-panel border border-steel bg-paper">
      <div aria-hidden="true" className={cx("h-1", plateBg[feature.plate])} />
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-4">
          <PlateTile plate={feature.plate} slug={feature.slug} size={48} />
          <p className="text-h3 font-semibold">{feature.name}</p>
        </div>
        <ul className="mt-6 grid gap-4 border-t border-steel pt-6">
          {feature.explorerFacts.map((fact) => (
            <li key={fact} className="flex gap-3 text-body">
              <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 size-4 shrink-0 text-plate-green" />
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default async function ModulePage({ params }: Props) {
  const { module } = await params;
  const feature = getFeature(module);
  if (!feature) notFound();

  const related = feature.related
    .map((slug) => getFeature(slug))
    .filter((f) => f !== undefined)
    .slice(0, 3);
  const fits = solutionsForModule(feature.slug);
  const location = `module-${feature.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Product", path: "/product" },
          { name: feature.name, path: `/product/${feature.slug}` },
        ])}
      />

      {/* Hero: a real screenshot of the module when one is configured, otherwise its highlights. */}
      <section className="pt-8 pb-14 md:pt-12 md:pb-16 lg:pb-20">
        <Container>
          <nav aria-label="Breadcrumb" className="text-small text-graphite">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/product" className="underline-offset-4 hover:text-ink hover:underline">
                  Product
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {feature.name}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <PlateTag plate={feature.plate}>{feature.name}</PlateTag>
              <h1 className="mt-5 font-display text-h1 font-extrabold">{feature.hero.title}</h1>
              <p className="mt-6 max-w-[34rem] text-lead text-graphite">{feature.hero.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={signupUrl({ location })} size="lg" cta={location}>
                  Start free trial
                </ButtonLink>
                <ButtonLink href="/pricing" variant="secondary" size="lg" cta={`${location}-pricing`}>
                  See pricing
                </ButtonLink>
              </div>
              <TrialLine className="mt-4 text-graphite" />
            </div>

            <div className="lg:col-span-7">
              <div className="mx-auto max-w-[40rem] lg:mr-0">
                {hasScreenshot(feature.slug) ? (
                  <AppScreenshot id={feature.slug} priority />
                ) : (
                  <HighlightsPanel feature={feature} />
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section space="tight" aria-labelledby="problem-title">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="problem-title" className="font-display text-h2 font-extrabold lg:col-span-4">
            How it goes today
          </h2>
          <p className="max-w-[60ch] text-lead text-graphite lg:col-span-8">{feature.problem}</p>
        </div>
      </Section>

      <Section aria-labelledby="how-title" className="border-t border-steel">
        <h2 id="how-title" className="font-display text-h2 font-extrabold">
          How {feature.topic} works
        </h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {feature.steps.map((step, i) => (
            <li key={step.title} className="flex gap-5 rounded-panel border border-steel bg-paper p-6">
              <span
                aria-hidden="true"
                className="font-display text-[2.5rem] leading-none font-extrabold text-graphite tabular"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-h3 font-semibold">{step.title}</h3>
                <p className="mt-2 text-body text-graphite">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="paper" aria-labelledby="details-title" className="border-y border-steel">
        <h2 id="details-title" className="font-display text-h2 font-extrabold">
          What {feature.topic} includes
        </h2>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {feature.details.map((detail) => (
            <li key={detail} className="flex gap-4 border-t border-steel py-5">
              <PlateDot plate={feature.plate} size={12} className="mt-1.5" />
              <span className="text-body">{detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      {related.length > 0 ? (
        <Section space="tight" aria-labelledby="related-title">
          <h2 id="related-title" className="font-display text-h2 font-extrabold">
            Works well with
          </h2>
          <ul className="mt-8 border-t border-steel">
            {related.map((r) => (
              <li key={r.slug} className="border-b border-steel">
                <Link href={`/product/${r.slug}`} className="group flex items-start gap-4 py-5 md:items-center">
                  <PlateTile plate={r.plate} slug={r.slug} size={36} />
                  <span className="grid flex-1 gap-1 md:grid-cols-12 md:items-center md:gap-8">
                    <span className="text-body font-semibold group-hover:underline md:col-span-4">{r.name}</span>
                    <span className="text-body text-graphite md:col-span-8">{r.oneLiner}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {fits.length > 0 ? (
            <p className="mt-6 text-body text-graphite">
              See Zemmer for your kind of gym:{" "}
              {fits.map((s, i) => (
                <Fragment key={s.slug}>
                  {i > 0 ? ", " : ""}
                  <TextLink href={`/solutions/${s.slug}`}>{s.name}</TextLink>
                </Fragment>
              ))}
              .
            </p>
          ) : null}
        </Section>
      ) : null}

      <Section space="tight" aria-labelledby="faq-title" className="border-t border-steel">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="faq-title" className="font-display text-h2 font-extrabold lg:col-span-4">
            Questions about {feature.topic}
          </h2>
          <FaqList items={feature.faq} className="lg:col-span-8" />
        </div>
      </Section>

      <CtaBand location={`${location}-cta`} />
    </>
  );
}
