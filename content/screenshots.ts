/**
 * Screenshots of the Zemmer app, shown on the site where a product picture helps.
 *
 * Every slot below currently shows a PLACEHOLDER: an app-shaped skeleton with no names or numbers.
 * To use a real screenshot instead:
 * 1. Take it from a Zemmer account you're allowed to show (a demo gym, or blur member names and
 *    phone numbers). WebP or PNG, about 1600 px wide for desktop screens, 780 px for phone screens.
 * 2. Put the file in public/screenshots/ (e.g. public/screenshots/dashboard.webp).
 * 3. Replace the slot's entry with the image's details, e.g.
 *      dashboard: { src: "/screenshots/dashboard.webp", alt: "Owner dashboard with today's collection", width: 1600, height: 1000 },
 *    (width and height are the image's real pixel size).
 * Delete a slot's entry to show text and module icons there instead.
 */

/** Skeleton layouts for placeholder screens. */
export type ScreenLayout = "dashboard" | "list" | "form" | "chat" | "calendar" | "invoice" | "board" | "pass" | "pay";

export type Screenshot =
  | {
      /** Path under public/, e.g. "/screenshots/dashboard.webp". */
      src: string;
      /** What the screen shows, for screen readers. */
      alt: string;
      width: number;
      height: number;
    }
  | {
      /** Placeholder until the real screenshot is added. */
      placeholder: ScreenLayout;
      alt: string;
    };

/**
 * Slot ids:
 * - "dashboard": home page hero (desktop screen)
 * - a module slug from content/features.ts: that module's page, its home card and its /product row
 * - "member-pass", "member-history", "member-pay", "member-booking", "member-invoices": phone screens
 *   on /member-app ("member-pass" also appears on the home page)
 */
export const screenshots: Record<string, Screenshot | undefined> = {
  dashboard: { placeholder: "dashboard", alt: "Zemmer owner dashboard" },

  members: { placeholder: "list", alt: "Zemmer member list" },
  billing: { placeholder: "invoice", alt: "Zemmer GST invoice" },
  attendance: { placeholder: "list", alt: "Zemmer front desk check-ins" },
  classes: { placeholder: "calendar", alt: "Zemmer class schedule" },
  staff: { placeholder: "list", alt: "Zemmer staff and PT packages" },
  branches: { placeholder: "dashboard", alt: "Zemmer branch comparison" },
  leads: { placeholder: "board", alt: "Zemmer leads pipeline" },
  whatsapp: { placeholder: "chat", alt: "Zemmer WhatsApp reminders" },
  retention: { placeholder: "list", alt: "Zemmer retention list" },
  workouts: { placeholder: "form", alt: "Zemmer workout plan" },
  reports: { placeholder: "dashboard", alt: "Zemmer reports dashboard" },
  copilot: { placeholder: "chat", alt: "Zemmer AI copilot" },

  "member-pass": { placeholder: "pass", alt: "Zemmer member app pass" },
  "member-history": { placeholder: "list", alt: "Zemmer member app check-in history" },
  "member-pay": { placeholder: "pay", alt: "Zemmer member app payment" },
  "member-booking": { placeholder: "calendar", alt: "Zemmer member app class booking" },
  "member-invoices": { placeholder: "invoice", alt: "Zemmer member app invoices" },
};

export function getScreenshot(id: string): Screenshot | undefined {
  return screenshots[id];
}
