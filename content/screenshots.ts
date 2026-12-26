/** Real Zemmer screens rendered with fictional demo records. Only publish sanitised captures here. */
export type Screenshot = {
  src: string;
  srcSet: string;
  alt: string;
  width: number;
  height: number;
};

function capture(id: string, alt: string, height?: number): Screenshot {
  const phone = id.startsWith("member-");
  const base = `/screenshots/${id}`;
  const width = phone ? 1242 : 2732;
  const src = `${base}.webp`;
  const previews = phone ? [620] : [768, 1440];

  return {
    src,
    srcSet: [...previews.map((w) => `${base}-${w}.webp ${w}w`), `${src} ${width}w`].join(", "),
    alt,
    width,
    height: height ?? (phone ? 2532 : 1728),
  };
}

export const screenshots: Record<string, Screenshot | undefined> = {
  dashboard: capture(
    "dashboard",
    "Zemmer gym management dashboard with member counts, renewal rate, collections and dues",
    1564,
  ),
  members: capture("members", "Gym member directory with plans, expiry dates, branch and membership status"),
  billing: capture("billing", "Gym GST invoice showing line items, tax, payments and the remaining balance"),
  attendance: capture(
    "attendance",
    "Gym attendance screen with front desk check-ins, check-outs and the number of members in the gym",
  ),
  classes: capture("classes", "Weekly gym class schedule with trainers, bookings and available places"),
  staff: capture("staff", "Gym staff invitation and team list with roles and branch access"),
  branches: capture("branches", "Daily visits and collections with a side-by-side comparison of two gym branches"),
  leads: capture("leads", "Gym CRM with leads grouped by stage from first enquiry to trial and follow-up"),
  whatsapp: capture("whatsapp", "WhatsApp conversation about renewing a gym membership alongside a reminder template"),
  retention: capture("retention", "Gym members who need follow-up, reasons for each flag and suggested actions"),
  workouts: capture("workouts", "Workout templates with training level, schedule and member assignments"),
  reports: capture(
    "reports",
    "Gym revenue report comparing invoices with collections and listing payments received",
    1840,
  ),
  copilot: capture("copilot", "Zemmer Copilot answering questions about branch collections and upcoming renewals"),
  "member-pass": capture("member-pass", "Demo gym membership card with a QR pass, plan and expiry date"),
  "member-history": capture("member-history", "A four-day training streak and recent check-in and check-out times"),
  "member-pay": capture("member-pay", "Member payment screen showing dues, partial payment and online payment options"),
  "member-booking": capture("member-booking", "Member class schedule with a booking, open places and a waitlist"),
  "member-invoices": capture("member-invoices", "Paid member invoice with GST breakdown and a PDF download button"),
};

export function getScreenshot(id: string): Screenshot | undefined {
  return Object.hasOwn(screenshots, id) ? screenshots[id] : undefined;
}
