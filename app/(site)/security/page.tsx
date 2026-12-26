import type { Metadata } from "next";
import { TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import { site } from "@/content/site";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = routeMetadata("/security");

/* Keep every statement here true of the product today; reword it before the product changes. */
const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "Your gym's data is kept separate",
    body: (
      <>
        <p>
          Every record in Zemmer belongs to one gym. The database itself checks which gym is asking before it returns
          any row, so one gym can never see another gym&apos;s members, payments or reports, even if there were a
          mistake in the app.
        </p>
      </>
    ),
  },
  {
    title: "Staff see only what their job needs",
    body: (
      <p>
        Each person on your team has their own login and role: owner, manager, front desk or trainer. Front desk staff
        can&apos;t see what you haven&apos;t allowed. When someone leaves, remove their access in one step. Changes to
        payments and memberships are logged with who made them and when.
      </p>
    ),
  },
  {
    title: "Encrypted connections and backups",
    body: (
      <p>
        All traffic between your phone or computer and Zemmer is encrypted with HTTPS. Your data is backed up regularly,
        so a lost phone or a broken desk computer never means lost records.
      </p>
    ),
  },
  {
    title: "Payments are handled by Razorpay",
    body: (
      <p>
        Online payments go through your own Razorpay account. Card numbers, UPI PINs and bank details are entered on
        Razorpay&apos;s pages, never stored by Zemmer. Money settles from Razorpay to your bank; Zemmer never holds it.
      </p>
    ),
  },
  {
    title: "WhatsApp through official APIs only",
    body: (
      <p>
        WhatsApp reminders use the official WhatsApp Business Platform through your own business number. Zemmer
        doesn&apos;t use unofficial tools or automate personal WhatsApp accounts.
      </p>
    ),
  },
  {
    title: "Your data, your decision",
    body: (
      <p>
        Export members, payments, invoices and attendance to Excel at any time. If you stop using Zemmer, ask us and we
        delete your gym&apos;s data, apart from records the law requires us to keep.
      </p>
    ),
  },
  {
    title: "Consent records under the DPDP Act",
    body: (
      <p>
        Zemmer records when and how each member gave consent for their data and for messages, so you can show it if
        asked. Members can ask for their data to be corrected or deleted. Our{" "}
        <TextLink href="/legal/privacy">privacy policy</TextLink> explains how we handle data. Questions or complaints
        about personal data go to{" "}
        <TextLink href={`mailto:${site.contact.supportEmail}`}>{site.contact.supportEmail}</TextLink>.
      </p>
    ),
  },
  {
    title: "Found a security problem?",
    body: (
      <p>
        Email <TextLink href={`mailto:${site.contact.supportEmail}`}>{site.contact.supportEmail}</TextLink> with the
        details. We read every report and will reply.
      </p>
    ),
  },
];

export default function SecurityPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Security", path: "/security" },
        ])}
      />

      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <h1 className="max-w-[18ch] font-display text-h1 font-extrabold">How we look after your gym&apos;s data</h1>
          <p className="mt-6 max-w-[60ch] text-lead text-graphite">
            Your members&apos; phone numbers, payments and attendance are your business. Here is what Zemmer does to
            keep them safe, in plain words.
          </p>
        </Container>
      </section>

      <Section tone="paper" aria-label="Security practices">
        <div className="divide-y divide-steel border-y border-steel">
          {sections.map((s) => (
            <div key={s.title} className="grid gap-3 py-8 lg:grid-cols-12 lg:gap-8">
              <h2 className="text-h3 font-semibold lg:col-span-4">{s.title}</h2>
              <div className="max-w-[68ch] text-body text-graphite lg:col-span-8">{s.body}</div>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand location="security-cta" />
    </>
  );
}
