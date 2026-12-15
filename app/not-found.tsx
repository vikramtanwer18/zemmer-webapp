import type { Metadata } from "next";
import { SiteFooter } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/header";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Page not found | Zemmer",
  robots: { index: false, follow: true },
};

/** Root 404 (plan §4.13). It sits outside the (site) group, so it renders the header and footer itself. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1 py-16 md:py-24 lg:py-32">
        <Container>
          <p
            aria-hidden="true"
            className="font-display text-[clamp(8rem,4rem+20vw,18rem)] leading-[0.85] font-extrabold"
          >
            404
          </p>
          <h1 className="mt-6 font-display text-h2 font-extrabold">This page skipped leg day.</h1>
          <p className="mt-4 max-w-[52ch] text-lead text-graphite">
            The page you asked for isn&apos;t here. It may have moved, or the link may be wrong.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href="/" size="lg">
              Go to the home page
            </ButtonLink>
            <TextLink href="/pricing">See pricing</TextLink>
            <TextLink href="/product">See all features</TextLink>
            <TextLink href="/contact">Contact us</TextLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
