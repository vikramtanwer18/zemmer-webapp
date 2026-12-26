/**
 * Search metadata and keyword targets, one entry per route. This is the only place page titles
 * and descriptions are written, except MDX pages (blog and legal), which keep theirs in front matter.
 *
 * Rules, checked by tests/unit/seo.test.ts:
 * - `title` is 50 to 60 characters once " | Zemmer" is added; `description` is 140 to 155.
 * - A `primary` keyword belongs to one page only, so two pages never compete for the same search.
 * - No prices or trial lengths here: they come from the plans API (see lib/seo/pricing.ts).
 *
 * `keywords` is for planning and tests. It is never printed on the page.
 */
export interface PageSeo {
  title: string;
  description: string;
  keywords: { primary: string; secondary: string[] };
}

export const pageSeo = {
  "/": {
    title: "Best Gym Management Software in India",
    description:
      "Manage gym memberships, attendance, billing, CRM and WhatsApp automation with Zemmer. Start your free trial with AI-powered gym management software.",
    keywords: {
      primary: "gym management software India",
      secondary: ["gym management software", "best gym management software in India", "AI gym management software"],
    },
  },
  "/pricing": {
    title: "Affordable gym management software pricing",
    // Used only if the plans have no monthly price; otherwise lib/seo/pricing.ts adds the live one.
    description:
      "Affordable gym management software for single gyms and chains in India. Compare Zemmer plans by members, branches and features, then start a free trial.",
    keywords: {
      primary: "affordable gym management software",
      secondary: ["gym management software under ₹500", "gym software price in India"],
    },
  },
  "/product": {
    title: "Gym management software features and modules",
    description:
      "See every Zemmer module: gym memberships, GST billing, QR attendance, class booking, CRM, WhatsApp reminders, staff, reports and an AI business copilot.",
    keywords: {
      primary: "gym management software features",
      secondary: ["gym management system modules"],
    },
  },

  "/product/members": {
    title: "Gym membership management software for India",
    description:
      "Gym membership management software for plans, freezes, transfers and renewals. Import members from Excel and see who expires in the next 7, 15 or 30 days.",
    keywords: {
      primary: "gym membership management software",
      secondary: ["gym member management", "import gym members from Excel"],
    },
  },
  "/product/billing": {
    title: "Gym billing software with GST invoices and UPI",
    description:
      "Gym billing software that puts your GSTIN and the right tax split on every invoice. Take UPI and card payments through your own Razorpay and track dues.",
    keywords: {
      primary: "gym billing software",
      secondary: ["GST billing software for gym", "gym fees and dues management"],
    },
  },
  "/product/attendance": {
    title: "Gym attendance software with QR code check-in",
    description:
      "Gym attendance software with QR check-in and check-out from the member's phone. The desk sees dues and expired plans, and you see who has stopped coming.",
    keywords: {
      primary: "gym attendance software",
      secondary: ["QR code attendance for gym", "gym check-in software"],
    },
  },
  "/product/classes": {
    title: "Class booking software for gyms and studios",
    description:
      "Put class timings on a schedule and let members book from their phone. Set limits per plan, and the waitlist moves up on its own when a member cancels.",
    keywords: {
      primary: "class booking software for gyms",
      secondary: ["gym class schedule", "class waitlist"],
    },
  },
  "/product/staff": {
    title: "Gym trainer, staff and PT package management",
    description:
      "Give owners, managers, front desk and trainers the right access. Sell PT packages that count sessions down, and see sessions per trainer for commissions.",
    keywords: {
      primary: "gym staff management",
      secondary: ["PT package tracking", "gym trainer commission"],
    },
  },
  "/product/branches": {
    title: "Multi-branch gym management software, one login",
    description:
      "Multi-branch gym management with one login: switch branches in a tap, keep staff to their own branch, and compare collections, check-ins and dues daily.",
    keywords: {
      primary: "multi-branch gym management software",
      secondary: ["compare gym branches", "branch-wise staff permissions"],
    },
  },
  "/product/leads": {
    title: "Gym CRM software for leads, trials and follow-ups",
    description:
      "Gym CRM software for walk-ins, calls and Instagram enquiries. Book trial sessions, see who needs a follow-up today and learn which sources bring members.",
    keywords: {
      primary: "gym CRM software",
      secondary: ["gym lead management", "gym enquiry management"],
    },
  },
  "/product/whatsapp": {
    title: "Gym WhatsApp automation software for renewals",
    description:
      "Gym WhatsApp automation for renewals, dues and class bookings. Reminders carry a payment link and go from your own number through the official API.",
    keywords: {
      primary: "gym WhatsApp automation software",
      secondary: ["WhatsApp reminders for gym", "gym renewal reminders"],
    },
  },
  "/product/retention": {
    title: "Member retention and dues recovery for gyms",
    description:
      "Get a daily list of gym members who stopped coming, owe money or end soon. Note every call, send a payment link for the exact amount and recover old dues.",
    keywords: {
      primary: "gym member retention",
      secondary: ["gym dues recovery"],
    },
  },
  "/product/workouts": {
    title: "Workout plan and diet chart software for gyms",
    description:
      "Trainers build workout plans and diet charts once and assign them to members, who follow along in the member app and log their weight and measurements.",
    keywords: {
      primary: "workout plan software for gyms",
      secondary: ["diet chart software", "gym member progress tracking"],
    },
  },
  "/product/reports": {
    title: "Gym reports and a daily dashboard for owners",
    description:
      "See today's gym collection, dues, check-ins and upcoming renewals on one screen, for one branch or all of them. Export any month to Excel for your CA.",
    keywords: {
      primary: "gym reports and dashboard",
      secondary: ["gym daily collection report"],
    },
  },
  "/product/copilot": {
    title: "AI copilot for gym owners: ask your own data",
    description:
      "Ask Zemmer's AI copilot who hasn't paid this month or which batch is emptiest. Answers come from your own gym's records, with the member list behind them.",
    keywords: {
      primary: "AI copilot for gym owners",
      secondary: ["AI for gym business"],
    },
  },

  "/member-app": {
    title: "Gym member app with QR pass, no app store needed",
    description:
      "A gym member app that opens from a link: QR check-in pass, dues and renewals by UPI or card, class booking and GST invoices, all on the member's phone.",
    keywords: {
      primary: "gym member app",
      secondary: ["gym app for members", "digital gym pass"],
    },
  },

  "/solutions/independent-gyms": {
    title: "Gym software for independent gyms in India",
    description:
      "Gym software for owners of a single gym: member records, GST bills, UPI payments, QR check-in and a list of expiring members your desk can call today.",
    keywords: {
      primary: "gym software for independent gyms",
      secondary: ["software for small gym", "single gym software"],
    },
  },
  "/solutions/multi-branch": {
    title: "Gym chain software for owners with 2 to 10 branches",
    description:
      "Gym chain software for owners with 2 to 10 branches. See each branch's collection, check-ins and dues side by side, and limit managers to their own branch.",
    keywords: {
      primary: "gym chain software",
      secondary: ["gym franchise software"],
    },
  },
  "/solutions/studios": {
    title: "Fitness studio management software for India",
    description:
      "Fitness studio management software for yoga, Pilates, dance, martial arts and CrossFit. Class schedules, booking limits per plan and automatic waitlists.",
    keywords: {
      primary: "fitness studio management software",
      secondary: ["yoga studio software", "CrossFit box software"],
    },
  },
  "/solutions/personal-training": {
    title: "Personal training software for PT studios",
    description:
      "Personal training software for PT studios and trainers. Sell session packages, bill them with GST, count every session and see sessions per trainer.",
    keywords: {
      primary: "personal training software",
      secondary: ["PT studio software"],
    },
  },

  "/why-zemmer": {
    title: "Gym software vs registers, Excel and desktop apps",
    description:
      "See how Zemmer compares with a paper register, Excel and WhatsApp, and with desktop gym software: payments, dues, GST bills, check-ins and reminders.",
    keywords: {
      primary: "gym software vs Excel",
      secondary: ["gym register software", "online vs desktop gym software"],
    },
  },
  "/demo": {
    title: "Book a 30-minute gym management software demo",
    description:
      "Book a 30-minute gym management software demo. See Zemmer with your own plans, batches and branches, ask about your data and leave with a setup plan.",
    keywords: {
      primary: "gym management software demo",
      secondary: ["gym software demo India"],
    },
  },
  "/contact": {
    title: "Contact Zemmer gym software sales and support",
    description:
      "Call, WhatsApp or email the Zemmer team in Jaipur about gym software plans and pricing, or get help with your account. We're here from 9 am to 7 pm IST.",
    keywords: {
      primary: "contact Zemmer",
      secondary: ["Zemmer support number"],
    },
  },
  "/about": {
    title: "About us: gym software built in Jaipur, India",
    description:
      "Zemmer builds gym management software in Jaipur for owners who run their desk on registers, Excel and WhatsApp today. Read why we built it and who we are.",
    keywords: {
      primary: "about Zemmer",
      secondary: ["gym software company in Jaipur"],
    },
  },
  "/security": {
    title: "Gym data security, backups and DPDP consent",
    description:
      "How Zemmer protects your gym's data: separate data per gym, encrypted connections, payments handled by Razorpay, official WhatsApp and DPDP Act consent.",
    keywords: {
      primary: "gym data security",
      secondary: ["DPDP Act for gyms"],
    },
  },

  /* Hidden until they have real content (they return 404 today), so they are ready when switched on. */
  "/customers": {
    title: "Gyms that run on Zemmer, in the owners' words",
    description:
      "Gym owners across India describe how they run their front desk, billing, attendance and renewals on Zemmer, in their own words and with their approval.",
    keywords: { primary: "Zemmer customer stories", secondary: [] },
  },
  "/founding-gyms": {
    title: "Founding gyms programme: benefits and how to apply",
    description:
      "Join Zemmer's founding gyms and start on our gym software early in return for feedback. Read what you get, what we ask of you and how to apply for a place.",
    keywords: { primary: "Zemmer founding gyms", secondary: [] },
  },
  "/blog": {
    title: "Guides for gym owners on GST, renewals and more",
    description:
      "Practical guides on running a gym in India: GST on memberships, renewals, front desk routines, and how to move from a paper register to gym software.",
    keywords: { primary: "how to run a gym in India", secondary: [] },
  },
  "/changelog": {
    title: "Changelog: what's new in Zemmer gym software",
    description:
      "Every Zemmer release, newest first: what is new and what has changed in the gym software for owners, front desk staff, trainers and members at your gym.",
    keywords: { primary: "Zemmer changelog", secondary: [] },
  },
} satisfies Record<string, PageSeo>;

/** A route with an entry above. */
export type SeoPath = keyof typeof pageSeo;

export function isSeoPath(path: string): path is SeoPath {
  return Object.hasOwn(pageSeo, path);
}
