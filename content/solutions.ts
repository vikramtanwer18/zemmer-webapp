import type { FaqItem } from "./types";

/**
 * Solution pages (plan §4.6). `planCode` maps to a plan `code` in the plans API; if the API
 * has no plan with that code, the page leaves the plan block out.
 */
export interface Solution {
  slug: string;
  name: string;
  hero: { title: string; lead: string };
  /** The owner's situation in plain words. */
  situation: string;
  problems: {
    title: string;
    body: string;
    /** Modules that solve it. */
    modules: string[];
  }[];
  planCode: string;
  planReason: string;
  faq: FaqItem[];
  meta: { title: string; description: string };
  /** Extra section for chains: branch comparison and per-branch permissions. */
  multiBranch?: boolean;
}

export const solutions: Solution[] = [
  {
    slug: "independent-gyms",
    name: "Independent gyms",
    hero: {
      title: "Run your gym without the register and the calculator",
      lead: "For owners of a single gym who still do the accounts at night. Fees, GST bills, check-ins and renewals, on the desk phone.",
    },
    situation:
      "You opened the gym, you know most members by name, and you're often at the desk yourself. Fees go in a register, GST bills come from a receipt book, and renewals depend on someone remembering to call. When you're away, nobody is quite sure who has paid.",
    problems: [
      {
        title: "Knowing who has paid",
        body: "Every payment, part payment and due sits on the member's page, with a GST invoice for each one. No more page-by-page searches when a member says they paid for three months.",
        modules: ["billing", "members"],
      },
      {
        title: "Members training on expired plans",
        body: "Members check in with the QR on their phone, and the desk sees dues and expired plans in red before they reach the floor.",
        modules: ["attendance"],
      },
      {
        title: "Renewals that slip through",
        body: "The expiring list shows everyone ending in the next 7, 15 or 30 days with their mobile number, so the desk can call them today. WhatsApp reminders with a payment link go out on their own.",
        modules: ["members", "whatsapp"],
      },
    ],
    planCode: "starter",
    planReason: "Covers members, GST billing, payments, QR check-in and the member app for one gym.",
    faq: [
      {
        q: "I'm not good with computers. Can I still use it?",
        a: "If you can use WhatsApp, you can use Zemmer. We'll help you set up your plans and import your members on a call.",
      },
      {
        q: "Can I move my members from the register?",
        a: "Yes. Type them in, or put them in an Excel sheet first and import it with a preview before saving.",
      },
      {
        q: "What if my gym grows to a second branch?",
        a: "Change plans and add the branch. Your members, payments and history stay where they are.",
      },
    ],
    meta: {
      title: "Gym software for independent gyms in India",
      description:
        "For single-location gyms: member records, GST bills, UPI payments, QR check-in and an expiring list your desk can work from.",
    },
  },
  {
    slug: "multi-branch",
    name: "Multi-branch chains",
    hero: {
      title: "One login for every branch",
      lead: "For owners running two to ten branches. See every branch's day on one screen, and keep each manager to their own branch.",
    },
    situation:
      "Each branch has a manager, a register and an Excel sheet that doesn't match the others. You call around every night to find out the day's collection. A member who trains at two branches has two records, and a manager can see more than they should.",
    problems: [
      {
        title: "Calling every manager for the day's numbers",
        body: "Collections, check-ins and dues for each branch, side by side, updated as each desk records them.",
        modules: ["branches", "reports"],
      },
      {
        title: "Staff seeing more than they should",
        body: "Give each manager and receptionist access only to the branch they work at. You see all of them.",
        modules: ["branches", "staff"],
      },
      {
        title: "Members who train at two branches",
        body: "Plans can cover one branch or every branch. The member has one record wherever they check in.",
        modules: ["branches", "attendance"],
      },
    ],
    planCode: "pro",
    planReason: "Includes branch comparison and per-branch staff permissions.",
    multiBranch: true,
    faq: [
      {
        q: "Can each branch have its own GSTIN?",
        a: "Yes. Each branch can have its own GSTIN and invoice series, if your branches are registered separately.",
      },
      {
        q: "Can I move a member between branches?",
        a: "Yes. Their history, payments and dues move with them.",
      },
      {
        q: "We have more than ten branches.",
        a: "Talk to sales and we'll set up a plan for your chain.",
      },
    ],
    meta: {
      title: "Multi-branch gym management software",
      description:
        "For gym chains with 2 to 10 branches: one login, a branch switcher, per-branch staff permissions and a side-by-side comparison.",
    },
  },
  {
    slug: "studios",
    name: "Studios",
    hero: {
      title: "Fill every class, without the WhatsApp group",
      lead: "For yoga, Pilates, dance and martial arts studios and CrossFit boxes. Schedules, class limits per plan and waitlists that move up on their own.",
    },
    situation:
      "Your studio runs on batches and class slots. Bookings happen on a WhatsApp group, class packs are tracked on paper, and when a capped class has no-shows, someone on the waiting list missed out for nothing.",
    problems: [
      {
        title: "Double bookings in the group chat",
        body: "Members book from the app, up to the class capacity. When it's full, they join the waitlist instead of arguing about who replied first.",
        modules: ["classes"],
      },
      {
        title: "Class packs that never add up",
        body: "Sell plans with a class limit, like 12 classes a month, and Zemmer counts every booking against it.",
        modules: ["classes", "members"],
      },
      {
        title: "No-shows in a capped class",
        body: "When someone cancels, the next person waiting gets the spot. Trainers mark who came, and no-shows are counted.",
        modules: ["classes", "attendance"],
      },
    ],
    planCode: "growth",
    planReason: "Includes class booking, waitlists and trainer schedules.",
    faq: [
      {
        q: "Can I run drop-in classes?",
        a: "Yes. Sell a single-class pass at the desk and book the person straight into the class.",
      },
      {
        q: "Can members cancel a booking?",
        a: "Yes, up to a cut-off you set, for example 2 hours before the class.",
      },
      {
        q: "Do you handle term-based batches, like a 3-month course?",
        a: "Yes. Set the plan's duration and the batch timing, and members on it can book only that batch.",
      },
    ],
    meta: {
      title: "Studio software for yoga, dance and CrossFit",
      description:
        "Class schedules, booking limits per plan and automatic waitlists for yoga, Pilates, dance and martial arts studios and CrossFit boxes.",
    },
  },
  {
    slug: "personal-training",
    name: "Personal training",
    hero: {
      title: "Every session counted, every package paid",
      lead: "For PT studios and trainers who sell packages. Track sessions used, collect payments with GST invoices and work out trainer payouts.",
    },
    situation:
      "You sell PT in packages of 12 or 24 sessions. The count lives in a trainer's notebook, payments come in parts, and at the end of the month you work out each trainer's commission from memory and WhatsApp messages.",
    problems: [
      {
        title: "Disputes over sessions left",
        body: "Trainers mark each session from their phone, and the member sees the same count in their app.",
        modules: ["staff"],
      },
      {
        title: "Collecting for packages",
        body: "Bill packages with GST, take part payments, and send a payment link for what's still due.",
        modules: ["billing"],
      },
      {
        title: "Working out trainer payouts",
        body: "See sessions taken per trainer each month, so commissions are worked out from records rather than memory.",
        modules: ["staff"],
      },
    ],
    planCode: "growth",
    planReason: "Includes PT packages, trainer logins and session tracking.",
    faq: [
      {
        q: "I'm an independent trainer, not a gym. Does Zemmer fit?",
        a: "Yes, if you sell packages and want sessions and payments tracked. Talk to us about how you work.",
      },
      {
        q: "Can a package expire?",
        a: "Yes. Set an expiry date when you sell it, and the member sees it in their app.",
      },
      {
        q: "Can trainers see their own payouts?",
        a: "Trainers see their sessions. Who sees the money is up to you, set by role.",
      },
    ],
    meta: {
      title: "PT package and trainer software for gyms",
      description:
        "Sell personal training packages, track every session, bill with GST and see sessions per trainer for monthly payouts.",
    },
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}
