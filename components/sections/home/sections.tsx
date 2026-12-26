import { ArrowUpRight, Check } from "lucide-react";
import { AppScreenshot, hasScreenshot } from "@/components/ui/app-screenshot";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { cx } from "@/components/ui/cx";
import { Container, Section } from "@/components/ui/layout";
import Link from "@/components/ui/link";
import { PlateTile } from "@/components/ui/plate-tile";
import { Price } from "@/components/ui/price";
import { TrialLine } from "@/components/ui/trial-line";
import { features, getFeature, memberApp, type Feature } from "@/content/features";
import { home } from "@/content/home";
import { proof } from "@/content/proof";
import { site } from "@/content/site";
import { signupUrl } from "@/lib/links";
import { getPlans } from "@/lib/plans";
import { featureGroups, gstNote, isIncluded, lowestMonthlyMinor } from "@/lib/plans/derive";
import { LeakageCalculator } from "./leakage-calculator";

/** Centred section intro used across the home page. */
function Intro({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="mx-auto max-w-[46rem] text-center">
      <h2 id={id} className="font-display text-h2 font-extrabold">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-lead text-graphite">{lead}</p> : null}
    </div>
  );
}

function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cx("grid gap-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-body">
          <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 size-4 shrink-0 text-plate-green" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------- hero */

export function Hero() {
  const { badge } = home.hero;
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-backdrop" />
      <Container className="relative pt-12 pb-14 text-center md:pt-16 md:pb-20">
        <Link
          href={badge.href}
          className="inline-flex items-center gap-2 rounded-full border border-steel bg-paper py-1 pr-3 pl-1 text-small font-medium hover:border-link"
        >
          <span className="rounded-full bg-plate-blue px-2 py-0.5 text-micro font-semibold text-white">
            {badge.label}
          </span>
          {badge.text}
          <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-4 text-graphite" />
        </Link>
        <h1 id="hero-title" className="mx-auto mt-6 max-w-[16ch] font-display text-display font-extrabold">
          {home.hero.title}
        </h1>
        <p className="mx-auto mt-6 max-w-[42rem] text-lead text-graphite">{home.hero.lead}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={signupUrl({ location: "home-hero" })} cta="home-hero" size="lg">
            Start free trial
          </ButtonLink>
          <ButtonLink href="/demo" cta="home-hero-demo" variant="secondary" size="lg">
            Book a demo
          </ButtonLink>
        </div>
        <TrialLine className="mt-4 text-graphite" />
        <ul className="mx-auto mt-8 flex max-w-[52rem] flex-wrap justify-center gap-x-6 gap-y-2 text-small text-graphite">
          {home.hero.proof.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <Check aria-hidden="true" strokeWidth={2.25} className="size-4 text-plate-green" />
              {item}
            </li>
          ))}
        </ul>

        {hasScreenshot("dashboard") ? (
          <AppScreenshot id="dashboard" priority className="mx-auto mt-14 max-w-[68rem] lg:mt-16" />
        ) : (
          // Until a real dashboard screenshot is added: every module, one tap away.
          <nav aria-label="Modules" className="mx-auto mt-12 max-w-[60rem]">
            <ul className="flex flex-wrap justify-center gap-2">
              {features.map((f) => (
                <li key={f.slug}>
                  <Link
                    href={`/product/${f.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-steel bg-paper py-1.5 pr-4 pl-1.5 text-small font-medium transition-colors duration-150 hover:border-link"
                  >
                    <PlateTile plate={f.plate} slug={f.slug} size={28} />
                    {f.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </section>
  );
}

/* ---------------------------------------------------------------- features */

function SpotlightCard({ feature, className }: { feature: Feature; className?: string }) {
  return (
    <article
      className={cx(
        "group relative flex flex-col overflow-hidden rounded-panel border border-steel bg-paper transition-colors duration-150 hover:border-link",
        className,
      )}
    >
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <PlateTile plate={feature.plate} slug={feature.slug} size={44} />
        <h3 className="mt-5 text-h3 font-semibold">
          <Link href={`/product/${feature.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {feature.name}
          </Link>
        </h3>
        <p className="mt-2 text-body text-graphite">{feature.description}</p>
        <CheckList items={feature.explorerFacts} className="mt-5" />
        <span className="mt-6 inline-flex items-center gap-1 text-small font-semibold text-link">
          See how it works
          <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
        </span>
      </div>
      {hasScreenshot(feature.slug) ? (
        <div className="mt-auto bg-concrete px-6 pt-6">
          <AppScreenshot id={feature.slug} expandable={false} className="rounded-b-none" />
        </div>
      ) : null}
    </article>
  );
}

export function Features() {
  const spotlight = home.features.spotlight.map(getFeature).filter((f): f is Feature => !!f);
  const more = home.features.more.map(getFeature).filter((f): f is Feature => !!f);
  // Bento: wide, narrow / three across / full width.
  const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

  return (
    <Section id="features" aria-labelledby="features-title" className="scroll-mt-16">
      <Intro id="features-title" title={home.features.title} lead={home.features.lead} />
      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {spotlight.map((f, i) => (
          <SpotlightCard key={f.slug} feature={f} className={cx(spans[i], i === 5 && "md:col-span-2")} />
        ))}
      </div>

      <h3 className="mt-14 text-center text-h3 font-semibold">{home.features.moreTitle}</h3>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {more.map((f) => (
          <li key={f.slug}>
            <Link
              href={`/product/${f.slug}`}
              className="flex h-full items-start gap-4 rounded-panel border border-steel bg-paper p-5 transition-colors duration-150 hover:border-link"
            >
              <PlateTile plate={f.plate} slug={f.slug} size={36} />
              <span>
                <span className="block text-body font-semibold">{f.name}</span>
                <span className="mt-1 block text-small text-graphite">{f.oneLiner}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 text-center">
        <TextLink href="/product">See all gym management features</TextLink>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- steps */

export function Steps() {
  return (
    <Section tone="paper" aria-labelledby="steps-title" className="border-y border-steel">
      <Intro id="steps-title" title={home.steps.title} lead={home.steps.lead} />
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {home.steps.items.map((step, i) => (
          <li key={step.title} className="rounded-panel border border-steel bg-concrete p-6">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-plate-blue font-display text-[1.5rem] leading-none font-extrabold text-white">
              {i + 1}
            </span>
            <h3 className="mt-4 text-h3 font-semibold">{step.title}</h3>
            <p className="mt-2 text-body text-graphite">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------------------------------------------------------------- calculator */

export function Calculator() {
  return (
    <Section tone="rubber" aria-labelledby="calculator-title" className="border-y border-steel">
      <div className="max-w-[44rem]">
        <h2 id="calculator-title" className="font-display text-h2 font-extrabold">
          {home.calculator.title}
        </h2>
        <p className="mt-4 text-lead text-fog">{home.calculator.lead}</p>
      </div>
      <div className="mt-10">
        <LeakageCalculator resultLabel={home.calculator.resultLabel} note={home.calculator.note} />
      </div>
      <ul className="mt-10 grid gap-4 border-t border-white/15 pt-8 md:grid-cols-3">
        {home.calculator.whatZemmerDoes.map((item) => (
          <li key={item} className="flex gap-3 text-body text-fog">
            <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 size-4 shrink-0 text-plate-yellow" />
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- member app + branches */

export function AppAndBranches() {
  return (
    <Section aria-label="Member app and multi-branch">
      <div className="grid gap-4 lg:grid-cols-2">
        <article className="flex flex-col overflow-hidden rounded-panel border border-steel bg-paper">
          <div className="p-6 md:p-8">
            <PlateTile plate={memberApp.plate} slug="member-app" size={44} />
            <h2 className="mt-5 font-display text-h2 font-extrabold">{home.memberApp.title}</h2>
            <p className="mt-3 text-body text-graphite">{home.memberApp.lead}</p>
            <CheckList items={home.memberApp.points} className="mt-5" />
            <TextLink href={memberApp.href} className="mt-6 inline-block">
              See the member app
            </TextLink>
          </div>
          {hasScreenshot("member-pass") ? (
            <div className="mt-auto bg-concrete px-6 pt-6">
              <AppScreenshot id="member-pass" frame="phone" />
            </div>
          ) : null}
        </article>
        <article className="flex flex-col overflow-hidden rounded-panel border border-steel bg-paper">
          <div className="p-6 md:p-8">
            <PlateTile plate="blue" slug="branches" size={44} />
            <h2 className="mt-5 font-display text-h2 font-extrabold">{home.multiBranch.title}</h2>
            <p className="mt-3 text-body text-graphite">{home.multiBranch.lead}</p>
            <CheckList items={home.multiBranch.points} className="mt-5" />
            <TextLink href="/solutions/multi-branch" className="mt-6 inline-block">
              Zemmer for multi-branch chains
            </TextLink>
          </div>
          {hasScreenshot("branches") ? (
            <div className="mt-auto bg-concrete p-6">
              <AppScreenshot id="branches" />
            </div>
          ) : null}
        </article>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- india */

export function BuiltForIndia() {
  return (
    <Section tone="paper" aria-labelledby="india-title" className="border-y border-steel">
      <Intro id="india-title" title={home.india.title} />
      <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {home.india.items.map((item) => (
          <li key={item.title} className="flex gap-4">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-tint text-link">
              <Check aria-hidden="true" strokeWidth={2.25} className="size-5" />
            </span>
            <span>
              <span className="block text-body font-semibold">{item.title}</span>
              <span className="mt-1 block text-small text-graphite">{item.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ---------------------------------------------------------------- proof */

/** Hidden until content/proof.ts has approved quotes (CLAUDE.md §4). */
export function Proof() {
  const quote = proof[0];
  if (quote) {
    return (
      <Section aria-label="What owners say">
        <figure className="mx-auto max-w-[52rem] text-center">
          <blockquote className="font-display text-h2 font-extrabold">&ldquo;{quote.quote}&rdquo;</blockquote>
          <figcaption className="mt-6 text-body text-graphite">
            {quote.name}, {quote.role}, {quote.gym}, {quote.city}
          </figcaption>
        </figure>
      </Section>
    );
  }
  if (site.foundingGyms.enabled) {
    return (
      <Section space="tight" aria-label="Founding gyms">
        <div className="flex flex-col items-center gap-6 text-center">
          <p className="max-w-[40rem] text-lead">
            We&apos;re choosing a small group of founding gyms to shape Zemmer with us.
          </p>
          <ButtonLink href="/founding-gyms" variant="secondary" cta="home-founding">
            About founding gyms
          </ButtonLink>
        </div>
      </Section>
    );
  }
  return null;
}

/* ---------------------------------------------------------------- pricing teaser */

/** "Member profiles" → "member profiles", but keeps acronyms like "GST" and "QR". */
function lowerFirst(s: string) {
  return /^[A-Z][A-Z]/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
}

function joinList(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export async function PricingTeaser() {
  const data = await getPlans();
  const from = lowestMonthlyMinor(data.plans);
  // "Every plan includes …": features every plan has, straight from the API.
  const shared = featureGroups(data.plans)
    .flatMap((g) => g.keys.map((key) => ({ key, label: g.labels[key] })))
    .filter(({ key }) =>
      data.plans.every(
        (p) =>
          isIncluded(p.features.find((f) => f.key === key)) &&
          p.features.find((f) => f.key === key)?.type === "BOOLEAN",
      ),
    )
    .slice(0, 4)
    .map((f) => lowerFirst(f.label));

  return (
    <Section aria-labelledby="pricing-teaser-title">
      <div className="flex flex-col items-center gap-6 rounded-panel border border-steel bg-paper p-8 text-center md:p-12">
        <h2 id="pricing-teaser-title" className="font-display text-h2 font-extrabold">
          {home.pricing.title}
        </h2>
        {from !== undefined ? (
          <p className="flex flex-wrap items-baseline justify-center gap-x-2 text-lead">
            Plans from <Price paise={from} size="lg" suffix="a month" note={gstNote(data)} />
          </p>
        ) : null}
        {shared.length ? (
          <p className="max-w-[40rem] text-body text-graphite">Every plan includes {joinList(shared)}.</p>
        ) : null}
        <div className="flex flex-col items-center gap-3">
          <ButtonLink href="/pricing" cta="home-pricing" size="lg">
            See pricing
          </ButtonLink>
          <TrialLine className="text-graphite" />
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- closing CTA */

export function ClosingCta() {
  return <CtaBand title={home.cta.title} lead={home.cta.lead} location="home-cta" />;
}
