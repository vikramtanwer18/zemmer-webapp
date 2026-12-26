import type { Metadata } from "next";
import { TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import { site, telHref } from "@/content/site";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = routeMetadata("/about");

const promises = [
  {
    title: "Prices on the website",
    body: "Our pricing page reads from the same system that bills you, so what you see is what you pay.",
  },
  {
    title: "Your money goes to you",
    body: "Members' online payments go into your own Razorpay account. Zemmer never holds your collections.",
  },
  {
    title: "Your data stays yours",
    body: "Export members, payments and invoices to Excel whenever you want, on every plan.",
  },
  {
    title: "Nothing made up",
    body: "No invented reviews, ratings or customer numbers on this site. What you read here is what the product does.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <h1 className="max-w-[18ch] font-display text-h1 font-extrabold">Why we built Zemmer for Indian gyms</h1>
          <div className="mt-8 grid gap-6 text-lead text-graphite lg:grid-cols-12 lg:gap-8">
            <div className="max-w-[68ch] space-y-5 lg:col-span-7">
              <p>
                Most gyms in India run on a register at the desk, an Excel sheet for fees and a WhatsApp group for
                everything else. It works until the gym gets busy. Renewals slip, dues are forgotten, GST bills are made
                with a calculator at month end, and the owner finds out the day&apos;s collection by calling the desk.
              </p>
              <p>
                The software that exists is often built for big chains or installed on one computer at the front desk.
                It doesn&apos;t send a member their pass on their phone or work for an owner who checks numbers from
                home at 10 pm.
              </p>
              <p className="text-ink">
                Zemmer is gym management software built for that owner:{" "}
                <TextLink href="/product/members">memberships</TextLink>,{" "}
                <TextLink href="/product/billing">GST bills and UPI payments</TextLink>,{" "}
                <TextLink href="/product/attendance">QR check-ins</TextLink>,{" "}
                <TextLink href="/product/leads">leads</TextLink>,{" "}
                <TextLink href="/product/whatsapp">WhatsApp reminders</TextLink> and a{" "}
                <TextLink href="/member-app">member app</TextLink>, in one place that works on any phone.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="paper" aria-labelledby="promises-title">
        <h2 id="promises-title" className="font-display text-h2 font-extrabold">
          What we promise owners
        </h2>
        <dl className="mt-10 grid gap-x-8 gap-y-8 border-t border-steel pt-8 md:grid-cols-2">
          {promises.map((p) => (
            <div key={p.title}>
              <dt className="text-h3 font-semibold">{p.title}</dt>
              <dd className="mt-2 max-w-[52ch] text-graphite">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section aria-labelledby="team-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="team-title" className="font-display text-h2 font-extrabold">
              Who we are
            </h2>
          </div>
          <div className="max-w-[68ch] text-body text-graphite lg:col-span-8">
            <p>
              Zemmer is built in Jaipur by a small team that writes the software and answers the support calls. We build
              for independent gyms, studios and small chains across India, and we test every feature against the way a
              real front desk works: a busy morning rush, a shared phone, and members who pay by UPI.
            </p>
            <p className="mt-4">
              Talk to us on {site.contact.phoneDisplay} or WhatsApp, {site.contact.supportHours}.
            </p>
            <h3 className="mt-10 text-h3 font-semibold text-ink">Company details</h3>
            <dl className="mt-4 grid gap-2 sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold text-ink">Company</dt>
              <dd>{site.company.legalName}</dd>
              <dt className="font-semibold text-ink">Address</dt>
              <dd>{site.company.address}</dd>
              <dt className="font-semibold text-ink">Phone</dt>
              <dd className="tabular">
                <TextLink href={telHref}>{site.contact.phoneDisplay}</TextLink>
              </dd>
              <dt className="font-semibold text-ink">Email</dt>
              <dd>
                <TextLink href={`mailto:${site.contact.supportEmail}`}>{site.contact.supportEmail}</TextLink>
              </dd>
            </dl>
          </div>
        </div>
      </Section>

      <CtaBand location="about-cta" />
    </>
  );
}
