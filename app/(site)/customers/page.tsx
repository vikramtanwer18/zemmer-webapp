import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/ui/cta-band";
import { Container } from "@/components/ui/layout";
import { proof } from "@/content/proof";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gyms that run on Zemmer",
  description: "Gym owners across India on how they run their front desk, billing and renewals with Zemmer.",
  path: "/customers",
  // Hidden until approved stories exist (plan §2).
  noindex: proof.length === 0,
});

export default function CustomersPage() {
  if (proof.length === 0) notFound();

  return (
    <>
      <section className="pt-12 pb-16 md:pt-20 md:pb-24">
        <Container>
          <h1 className="max-w-[40rem] font-display text-h1 font-extrabold">Gyms that run on Zemmer</h1>
          <ul className="mt-14 grid gap-14">
            {proof.map((p) => (
              <li key={`${p.name}-${p.gym}`} className="max-w-[52rem] border-t border-steel pt-8">
                <figure>
                  <blockquote className="font-display text-h2 font-extrabold">&ldquo;{p.quote}&rdquo;</blockquote>
                  <figcaption className="mt-5 text-body text-graphite">
                    <span className="font-semibold text-ink">{p.name}</span>, {p.role}, {p.gym}, {p.city}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand location="customers-cta" />
    </>
  );
}
