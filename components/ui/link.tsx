import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * Site-wide link. Prefetching is off: owners are mostly on phones and mobile data, and these
 * static pages open quickly on tap, so we don't download pages they may never visit.
 */
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
