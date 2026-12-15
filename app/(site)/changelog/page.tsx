import { site } from "@/content/site";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DraftBanner } from "@/components/content/draft-banner";
import { CtaBand } from "@/components/ui/cta-band";
import { Section } from "@/components/ui/layout";
import { PlateTag } from "@/components/ui/plate";
import { getFeature } from "@/content/features";
import { formatDate, listEntries } from "@/lib/content/mdx";
import { pageMetadata } from "@/lib/seo";
import { changelogEntries } from "@/content/changelog";

export async function generateMetadata(): Promise<Metadata> {
  const entries = await listEntries("changelog");
  return pageMetadata({
    title: "Changelog: what shipped in Zemmer",
    description: "Every Zemmer release, newest first: what changed for gym owners, front desks and members.",
    path: "/changelog",
    noindex: entries.every((e) => e.frontmatter.draft),
  });
}

export default async function ChangelogPage() {
  // Hidden until there is content to publish (content/site.ts → sections).
  if (!site.sections.changelog) notFound();
  const entries = (await listEntries("changelog")).filter((e) => changelogEntries[e.slug]);
  const bodies = await Promise.all(entries.map(async (e) => (await changelogEntries[e.slug]()).default));

  return (
    <>
      <Section space="tight">
        <h1 className="font-display text-h1 font-extrabold">What shipped</h1>
        <p className="mt-5 max-w-[60ch] text-lead text-graphite">Every release, newest first.</p>

        {entries.length === 0 ? (
          <p className="mt-12 text-body text-graphite">The first release notes will appear here at launch.</p>
        ) : (
          <ol className="mt-12 border-t border-steel">
            {entries.map((entry, i) => {
              const Body = bodies[i];
              const fm = entry.frontmatter;
              return (
                <li
                  key={entry.slug}
                  id={entry.slug}
                  className="grid gap-4 border-b border-steel py-10 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-3">
                    <time dateTime={fm.date} className="text-small font-semibold tabular">
                      {formatDate(fm.date)}
                    </time>
                  </div>
                  <article className="md:col-span-9">
                    <h2 className="text-h3 font-semibold">{fm.title}</h2>
                    {fm.modules.length ? (
                      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2" aria-label="Modules">
                        {fm.modules.map((slug) => {
                          const feature = getFeature(slug);
                          return feature ? (
                            <li key={slug}>
                              <PlateTag plate={feature.plate}>{feature.shortName}</PlateTag>
                            </li>
                          ) : null;
                        })}
                      </ul>
                    ) : null}
                    {fm.draft ? <DraftBanner className="mt-4 max-w-[68ch]" /> : null}
                    <div className="prose-zm mt-5">
                      <Body />
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        )}
      </Section>
      <CtaBand location="changelog" />
    </>
  );
}
