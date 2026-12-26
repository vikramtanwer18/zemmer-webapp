import type { Metadata } from "next";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { CtaBand } from "@/components/ui/cta-band";
import { JsonLd } from "@/components/ui/json-ld";
import { Container, Section } from "@/components/ui/layout";
import { signupUrl } from "@/lib/links";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = routeMetadata("/why-zemmer");

interface Comparison {
  task: string;
  before: string;
  zemmer: string;
}

const manual: Comparison[] = [
  {
    task: "Recording a payment",
    before: "Written in the register at the desk, then copied into Excel at night.",
    zemmer: "Recorded once at the desk. The invoice and the dues list update together.",
  },
  {
    task: "Finding who is due",
    before: "Turn pages, or filter a sheet that may not have last week's payments.",
    zemmer: "Open the dues list, with the amount and how long each one has been pending.",
  },
  {
    task: "Sending renewal reminders",
    before: "Messages typed one by one from a personal phone, or a broadcast list.",
    zemmer:
      "Reminders with a payment link go out from your own WhatsApp Business number before a plan ends. The desk also gets a list of who to call today.",
  },
  {
    task: "Making a GST bill",
    before: "CGST and SGST worked out on a calculator and written in a receipt book.",
    zemmer: "A numbered tax invoice with your GSTIN, created with the payment.",
  },
  {
    task: "Knowing today's collection",
    before: "Count the cash, scroll through UPI messages, call the desk.",
    zemmer: "Cash, UPI and card totals for the day on one screen.",
  },
  {
    task: "Checking members in",
    before: "A signature in the register, if anyone checks at 6 am.",
    zemmer: "The member shows a QR on their phone. Dues and expired plans show in red.",
  },
];

const desktop: Comparison[] = [
  {
    task: "Installation",
    before: "Installed on one computer at the desk, often with a licence per machine.",
    zemmer: "Nothing to install. It runs in the browser.",
  },
  {
    task: "Phone access",
    before: "Usually only on the desk computer, or through remote-access tools.",
    zemmer: "Works on any phone, tablet or laptop, from the gym or from home.",
  },
  {
    task: "Member app",
    before: "Not always included, or sold as a separate add-on.",
    zemmer: "Included: pass, payments, bookings and invoices, installed from a link.",
  },
  {
    task: "WhatsApp",
    before: "Manual messages, or unofficial bulk-sending tools that put the number at risk.",
    zemmer: "The official WhatsApp Business Platform, from your own number.",
  },
  {
    task: "GST",
    before: "Depends on the product and on keeping the installed version up to date.",
    zemmer: "GST invoices with CGST and SGST, or IGST, and your GSTIN on every bill.",
  },
  {
    task: "Multiple branches",
    before: "A separate installation per branch, with data copied or combined by hand.",
    zemmer: "One login, a branch switcher and staff permissions per branch.",
  },
  {
    task: "Updates and backups",
    before: "Updates installed by hand; backups depend on someone copying the data.",
    zemmer: "Updates arrive for everyone. Backups are handled for you.",
  },
];

function ComparisonTable({ caption, beforeLabel, rows }: { caption: string; beforeLabel: string; rows: Comparison[] }) {
  return (
    <div
      className="relative mt-10 overflow-x-auto rounded-panel border border-steel bg-paper"
      tabIndex={0}
      role="group"
      aria-label={caption}
    >
      <table className="w-full min-w-[40rem] border-collapse text-left text-body">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-steel">
            <th scope="col" className="w-[22%] px-5 py-4 text-small font-semibold text-graphite">
              Task
            </th>
            <th scope="col" className="w-[39%] px-5 py-4 text-small font-semibold text-graphite">
              {beforeLabel}
            </th>
            <th scope="col" className="w-[39%] px-5 py-4 text-small font-semibold">
              With Zemmer
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-steel">
          {rows.map((row) => (
            <tr key={row.task} className="align-top">
              <th scope="row" className="px-5 py-5 font-semibold">
                {row.task}
              </th>
              <td className="px-5 py-5 text-graphite">{row.before}</td>
              <td className="px-5 py-5">{row.zemmer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function WhyZemmerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Why Zemmer", path: "/why-zemmer" },
        ])}
      />

      <section className="pt-12 pb-12 md:pt-20 md:pb-16">
        <Container>
          <div className="max-w-[48rem]">
            <h1 className="font-display text-h1 font-extrabold">
              Gym software compared with registers, Excel and desktop programs
            </h1>
            <p className="mt-6 text-lead text-graphite">
              Most gyms run on a register, an Excel sheet and WhatsApp. Some have desktop software on the front desk
              computer. Here is how <TextLink href="/product/billing">billing</TextLink>,{" "}
              <TextLink href="/product/attendance">attendance</TextLink>,{" "}
              <TextLink href="/product/whatsapp">reminders</TextLink> and the other daily jobs compare, task by task.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={signupUrl({ location: "why-zemmer" })} size="lg" cta="why-zemmer">
                Start free trial
              </ButtonLink>
              <ButtonLink href="/pricing" variant="secondary" size="lg" cta="why-zemmer-pricing">
                See pricing
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <Section space="tight" aria-labelledby="manual-title" className="border-t border-steel">
        <h2 id="manual-title" className="max-w-[40rem] font-display text-h2 font-extrabold">
          Register, Excel and WhatsApp compared with Zemmer
        </h2>
        <ComparisonTable
          caption="Daily gym tasks done with a register, Excel and WhatsApp, compared with Zemmer"
          beforeLabel="Register, Excel and WhatsApp"
          rows={manual}
        />
      </Section>

      <Section space="tight" aria-labelledby="desktop-title" className="border-t border-steel">
        <h2 id="desktop-title" className="max-w-[40rem] font-display text-h2 font-extrabold">
          Desktop gym software compared with Zemmer
        </h2>
        <p className="mt-4 max-w-[44rem] text-body text-graphite">
          Desktop products differ, so this compares the way they are usually set up, not any one product.
        </p>
        <ComparisonTable
          caption="Desktop or legacy gym software compared with Zemmer"
          beforeLabel="Desktop or legacy software"
          rows={desktop}
        />
      </Section>

      <CtaBand location="why-zemmer-cta" />
    </>
  );
}
