import Link from "@/components/ui/link";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "./cx";

/** inverse: white button for plate-blue panels, the same in both themes. */
export type ButtonVariant = "primary" | "secondary" | "inverse" | "text";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control font-medium transition-colors duration-150 ease-zm disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-small",
  md: "h-11 px-5 text-body",
  lg: "h-14 px-7 text-body font-semibold",
};

function variantClass(variant: ButtonVariant, onDark: boolean) {
  // Colours that must not flip with the theme use the fixed tokens (white, ink-fixed).
  if (variant === "inverse") return "bg-white text-ink-fixed hover:bg-white/90";
  if (variant === "primary") {
    return onDark ? "bg-plate-yellow text-ink-fixed hover:bg-white" : "bg-plate-blue text-white hover:bg-plate-blue/90";
  }
  if (variant === "secondary") {
    return onDark
      ? "border border-white/80 text-white hover:bg-white hover:text-ink-fixed"
      : "border border-ink text-ink hover:bg-ink hover:text-concrete";
  }
  return onDark
    ? "h-auto px-0 text-white underline-offset-4 hover:underline"
    : "h-auto px-0 text-link underline-offset-4 hover:underline";
}

export interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Set on rubber bands so contrast and the focus ring stay right. */
  onDark?: boolean;
  className?: string;
}

export function buttonClass({ variant = "primary", size = "md", onDark = false, className }: ButtonStyleProps) {
  return cx(base, variant === "text" ? "text-body font-medium" : sizes[size], variantClass(variant, onDark), className);
}

/**
 * A link styled as a button. External links (the app's login and signup) use a plain <a>.
 * `cta` names where the link sits; it's sent with the `cta_click` analytics event.
 */
export function ButtonLink({
  href,
  children,
  cta,
  variant,
  size,
  onDark,
  className,
  ...rest
}: ButtonStyleProps & {
  href: string;
  children: ReactNode;
  cta?: string;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">) {
  const cls = buttonClass({ variant, size, onDark, className });
  const isExternal = /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} className={cls} data-cta={cta} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} data-cta={cta} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant,
  size,
  onDark,
  className,
  type = "button",
  ...rest
}: ButtonStyleProps & Omit<ComponentProps<"button">, "className">) {
  return <button type={type} className={buttonClass({ variant, size, onDark, className })} {...rest} />;
}

/** Inline text link in plate blue, underlined on hover. */
export function TextLink({
  href,
  children,
  className,
  onDark = false,
  ...rest
}: { href: string; children: ReactNode; className?: string; onDark?: boolean } & Omit<
  ComponentProps<"a">,
  "href" | "className" | "children"
>) {
  const cls = cx(
    "font-medium underline decoration-1 underline-offset-4 hover:decoration-2",
    onDark ? "text-white" : "text-link",
    className,
  );
  if (/^https?:\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
