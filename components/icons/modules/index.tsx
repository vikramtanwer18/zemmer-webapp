import type { ReactNode, SVGProps } from "react";

/**
 * Custom module glyphs (CLAUDE.md §5.6): 24 px grid, 1.75 px stroke, square caps.
 * Decorative by default; pair each with its module name in text.
 */
function Glyph({ children, ...props }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

type IconProps = SVGProps<SVGSVGElement>;

export const MembersIcon = (p: IconProps) => (
  <Glyph {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20v-1.5a7 7 0 0 1 14 0V20" />
  </Glyph>
);

export const BillingIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
    <path d="M9.5 8h5M9.5 11h5M12 11c0 2-1.5 3-3 3l4 3" />
  </Glyph>
);

export const AttendanceIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M4 4h5v5H4zM15 4h5v5h-5zM4 15h5v5H4z" />
    <path d="M15 15h2v2h-2zM19 19h1v1h-1zM15 20h1M20 15v1" />
  </Glyph>
);

export const ClassesIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" />
    <path d="m9 15 2 2 4-4" />
  </Glyph>
);

export const StaffIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M7 7v10M17 7v10M4 10v4M20 10v4M7 12h10" />
  </Glyph>
);

export const BranchesIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M3 10 12 4l9 6" />
    <path d="M5 9v11h14V9" />
    <path d="M10 20v-5h4v5" />
  </Glyph>
);

export const LeadsIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />
  </Glyph>
);

export const WhatsappIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M21 3 3 10.5l7 2.5 2.5 7L21 3Z" />
    <path d="M10 13 21 3" />
  </Glyph>
);

export const RetentionIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M20 12a8 8 0 1 1-2.35-5.65" />
    <path d="M20 4v4h-4" />
    <path d="M12 8v4l3 2" />
  </Glyph>
);

export const WorkoutsIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M3 12h4l2-5 4 10 2-5h6" />
  </Glyph>
);

export const ReportsIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M3 20h18M6 20v-8M12 20V5M18 20v-5" />
  </Glyph>
);

export const CopilotIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M4 5h16v11H10l-4 4v-4H4V5Z" />
    <path d="M10 9a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.3M12 13.5v.5" />
  </Glyph>
);

export const MemberAppIcon = (p: IconProps) => (
  <Glyph {...p}>
    <path d="M7 3h10v18H7z" />
    <path d="M11 18h2" />
  </Glyph>
);

export const moduleIcons = {
  members: MembersIcon,
  billing: BillingIcon,
  attendance: AttendanceIcon,
  classes: ClassesIcon,
  staff: StaffIcon,
  branches: BranchesIcon,
  leads: LeadsIcon,
  whatsapp: WhatsappIcon,
  retention: RetentionIcon,
  workouts: WorkoutsIcon,
  reports: ReportsIcon,
  copilot: CopilotIcon,
  "member-app": MemberAppIcon,
} as const;

export type ModuleIconKey = keyof typeof moduleIcons;

export function ModuleIcon({ slug, ...props }: { slug: string } & IconProps) {
  const Icon = moduleIcons[slug as ModuleIconKey] ?? MembersIcon;
  return <Icon {...props} />;
}
