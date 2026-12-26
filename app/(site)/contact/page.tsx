import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { TextLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Container } from "@/components/ui/layout";
import { site, telHref, whatsappHref } from "@/content/site";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = routeMetadata("/contact");

function ContactBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-steel pt-5">
      <h2 className="text-h3 font-semibold">{title}</h2>
      <div className="mt-3 grid gap-1.5 text-body text-graphite">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  const { contact, company } = site;
  return (
    <section className="py-12 md:py-16 lg:py-20">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h1 className="font-display text-h1 font-extrabold">Contact Zemmer sales and support</h1>
          <p className="mt-5 max-w-[34rem] text-lead text-graphite">
            Questions about <TextLink href="/pricing">plans and pricing</TextLink>, help with your account, or something
            else. Call, send a WhatsApp or write to us.
          </p>

          <div className="mt-10 grid gap-8">
            <ContactBlock title="Sales and support">
              <p>
                Phone:{" "}
                <TextLink href={telHref} className="tabular">
                  {contact.phoneDisplay}
                </TextLink>
              </p>
              <p>
                WhatsApp:{" "}
                <TextLink href={whatsappHref} className="tabular" target="_blank" rel="noopener noreferrer">
                  {contact.phoneDisplay}
                </TextLink>
              </p>
              <p>
                Email: <TextLink href={`mailto:${contact.supportEmail}`}>{contact.supportEmail}</TextLink>
              </p>
              <p>Hours: {contact.supportHours}</p>
            </ContactBlock>
            <ContactBlock title="Office">
              <address className="grid gap-1 not-italic">
                <span className="font-semibold text-ink">{company.legalName}</span>
                <span>{company.address}</span>
              </address>
            </ContactBlock>
            <ContactBlock title="Your personal data">
              <p>
                Requests or complaints about your personal data go to{" "}
                <TextLink href={`mailto:${contact.supportEmail}`}>{contact.supportEmail}</TextLink>. Our{" "}
                <TextLink href="/legal/privacy">privacy policy</TextLink> explains your rights.
              </p>
            </ContactBlock>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-panel bg-paper p-5 shadow-float sm:p-8">
            <h2 className="text-h3 font-semibold">Send a message</h2>
            <p className="mt-1 mb-6 text-small text-graphite">
              Want a walkthrough instead? <TextLink href="/demo">Book a demo</TextLink>.
            </p>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
