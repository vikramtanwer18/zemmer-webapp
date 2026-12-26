import type { Metadata } from "next";
import { DemoForm } from "@/components/forms/demo-form";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Container } from "@/components/ui/layout";
import { TrialLine } from "@/components/ui/trial-line";
import { signupUrl } from "@/lib/links";
import { routeMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";

export const metadata: Metadata = routeMetadata("/demo");

const callSteps = [
  {
    title: "How you run things today",
    body: "Register, Excel, WhatsApp, a desktop program: we start from what your desk does now.",
  },
  {
    title: "Zemmer with your kind of gym",
    body: "We set up your plans, batches and branches in the demo, not a made-up gym.",
  },
  {
    title: "Your data questions answered",
    body: "Importing members from Excel, GST settings, connecting Razorpay, who sees what.",
  },
  {
    title: "A setup plan to take away",
    body: "What to import, which staff get logins, and a date to go live at the desk.",
  },
];

export default function DemoPage() {
  return (
    <section className="py-12 md:py-16 lg:py-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Book a demo", path: "/demo" },
        ])}
      />
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h1 className="font-display text-h1 font-extrabold">Book a gym software demo</h1>
          <p className="mt-5 max-w-[34rem] text-lead text-graphite">
            A 30-minute call, on the phone or a video call, with someone who knows how a gym front desk works.
          </p>

          <h2 className="mt-12 text-h3 font-semibold">What happens on the call</h2>
          <ol className="mt-5 grid gap-5">
            {callSteps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3">
                <span aria-hidden="true" className="font-display text-[2rem] leading-none font-extrabold text-graphite">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 text-graphite">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 border-t border-steel pt-8">
            <h2 className="text-h3 font-semibold">Rather try it yourself?</h2>
            <p className="mt-2 text-graphite">
              Start a trial and set up your gym at your own pace. You can still book a call later.
            </p>
            <div className="mt-5">
              <ButtonLink href={signupUrl({ location: "demo-page" })} cta="demo-page-trial" variant="secondary">
                Start free trial
              </ButtonLink>
            </div>
            <TrialLine className="mt-3 text-graphite" />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-panel bg-paper p-5 shadow-float sm:p-8">
            <h2 className="text-h3 font-semibold">Tell us about your gym</h2>
            <p className="mt-1 mb-6 text-small text-graphite">All fields are needed unless marked optional.</p>
            <DemoForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
