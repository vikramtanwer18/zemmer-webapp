import type { Metadata } from "next";
import Link from "@/components/ui/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { AppScreenshot, hasScreenshot } from "@/components/ui/app-screenshot";
import { PlateTile } from "@/components/ui/plate-tile";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import { Price } from "@/components/ui/price";
import { TrialLine } from "@/components/ui/trial-line";
import { getFeature } from "@/content/features";
import { isSeoPath } from "@/content/seo";
import { solutions, getSolution } from "@/content/solutions";
import { signupUrl } from "@/lib/links";
import { getPlans } from "@/lib/plans";
import { gstNote, isIncluded, planLimits, priceFor } from "@/lib/plans/derive";
import { limitText } from "@/components/pricing/limit-text";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  const path = `/solutions/${solution.slug}`;
  return isSeoPath(path) ? routeMetadata(path) : {};
}

/** The plan that usually fits, read from the plans API by code. Renders nothing if the code is gone. */
async function RecommendedPlan({ code, reason, location }: { code: string; reason: string; location: string }) {
  const data = await getPlans();
  const plan = data.plans.find((p) => p.code === code);
  const monthly = plan ? priceFor(plan, "MONTHLY") : undefined;
  if (!plan || !monthly) return null;

  return (
    <Section tone="paper" space="tight" aria-labelledby="plan-title" className="border-y border-steel">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="plan-title" className="font-display text-h2 font-extrabold">
            The plan that usually fits
          </h2>
          <p className="mt-4 text-lead text-graphite">{reason}</p>
        </div>
        <div className="rounded-panel border border-steel p-6 lg:col-span-6 lg:col-start-7">
          <div className="text-h3 font-semibold">{plan.name}</div>
          {plan.description ? <p className="mt-1 text-body text-graphite">{plan.description}</p> : null}
          <Price
            paise={monthly.amountMinor}
            size="lg"
            suffix="a month, billed monthly"
            note={gstNote(data)}
            className="mt-5"
          />
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-small text-graphite tabular">
            {planLimits(plan)
              .filter(isIncluded)
              .map((f) => (
                <li key={f.key}>{limitText(f)}</li>
              ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href={signupUrl({ plan: plan.code, location })} cta={location}>
              Start free trial
            </ButtonLink>
            <TextLink href="/pricing">Compare all plans</TextLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  const location = `solution-${solution.slug}`;
  const branches = getFeature("branches");

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: solution.name, path: `/solutions/${solution.slug}` },
        ])}
      />

      <section className="pt-12 pb-14 md:pt-16 md:pb-16">
        <Container>
          <div className="max-w-[52rem]">
            <nav aria-label="Breadcrumb" className="text-small text-graphite">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="underline-offset-4 hover:text-ink hover:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {solution.name}
                </li>
              </ol>
            </nav>
            <h1 className="mt-8 font-display text-h1 font-extrabold">{solution.hero.title}</h1>
            <p className="mt-6 max-w-[40rem] text-lead text-graphite">{solution.hero.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={signupUrl({ location })} size="lg" cta={location}>
                Start free trial
              </ButtonLink>
              <ButtonLink href="/demo" variant="secondary" size="lg" cta={`${location}-demo`}>
                Book a demo
              </ButtonLink>
            </div>
            <TrialLine className="mt-4 text-graphite" />
          </div>
        </Container>
      </section>

      <Section space="tight" aria-labelledby="situation-title" className="border-t border-steel">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <h2 id="situation-title" className="font-display text-h2 font-extrabold lg:col-span-4">
            Who it&apos;s for
          </h2>
          <p className="max-w-[60ch] text-lead text-graphite lg:col-span-8">{solution.situation}</p>
        </div>
      </Section>

      <Section aria-labelledby="problems-title" className="border-t border-steel">
        <h2 id="problems-title" className="font-display text-h2 font-extrabold">
          Three problems Zemmer takes off your desk
        </h2>
        <ul className="mt-10 grid gap-12">
          {solution.problems.map((problem) => {
            const mods = problem.modules.map((m) => getFeature(m)).filter((f) => f !== undefined);
            return (
              <li key={problem.title} className="grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="text-h3 font-semibold">{problem.title}</h3>
                  <p className="mt-3 text-body text-graphite">{problem.body}</p>
                </div>
                <ul className="grid gap-3 lg:col-span-6 lg:col-start-7">
                  {mods.map((m) => (
                    <li key={m.slug}>
                      <Link
                        href={`/product/${m.slug}`}
                        className="group flex items-start gap-4 rounded-panel border border-steel bg-paper p-4 transition-colors duration-150 hover:border-link"
                      >
                        <PlateTile plate={m.plate} slug={m.slug} size={36} />
                        <span>
                          <span className="block text-body font-semibold group-hover:underline">{m.name}</span>
                          <span className="mt-1 block text-small text-graphite">{m.explorerFacts[0]}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Section>

      {solution.multiBranch ? (
        <Section aria-labelledby="branches-title" className="border-t border-steel">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="branches-title" className="font-display text-h2 font-extrabold">
                Compare branches, control access
              </h2>
              <p className="mt-4 text-lead text-graphite">
                Every branch&apos;s day on one screen, and each person on your team limited to the branch they work at.
              </p>
              <ul className="mt-8 border-t border-steel">
                {(branches?.details ?? []).slice(0, 4).map((d) => (
                  <li key={d} className="border-b border-steel py-4 text-body">
                    {d}
                  </li>
                ))}
                <li className="border-b border-steel py-4 text-body">
                  Managers see their own branch by default; you decide who sees more.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {hasScreenshot("branches") ? (
                <AppScreenshot id="branches" />
              ) : branches ? (
                <div className="rounded-panel border border-steel bg-paper p-6 md:p-8">
                  <div className="flex items-center gap-4">
                    <PlateTile plate={branches.plate} slug={branches.slug} size={48} />
                    <p className="text-h3 font-semibold">{branches.name}</p>
                  </div>
                  <ul className="mt-6 grid gap-4 border-t border-steel pt-6">
                    {branches.explorerFacts.map((fact) => (
                      <li key={fact} className="flex gap-3 text-body">
                        <Check
                          aria-hidden="true"
                          strokeWidth={2.25}
                          className="mt-1 size-4 shrink-0 text-plate-green"
                        />
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </Section>
      ) : null}

      <RecommendedPlan code={solution.planCode} reason={solution.planReason} location={`${location}-plan`} />

      {solution.multiBranch ? (
        <Section tone="rubber" space="tight" aria-labelledby="chains-title">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="chains-title" className="font-display text-h2 font-extrabold">
                More than ten branches?
              </h2>
              <p className="mt-3 text-lead text-fog">
                We&apos;ll set up a plan and an onboarding schedule for your chain.
              </p>
            </div>
            <ButtonLink href="/demo?interest=chain" onDark size="lg" cta={`${location}-chains`}>
              Talk to sales
            </ButtonLink>
          </div>
        </Section>
      ) : null}

      <Section space="tight" aria-labelledby="faq-title">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="faq-title" className="font-display text-h2 font-extrabold lg:col-span-4">
            Questions about Zemmer for {solution.name.toLowerCase()}
          </h2>
          <FaqList items={solution.faq} className="lg:col-span-8" />
        </div>
      </Section>

      <CtaBand location={`${location}-cta`} />
    </>
  );
}
