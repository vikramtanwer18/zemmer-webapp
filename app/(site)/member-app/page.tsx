import { Check } from "lucide-react";
import type { Metadata } from "next";
import { AppScreenshot, hasScreenshot } from "@/components/ui/app-screenshot";
import { ButtonLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { FaqList } from "@/components/ui/faq-list";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import { PlateTile } from "@/components/ui/plate-tile";
import { TrialLine } from "@/components/ui/trial-line";
import { getFeature, memberApp } from "@/content/features";
import type { FaqItem } from "@/content/types";
import { signupUrl } from "@/lib/links";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gym member app, no app store needed",
  description:
    "A member app that installs from a link: QR check-in pass, dues and renewals by UPI, class booking and GST invoices on the member's phone.",
  path: "/member-app",
});

const points = [
  {
    title: "No app store",
    body: "Members open a link you send and add Zemmer to their home screen. It works on low-end Android phones.",
  },
  {
    title: "Check in without signal",
    body: "The pass opens offline, so members can still check in at a desk where the network drops.",
  },
  {
    title: "One app across gyms",
    body: "If a member trains at two gyms that use Zemmer, both passes are in the same app, under the same mobile number.",
  },
];

/** What members can do in the app. `screenshot` is the slot id in content/screenshots.ts. */
const capabilities = [
  {
    screenshot: "member-pass",
    module: "attendance",
    title: "A QR pass for the desk",
    body: "Members show their pass at the desk to check in and out. The code refreshes every 30 seconds, so a shared screenshot won't work.",
  },
  {
    screenshot: "member-history",
    module: "attendance",
    title: "Check-ins and streak",
    body: "Every visit with the time and branch, and how many days in a row they've trained.",
  },
  {
    screenshot: "member-pay",
    module: "billing",
    title: "Pay dues and renew",
    body: "Members clear dues or renew by UPI or card, straight into your Razorpay account.",
  },
  {
    screenshot: "member-booking",
    module: "classes",
    title: "Book a class",
    body: "Members book within their plan's limit and join the waitlist when a class is full.",
  },
  {
    screenshot: "member-invoices",
    module: "billing",
    title: "Invoices",
    body: "Every GST invoice is in the app, ready to download.",
  },
];

const faq: FaqItem[] = [
  {
    q: "How do members get the app?",
    a: "You share a link from Zemmer, by WhatsApp or SMS. The member logs in with their mobile number and adds the app to their home screen.",
  },
  {
    q: "Will my older members manage it?",
    a: "The app opens straight to the pass. Members who don't want it can still be checked in by name at the desk.",
  },
  {
    q: "Is the member app included in my plan?",
    a: "Yes. It's part of every plan; see pricing for the current list.",
  },
];

export default function MemberAppPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Member app", path: "/member-app" },
        ])}
      />

      <section className="pt-12 pb-14 md:pt-16 md:pb-16 lg:pb-20">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <PlateTile plate={memberApp.plate} slug="member-app" size={40} />
            <h1 className="mt-5 font-display text-h1 font-extrabold">
              A gym pass that lives on the member&apos;s phone
            </h1>
            <p className="mt-6 max-w-[34rem] text-lead text-graphite">
              Members open a link and get their QR pass, dues, class bookings and invoices. Nothing to download from an
              app store, nothing for your desk to install.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={signupUrl({ location: "member-app" })} size="lg" cta="member-app">
                Start free trial
              </ButtonLink>
              <ButtonLink href="/demo" variant="secondary" size="lg" cta="member-app-demo">
                Book a demo
              </ButtonLink>
            </div>
            <TrialLine className="mt-4 text-graphite" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            {hasScreenshot("member-pass") ? (
              <AppScreenshot id="member-pass" frame="phone" priority />
            ) : (
              <div className="rounded-panel border border-steel bg-paper p-6 md:p-8">
                <p className="text-h3 font-semibold">In the member&apos;s pocket</p>
                <ul className="mt-6 grid gap-4 border-t border-steel pt-6">
                  {capabilities.map((c) => (
                    <li key={c.title} className="flex gap-3 text-body">
                      <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 size-4 shrink-0 text-plate-green" />
                      {c.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>

      <Section tone="paper" space="tight" aria-labelledby="points-title" className="border-y border-steel">
        <h2 id="points-title" className="sr-only">
          Why members use it
        </h2>
        <ul className="grid gap-8 md:grid-cols-3 md:gap-12">
          {points.map((p) => (
            <li key={p.title} className="border-t-2 border-ink pt-5">
              <h3 className="text-h3 font-semibold">{p.title}</h3>
              <p className="mt-2 text-body text-graphite">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="screens-title">
        <div className="max-w-[44rem]">
          <h2 id="screens-title" className="font-display text-h2 font-extrabold">
            What members can do
          </h2>
          <p className="mt-4 text-lead text-graphite">
            The things members ask the desk about most, on their own phone.
          </p>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {capabilities.map((c) => {
            const mod = getFeature(c.module);
            return (
              <li key={c.title} className="flex flex-col gap-5 rounded-panel border border-steel bg-paper p-6">
                {hasScreenshot(c.screenshot) ? <AppScreenshot id={c.screenshot} frame="phone" /> : null}
                <div>
                  {mod ? <PlateTile plate={mod.plate} slug={mod.slug} size={36} /> : null}
                  <h3 className="mt-4 text-h3 font-semibold">{c.title}</h3>
                  <p className="mt-2 text-body text-graphite">{c.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section space="tight" aria-labelledby="faq-title" className="border-t border-steel">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="faq-title" className="font-display text-h2 font-extrabold lg:col-span-4">
            What owners ask
          </h2>
          <FaqList items={faq} className="lg:col-span-8" />
        </div>
      </Section>

      <CtaBand location="member-app-cta" />
    </>
  );
}
