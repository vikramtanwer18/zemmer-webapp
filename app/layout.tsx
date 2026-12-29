import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import Script from "next/script";
import { SiteScripts } from "@/components/layout/site-scripts";
import { themeInitScript } from "@/components/layout/theme-script";
import { LocationPrompt } from "@/components/layout/location-prompt";
import { VisitBeacon } from "@/components/layout/visit-beacon";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/content/site";
import { ANALYTICS_PROVIDER, PLAUSIBLE_DOMAIN, SITE_URL } from "@/lib/env";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import "@/styles/globals.css";

const display = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-big-shoulders",
  // Next has no stored metrics for this family, so the metric-matched fallback is
  // declared in styles/globals.css (values measured from the font file).
  adjustFontFallback: false,
  fallback: ["Big Shoulders Fallback", "Arial Narrow", "sans-serif"],
});

const text = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Gym Management Software in India | Zemmer", template: "%s" },
  verification: { google: "Dj_gOFJRX36SXeqsvWfN0qYDM1sGTVLBOlqiicJHJIo" },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#e8eaed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The theme script below may set data-theme before React loads, hence suppressHydrationWarning.
    <html lang="en-IN" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-control bg-plate-blue px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        {children}
        <SiteScripts />
        <VisitBeacon />
        <LocationPrompt />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        {ANALYTICS_PROVIDER === "vercel" ? (
          <>
            <Script id="va-queue" strategy="afterInteractive">
              {`window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};`}
            </Script>
            <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
          </>
        ) : null}
        {ANALYTICS_PROVIDER === "plausible" ? (
          <>
            <Script id="plausible-queue" strategy="afterInteractive">
              {`window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)};`}
            </Script>
            <Script
              src="https://plausible.io/js/script.js"
              data-domain={PLAUSIBLE_DOMAIN}
              strategy="afterInteractive"
            />
          </>
        ) : null}
      </body>
    </html>
  );
}
