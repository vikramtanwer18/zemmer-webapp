import type { MDXContent } from "mdx/types";

/** Published blog posts; entries must also have reviewed front matter in content/blog. */
export const blogPosts: Record<string, () => Promise<{ default: MDXContent }>> = {
  "gym-management-software-guide": () => import("./gym-management-software-guide.mdx"),
  "gym-member-renewals": () => import("./gym-member-renewals.mdx"),
  "gym-billing-and-pending-dues": () => import("./gym-billing-and-pending-dues.mdx"),
  "qr-attendance-for-gyms": () => import("./qr-attendance-for-gyms.mdx"),
  "multi-branch-gym-management": () => import("./multi-branch-gym-management.mdx"),
  "move-gym-members-from-excel-to-csv": () => import("./move-gym-members-from-excel-to-csv.mdx"),
};
