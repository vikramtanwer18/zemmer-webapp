import type { ComponentProps, ElementType, ReactNode } from "react";
import { cx } from "./cx";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("container-site", className)}>{children}</div>;
}

type Tone = "concrete" | "paper" | "rubber";

const toneClass: Record<Tone, string> = {
  concrete: "bg-concrete text-ink",
  paper: "bg-paper text-ink",
  rubber: "on-rubber bg-rubber text-white",
};

const spaceClass = {
  default: "py-14 md:py-16 lg:py-20",
  tight: "py-10 md:py-12 lg:py-14",
  none: "",
};

/**
 * A page section on the 8 px rhythm: 56–64 px on mobile, 64–80 px on desktop.
 * `rubber` bands are limited to two per page, the footer included (CLAUDE.md §5.3).
 * The background stays on the outer element; the inner content can be skipped while off
 * screen. Dark bands and sections with an id (link targets) always render in full.
 */
export function Section({
  tone = "concrete",
  space = "default",
  className,
  children,
  as: Tag = "section",
  ...rest
}: {
  tone?: Tone;
  space?: keyof typeof spaceClass;
  className?: string;
  children: ReactNode;
  as?: ElementType;
} & Omit<ComponentProps<"section">, "className" | "children">) {
  return (
    <Tag className={cx(toneClass[tone], className)} {...rest}>
      <Container className={cx(spaceClass[space], !rest.id && tone !== "rubber" && "section-lazy")}>
        {children}
      </Container>
    </Tag>
  );
}

/** h2 + optional lead used at the top of most sections. Left-aligned by default. */
export function SectionHeading({
  title,
  lead,
  id,
  className,
  tone = "light",
}: {
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div className={cx("max-w-[44rem]", className)}>
      <h2 id={id} className="font-display text-h2 font-extrabold">
        {title}
      </h2>
      {lead ? <p className={cx("mt-4 text-lead", tone === "dark" ? "text-fog" : "text-graphite")}>{lead}</p> : null}
    </div>
  );
}
