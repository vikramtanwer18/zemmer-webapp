import { cx } from "@/components/ui/cx";

/** Shown on unreviewed MDX content. Drafts are also noindex and left out of the sitemap. */
export function DraftBanner({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cx(
        "rounded-control border border-plate-yellow bg-paper px-4 py-3 text-small font-medium text-ink",
        className,
      )}
    >
      Draft: this page is being updated and may change.
    </p>
  );
}
