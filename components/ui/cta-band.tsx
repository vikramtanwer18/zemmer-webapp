import { signupUrl } from "@/lib/links";
import { ButtonLink } from "./button";
import { Container } from "./layout";
import { TrialLine } from "./trial-line";

/**
 * Final call to action on most pages: a plate-blue card with the headline, two buttons and
 * the trial line. Same look in light and dark themes.
 */
export function CtaBand({
  title = "Run your gym on one platform",
  lead = "Start a free trial today, or book a 30-minute demo and we'll set it up with you.",
  location,
  secondary = { label: "Book a demo", href: "/demo" },
}: {
  title?: string;
  lead?: string;
  /** Analytics/UTM location, e.g. "pricing-cta". */
  location: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-label="Get started" className="py-14 md:py-16 lg:py-20">
      <Container>
        <div className="rounded-panel bg-plate-blue px-6 py-14 text-center text-white md:px-12 md:py-20">
          <h2 className="mx-auto max-w-[18ch] font-display text-h1 font-extrabold">{title}</h2>
          {lead ? <p className="mx-auto mt-4 max-w-[40rem] text-lead text-white/85">{lead}</p> : null}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={signupUrl({ location })} cta={location} size="lg" variant="inverse">
              Start free trial
            </ButtonLink>
            <ButtonLink href={secondary.href} cta={`${location}-secondary`} variant="secondary" size="lg" onDark>
              {secondary.label}
            </ButtonLink>
          </div>
          <TrialLine className="mt-4 text-white/85" />
        </div>
      </Container>
    </section>
  );
}
