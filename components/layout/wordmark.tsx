import Link from "@/components/ui/link";
import { cx } from "@/components/ui/cx";

/* Small static SVGs from zemmer-logo-kit: next/image would only add client code here. */
/* eslint-disable @next/next/no-img-element */

/**
 * The Zemmer logo. On light surfaces it follows the theme (blue mark in light, white in dark);
 * `onDark` always uses the white version, for rubber bands.
 */
export function Wordmark({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cx("inline-flex shrink-0 rounded-control", className)} aria-label="Zemmer home">
      {onDark ? (
        <img src="/logo/zemmer-logo-on-dark.svg" alt="Zemmer" width={135} height={28} />
      ) : (
        <>
          <img src="/logo/zemmer-logo.svg" alt="Zemmer" width={135} height={28} className="dark:hidden" />
          <img src="/logo/zemmer-logo-on-dark.svg" alt="Zemmer" width={135} height={28} className="hidden dark:block" />
        </>
      )}
    </Link>
  );
}
