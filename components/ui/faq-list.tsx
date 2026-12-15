import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/types";
import { JsonLd } from "./json-ld";
import { cx } from "./cx";

/**
 * Accessible accordion built on <details>, so it works without JavaScript.
 * Also outputs FAQPage JSON-LD. Use one FaqList per page.
 */
export function FaqList({
  items,
  className,
  jsonLd = true,
}: {
  items: FaqItem[];
  className?: string;
  jsonLd?: boolean;
}) {
  return (
    <div className={cx("border-t border-steel", className)}>
      {items.map((item) => (
        <details key={item.q} className="group border-b border-steel">
          <summary className="flex min-h-14 items-center justify-between gap-6 py-4 text-left text-body font-semibold">
            <span>{item.q}</span>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-5 shrink-0 text-graphite transition-transform duration-200 ease-zm group-open:rotate-180"
            />
          </summary>
          <p className="max-w-[68ch] pb-6 text-body text-graphite">{item.a}</p>
        </details>
      ))}
      {jsonLd ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }}
        />
      ) : null}
    </div>
  );
}
