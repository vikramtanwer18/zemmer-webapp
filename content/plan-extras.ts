/**
 * Editorial lines for the pricing cards that are not plan features in the platform API: support
 * levels and product abilities every plan from that tier up gets (owner's pricing document,
 * 2026-12-31). Prices, limits and module features still come only from the plans API.
 *
 * Only list what the product does today. Not built yet, so not listed: membership transfer and
 * upgrade, PDF report exports (invoices are PDF; reports export to Excel and CSV), Excel member
 * import (the import reads CSV).
 */
export interface PlanExtra {
  key: string;
  label: string;
}

export const PLAN_EXTRAS: Readonly<Record<string, readonly PlanExtra[]>> = {
  starter: [
    { key: "extra.membership_freeze", label: "Membership freeze" },
    { key: "extra.member_import", label: "Member import from a CSV file" },
    { key: "extra.support_standard", label: "Standard customer support" },
  ],
  growth: [{ key: "extra.support_whatsapp", label: "WhatsApp customer support" }],
  pro: [
    { key: "extra.multi_branch_dashboard", label: "Multi-branch dashboard" },
    { key: "extra.branch_comparison", label: "Branch comparison reports" },
    { key: "extra.support_priority", label: "Priority customer support" },
    { key: "extra.setup_assistance", label: "Dedicated setup assistance" },
  ],
};

export function planExtras(code: string): readonly PlanExtra[] {
  return PLAN_EXTRAS[code] ?? [];
}
