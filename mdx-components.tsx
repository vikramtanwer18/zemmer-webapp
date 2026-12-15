import type { MDXComponents } from "mdx/types";
import Link from "@/components/ui/link";
import type { ComponentProps } from "react";

/**
 * Global MDX components (required by @next/mdx). Styling comes from the `.prose-zm`
 * wrapper in styles/globals.css; this only swaps in next/link and wraps wide tables.
 */
function MdxLink({ href = "", children, ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

function MdxTable(props: ComponentProps<"table">) {
  return (
    <div className="relative overflow-x-auto" tabIndex={0} role="group" aria-label="Table">
      <table {...props} />
    </div>
  );
}

const components: MDXComponents = {
  a: MdxLink,
  table: MdxTable,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
