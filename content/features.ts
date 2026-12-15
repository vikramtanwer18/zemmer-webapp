import type { FaqItem, FeatureStatus, Plate, Step } from "./types";

/**
 * Every Zemmer module (plan §4.4). The status here drives badges, noindex and the sitemap.
 * Never mark a module `live` before it ships.
 */
export interface Feature {
  slug: string;
  name: string;
  /** Short name for menus and tags. */
  shortName: string;
  plate: Plate;
  status: FeatureStatus;
  /** One line for menus and lists. */
  oneLiner: string;
  /** Two lines for the product overview. */
  description: string;
  /** Three specific facts for the home module explorer. */
  explorerFacts: [string, string, string];
  hero: { title: string; lead: string };
  problem: string;
  steps: Step[];
  details: string[];
  related: string[];
  faq: FaqItem[];
  meta: { title: string; description: string };
}

export const features: Feature[] = [
  {
    slug: "members",
    name: "Members & memberships",
    shortName: "Members",
    plate: "blue",
    status: "live",
    oneLiner: "Every member, plan, freeze and end date in one list.",
    description:
      "Member profiles with plan, start and end dates, dues and visit history. Freeze, transfer or upgrade a membership without redoing the maths.",
    explorerFacts: [
      "Freeze a membership and the end date moves on its own",
      "Import your Excel sheet with a preview before anything is saved",
      "See everyone expiring in the next 7, 15 or 30 days",
    ],
    hero: {
      title: "Every member, every plan, every end date",
      lead: "Add a member at the desk in under a minute, sell the plans you already run, and always know who expires this week.",
    },
    problem:
      "The register says one thing, the Excel sheet says another, and the receptionist remembers a third. When a member says they paid for three months, someone goes looking through old pages to check. Freezes and transfers live in somebody's memory.",
    steps: [
      {
        title: "Set up the plans you sell",
        body: "Monthly, quarterly, yearly, couple plans, morning batches. Set the price, duration and GST once.",
      },
      {
        title: "Add or import members",
        body: "Type in a new member at the desk, or upload your Excel sheet, match the columns and check the preview.",
      },
      {
        title: "Change a membership",
        body: "Freeze for a trip, transfer to a friend or upgrade mid-way. Dates and dues update for you.",
      },
      {
        title: "See who expires next",
        body: "The expiring list shows everyone ending in the next 7, 15 or 30 days, with their mobile number.",
      },
    ],
    details: [
      "Freeze a membership for a set number of days; the end date moves automatically.",
      "Transfer a membership to another person, with a note of who approved it.",
      "Upgrade mid-way and the unused value of the old plan is credited to the new one.",
      "Sell add-ons such as PT sessions or a locker on the same bill.",
      "Import members from Excel or CSV with column matching and a preview first.",
      "Search by name, mobile number or member ID from the front desk.",
      "Each member's page shows plan history, payments, dues and check-ins.",
      "Every member gets a pass in the member app, linked to their mobile number.",
    ],
    related: ["billing", "attendance", "retention"],
    faq: [
      {
        q: "Can I import my existing members from Excel?",
        a: "Yes. Upload an .xlsx or .csv file, match your columns to Zemmer's fields, check the preview and import. Members keep their current end dates and dues.",
      },
      {
        q: "Can one member have two memberships?",
        a: "Yes. For example, a gym plan and a separate yoga batch, each with its own dates and price.",
      },
      {
        q: "What happens when a membership ends?",
        a: "The member moves to the expired list. Their history stays, and you can renew them from the same page.",
      },
    ],
    meta: {
      title: "Gym membership management software",
      description:
        "Manage gym members, plans, freezes, transfers and renewals in one place. Import from Excel and see who expires this week.",
    },
  },
  {
    slug: "billing",
    name: "Billing, GST & payments",
    shortName: "Billing & GST",
    plate: "red",
    status: "live",
    oneLiner: "GST bills, UPI and card payments, and a dues list that adds itself up.",
    description:
      "Every payment gets a GST invoice with your GSTIN and the right tax split. Members pay by UPI or card into your own Razorpay account.",
    explorerFacts: [
      "A GST invoice with your GSTIN for every payment",
      "UPI and card payments go to your own Razorpay account",
      "Part payments stay on the dues list until they're cleared",
    ],
    hero: {
      title: "Every bill GST-ready, every rupee tracked",
      lead: "Take cash, UPI or card at the desk or through a payment link. Zemmer writes the GST invoice and keeps the dues list up to date.",
    },
    problem:
      "At the end of the month you sit with the receipt book and a calculator, working out CGST and SGST for each bill. Part payments are written in the margin. You find out someone still owes money only when they stop coming.",
    steps: [
      {
        title: "Record a payment",
        body: "Pick the member, the plan and how they paid: cash, UPI, card or bank transfer. Part payments are fine.",
      },
      {
        title: "The invoice writes itself",
        body: "Invoice number, tax split and your GSTIN are filled in: CGST and SGST, or IGST where it applies.",
      },
      {
        title: "Send a payment link",
        body: "For renewals and dues, share a Razorpay payment link. When the member pays, the payment and invoice are recorded.",
      },
      {
        title: "Close the day",
        body: "See cash, UPI and card totals for the day, so the desk's cash count has something to match.",
      },
    ],
    details: [
      "Invoice numbers run in a series per financial year, with your own prefix.",
      "CGST and SGST, or IGST where it applies, worked out on every invoice.",
      "Your GSTIN, business address and SAC code print on every invoice.",
      "Take a part payment today and the balance stays on the dues list with the member's name.",
      "UPI and card payments settle to your own Razorpay account; Zemmer never holds your money.",
      "Payment links for renewals and dues are marked paid as soon as the member pays.",
      "Discounts need a reason, so you can see who gave what to whom.",
      "Download any invoice as a PDF, or export a month of invoices for your CA.",
    ],
    related: ["members", "retention", "reports"],
    faq: [
      {
        q: "Do I need a Razorpay account?",
        a: "Only for online payments. You connect your own Razorpay account, and money settles to your bank on Razorpay's terms. Cash and other payments you record at the desk work without it.",
      },
      {
        q: "What if my gym isn't registered for GST?",
        a: "Switch GST off in settings and Zemmer issues plain receipts without tax lines. Switch it on when you register.",
      },
      {
        q: "Can my CA get the invoices?",
        a: "Yes. Export any month's invoices as Excel or PDF and send them across.",
      },
    ],
    meta: {
      title: "Gym billing software with GST and UPI",
      description:
        "GST invoices with CGST/SGST or IGST, UPI and card payments through your own Razorpay account, part payments and a dues list.",
    },
  },
  {
    slug: "attendance",
    name: "QR check-in & check-out",
    shortName: "QR check-in",
    plate: "green",
    status: "live",
    oneLiner: "Members scan in and out with a QR; the desk sees dues and who is inside right now.",
    description:
      "Members check in and check out with a QR in the member app that changes every 30 seconds. The desk sees the plan and any dues the moment they arrive, and who is on the floor right now.",
    explorerFacts: [
      "Check in and check out with a QR that changes every 30 seconds",
      "Dues and expired plans show in red at the desk",
      "See who is inside right now, and how long each visit lasted",
    ],
    hero: {
      title: "Know who walked in, who left, and who still owes",
      lead: "Members scan their QR on the way in and on the way out. The desk sees their plan and any dues before they reach the floor, and who is inside at any moment.",
    },
    problem:
      "In the morning rush nobody checks the register properly. Members on expired plans keep training for weeks. Nobody knows how many people are on the floor at 7 pm, and at the end of the month you can't say who actually comes and who has quietly stopped.",
    steps: [
      {
        title: "Member shows their pass",
        body: "The QR in the member app changes every 30 seconds, so last week's screenshot won't get anyone in.",
      },
      {
        title: "Scan in, scan out",
        body: "Scan with the desk phone or tablet camera when the member arrives and again when they leave. Both times are saved.",
      },
      {
        title: "Dues show up first",
        body: "If the member owes money or the plan has ended, the desk sees it in red before letting them in.",
      },
      {
        title: "See who is inside",
        body: "The desk sees how many members are on the floor right now. You see visit lengths, busy hours and who stopped coming.",
      },
    ],
    details: [
      "The member's QR changes every 30 seconds, so shared screenshots don't work.",
      "Members scan out when they leave, so each visit has a start and end time.",
      "A live count of members inside, per branch, for the desk and the owner.",
      "Staff can check a member in by name or mobile number if their phone is dead.",
      "Expired plans and dues are flagged at check-in, in red.",
      "Works with any Android phone or tablet with a camera at the desk.",
      "The member's pass opens on a weak connection, and check-ins sync when the desk is back online.",
      "Attendance per member, per day and per batch timing.",
      "A list of members not seen in 7, 14 or 30 days, with their mobile numbers.",
    ],
    related: ["members", "classes", "retention"],
    faq: [
      {
        q: "Do I need biometric machines or turnstiles?",
        a: "No. A phone or tablet with a camera at the desk is enough.",
      },
      {
        q: "Do members have to scan out?",
        a: "Scanning out records how long they trained and keeps the count of members inside right. If a member forgets, the visit closes on its own at the end of the day.",
      },
      {
        q: "What if a member forgets their phone?",
        a: "Staff search by name or mobile number and check them in by hand. It's marked as a manual check-in, so you can see how often it happens.",
      },
      {
        q: "Can members check in at another branch?",
        a: "If their plan covers that branch. You choose which branches each plan works at.",
      },
    ],
    meta: {
      title: "QR check-in and check-out for gyms",
      description:
        "QR check-in and check-out from the member's phone. Staff see dues at the desk, and you see who is inside and who stopped coming.",
    },
  },
  {
    slug: "classes",
    name: "Classes & booking",
    shortName: "Classes",
    plate: "green",
    status: "live",
    oneLiner: "Batches, class slots and waitlists that move up on their own.",
    description:
      "Put yoga, Zumba, HIIT and spin timings on a schedule. Members book from the app, and the waitlist moves up when someone cancels.",
    explorerFacts: [
      "Bookings stop when a class is full",
      "The waitlist moves up when someone cancels",
      "Limit classes per plan, e.g. 12 a month",
    ],
    hero: {
      title: "Full classes, no double bookings",
      lead: "Put your class timings on a schedule. Members book from the app, and when someone cancels, the next person waiting gets the spot.",
    },
    problem:
      "Class slots get booked on a WhatsApp group, and someone always says they replied first. Trainers walk into a half-empty room because people didn't turn up and nobody knew in advance.",
    steps: [
      {
        title: "Build the schedule",
        body: "Add classes with trainer, room, time and capacity. Repeat them every week.",
      },
      {
        title: "Members book",
        body: "Members book from the member app, up to the number of classes their plan allows.",
      },
      {
        title: "The waitlist moves",
        body: "When someone cancels, the first person waiting is booked and told in the app.",
      },
      {
        title: "Mark who came",
        body: "The trainer marks attendance from their phone; no-shows are counted against the member.",
      },
    ],
    details: [
      "Set a capacity per class; bookings stop when it's full.",
      "The waitlist moves up automatically when a booking is cancelled.",
      "Choose how late members can cancel, for example 2 hours before the class.",
      "Limit classes by plan: a Silver member gets 12 classes a month.",
      "Each trainer sees their own schedule for the day on their phone.",
      "No-shows are counted per member.",
      "Repeat a class weekly, or add a one-off workshop.",
    ],
    related: ["attendance", "staff", "members"],
    faq: [
      {
        q: "Can I limit how many classes a member books?",
        a: "Yes, per plan. For example 12 classes a month, 3 a week, or unlimited.",
      },
      {
        q: "Are members told when the waitlist moves?",
        a: "Yes, in the member app, and on WhatsApp if you use the WhatsApp & automation module.",
      },
      {
        q: "Can walk-ins pay for a single class?",
        a: "Yes. Sell a drop-in pass at the desk and book them into the class.",
      },
    ],
    meta: {
      title: "Class booking software for gyms and studios",
      description:
        "Class schedules, booking limits per plan and waitlists that move up automatically when a member cancels.",
    },
  },
  {
    slug: "staff",
    name: "Trainers, staff & PT packages",
    shortName: "Staff & PT",
    plate: "green",
    status: "live",
    oneLiner: "Staff logins with the right permissions, and PT sessions that count down.",
    description:
      "Sell PT packages, assign a trainer and track every session used. Each staff member gets a login that shows only what their job needs.",
    explorerFacts: [
      "PT packages with a session count and an expiry date",
      "Roles for owner, manager, front desk and trainer",
      "Sessions per trainer each month, for commissions",
    ],
    hero: {
      title: "Every PT session counted",
      lead: "Sell PT packages, assign a trainer and track sessions used. Give each person on your team a login that shows only what they need.",
    },
    problem:
      "PT packages are tracked in the trainer's notebook. When a member says four sessions are left and the trainer says two, there's no record to settle it. Meanwhile the front desk login can see and change everything.",
    steps: [
      {
        title: "Add your team",
        body: "Give each person a role: owner, manager, front desk or trainer.",
      },
      {
        title: "Sell a PT package",
        body: "Choose the trainer, number of sessions and expiry. It's billed like any other plan, with GST.",
      },
      {
        title: "Sessions count down",
        body: "The trainer marks a session done from their phone, and the member sees the count in their app.",
      },
      {
        title: "Work out payouts",
        body: "See sessions taken per trainer this month to work out commissions.",
      },
    ],
    details: [
      "Roles for owner, manager, front desk and trainer, each with its own permissions.",
      "Front desk can take payments but can't give discounts above a limit you set.",
      "PT packages with a session count and an expiry date.",
      "Trainers mark sessions from their phone; members see the count in their app.",
      "Sessions per trainer per month, for working out commissions.",
      "Remove a staff member's access in one step when they leave.",
      "A log of who changed a payment or a membership, and when.",
    ],
    related: ["classes", "members", "branches"],
    faq: [
      {
        q: "Can trainers see members' payments?",
        a: "Only if you allow it. By default a trainer sees their own members, sessions and schedule, not the money.",
      },
      {
        q: "What if a member disputes a session?",
        a: "Every session has the date, time and the trainer who marked it, so you can check together.",
      },
      {
        q: "Is there a limit on staff logins?",
        a: "Each plan includes a number of staff logins. See pricing for the current limits.",
      },
    ],
    meta: {
      title: "Trainer, staff and PT package management",
      description:
        "Staff roles and permissions for gyms, PT packages that count sessions down, and monthly sessions per trainer for commissions.",
    },
  },
  {
    slug: "branches",
    name: "Multi-branch",
    shortName: "Multi-branch",
    plate: "blue",
    status: "live",
    oneLiner: "One login across branches, with staff limited to their own branch.",
    description:
      "Switch between branches in one tap, give staff access only to where they work, and compare today's numbers across every branch.",
    explorerFacts: [
      "Switch branches without logging out",
      "Staff see only the branch they work at",
      "Collections and check-ins side by side, per branch",
    ],
    hero: {
      title: "All your branches, one login",
      lead: "Switch branches in one tap, keep staff to the branch they work at, and see every branch's numbers for today on one screen.",
    },
    problem:
      "Each branch has its own register and its own manager's Excel sheet. You call three people every night to find out the day's collection. A member who trains at two branches ends up with two records and two sets of dues.",
    steps: [
      {
        title: "Add your branches",
        body: "Each branch has its own address, invoice series, staff and, if registered separately, its own GSTIN.",
      },
      {
        title: "Decide who sees what",
        body: "Managers and staff see only their branch. You see all of them.",
      },
      {
        title: "One record per member",
        body: "Plans can cover one branch or all of them. The member's record is the same wherever they check in.",
      },
      {
        title: "Compare branches",
        body: "Collections, check-ins, new members and dues for each branch, side by side.",
      },
    ],
    details: [
      "Switch branches from the top bar without logging out.",
      "A separate invoice series per branch, and a separate GSTIN where branches are registered separately.",
      "Plans that work at one branch or at every branch.",
      "Staff permissions set per branch.",
      "Daily collection, check-ins and dues by branch.",
      "Move a member from one branch to another and keep their history.",
    ],
    related: ["reports", "staff", "members"],
    faq: [
      {
        q: "Do I pay separately for each branch?",
        a: "Branches are part of the plan limits. See pricing for how many branches each plan includes.",
      },
      {
        q: "Can a branch manager see other branches' numbers?",
        a: "Only if you give them access. By default managers see their own branch.",
      },
      {
        q: "My branches have different owners. Does that work?",
        a: "Each branch can have its own GSTIN and invoice series. If they are separate businesses, talk to us about the right setup.",
      },
    ],
    meta: {
      title: "Multi-branch gym management software",
      description:
        "Run 2 to 10 gym branches from one login: per-branch staff permissions, invoice series, GSTIN and a side-by-side comparison.",
    },
  },
  {
    slug: "leads",
    name: "Leads & CRM",
    shortName: "Leads",
    plate: "yellow",
    status: "live",
    oneLiner: "Every walk-in and enquiry followed up until they join or say no.",
    description:
      "Log enquiries from the desk, Instagram or phone calls, book a trial, and see who needs a follow-up today.",
    explorerFacts: [
      "Walk-ins, calls and Instagram enquiries in one list",
      "Book a trial and see who turned up",
      "A follow-up list for today, so nobody is forgotten",
    ],
    hero: {
      title: "No walk-in forgotten",
      lead: "Log every enquiry from the desk, Instagram or a phone call, book a trial, and see who still needs a call back today.",
    },
    problem:
      "Someone walks in, asks about fees and leaves a number on a slip of paper. Nobody calls back. Instagram messages pile up. At the end of the month you can't tell which enquiries joined or where they came from.",
    steps: [
      {
        title: "Log the enquiry",
        body: "Name, mobile, where they heard about you and what they want. Takes less time than the paper slip.",
      },
      {
        title: "Book a trial",
        body: "Pick a time for a trial session and assign a trainer to look after them.",
      },
      {
        title: "Follow up",
        body: "Each morning the desk sees who needs a call, with notes from the last conversation.",
      },
      {
        title: "See what converts",
        body: "Enquiries, trials and joins by source, so you know where new members come from.",
      },
    ],
    details: [
      "Log enquiries from walk-ins, calls, Instagram, Google and referrals.",
      "Book trial sessions with a trainer and a time.",
      "A daily follow-up list with notes from earlier calls.",
      "Turn a lead into a member without typing their details again.",
      "Enquiries, trials and joins by source each month.",
      "Mark a lead as not interested, with the reason.",
    ],
    related: ["whatsapp", "members", "copilot"],
    faq: [
      {
        q: "Can enquiries come in from my website or Instagram?",
        a: "Yes. Share your Zemmer enquiry form link in your Instagram bio or on your website, and every enquiry lands in the same list with its source.",
      },
      {
        q: "What happens when a lead joins?",
        a: "Convert the lead to a member in one step. Their name, mobile and source carry over, so nothing is typed twice.",
      },
      {
        q: "Is leads and CRM in every plan?",
        a: "See the pricing page for what each plan includes.",
      },
    ],
    meta: {
      title: "Lead and enquiry management for gyms",
      description:
        "Log walk-ins and enquiries, book trials and follow up until they join. See which sources bring in new members.",
    },
  },
  {
    slug: "whatsapp",
    name: "WhatsApp & automation",
    shortName: "WhatsApp",
    plate: "yellow",
    status: "live",
    oneLiner: "Renewal reminders and payment links from your own WhatsApp Business number.",
    description:
      "Reminders before a membership ends, with a payment link, sent from your own WhatsApp Business number through the official API.",
    explorerFacts: [
      "Reminders 7 days before a membership ends",
      "Sent from your own WhatsApp Business number",
      "Each message carries a payment link for that member",
    ],
    hero: {
      title: "Renewal reminders that go out on time",
      lead: "Reminders before a membership ends, with a payment link, sent from your own WhatsApp Business number through the official WhatsApp Business Platform.",
    },
    problem:
      "Every morning someone scrolls the register for renewals and sends the same message one by one from a personal phone. Broadcast lists miss people. When the receptionist leaves, the chats leave with her.",
    steps: [
      {
        title: "Connect your number",
        body: "Link your WhatsApp Business account. Meta bills message charges to that account directly.",
      },
      {
        title: "Choose the reminders",
        body: "Pick when each reminder goes out: before the end date, on the day, or after a payment is missed.",
      },
      {
        title: "Members get the message",
        body: "The member gets a message with their plan, end date and a link to pay.",
      },
      {
        title: "See who renewed",
        body: "Payments made through the link are recorded with the invoice, and the reminder stops.",
      },
    ],
    details: [
      "Uses the official WhatsApp Business Platform, not broadcast lists or unofficial tools.",
      "Messages go from your own business number and show your gym's name.",
      "Message charges are billed by Meta to your WhatsApp Business account, not by Zemmer.",
      "Reminders for renewals, dues, class bookings and birthdays, with text you can edit.",
      "Each renewal message links to a payment page for that member.",
      "Members can stop messages, and their choice is recorded.",
    ],
    related: ["billing", "retention", "leads"],
    faq: [
      {
        q: "Which reminders can I send?",
        a: "Renewal reminders before and after the end date, dues reminders, class booking updates and birthday wishes. You choose which are on and edit the text.",
      },
      {
        q: "Who pays for the WhatsApp messages?",
        a: "Meta charges per message and bills your WhatsApp Business account directly. Those charges are not part of your Zemmer plan.",
      },
      {
        q: "Can I use my current WhatsApp number?",
        a: "You need a number registered on the WhatsApp Business Platform. We help you connect it during setup.",
      },
    ],
    meta: {
      title: "WhatsApp renewal reminders for gyms",
      description:
        "Renewal and dues reminders with payment links, sent from your own WhatsApp Business number through the official API.",
    },
  },
  {
    slug: "retention",
    name: "Retention & dues recovery",
    shortName: "Retention",
    plate: "red",
    status: "live",
    oneLiner: "Spot members about to drop off and recover dues before they're written off.",
    description:
      "One daily list of members who stopped coming, owe money or end soon, for the desk to work through with notes.",
    explorerFacts: [
      "A daily list of members who stopped coming",
      "Dues sorted by how long they've been pending",
      "Notes on every call, so nobody is asked twice",
    ],
    hero: {
      title: "Catch members before they quit",
      lead: "See who has stopped coming, who owes money and whose plan ends soon, in one list your desk works through every day.",
    },
    problem:
      "Members rarely tell you they're leaving. They just stop coming, and you notice when the renewal doesn't happen. Small dues pile up and are forgotten until they're too old to ask for.",
    steps: [
      {
        title: "A daily list",
        body: "Members not seen for two weeks, dues past their date and plans ending soon, in one list.",
      },
      {
        title: "Call and note",
        body: "Note what the member said: travelling, injured, unhappy with a trainer, will pay Friday.",
      },
      {
        title: "Recover dues",
        body: "Send a payment link for the exact amount owed and see when it's paid.",
      },
    ],
    details: [
      "A daily list of members not seen in 14 days, with their last visit.",
      "Dues sorted by age, so the oldest are chased first.",
      "Call notes on each member, visible to everyone at the desk.",
      "Payment links for the exact amount owed.",
      "Offer a freeze instead of losing a member who is travelling or injured.",
      "Members recovered each month, counted from your own data.",
    ],
    related: ["billing", "attendance", "whatsapp"],
    faq: [
      {
        q: "Who decides who is on the daily list?",
        a: "Zemmer builds it each morning from attendance, dues and end dates. You choose how many days without a visit count as dropping off.",
      },
      {
        q: "Can the desk see what was said on the last call?",
        a: "Yes. Every call note sits on the member's page, so the next person to call knows what was promised.",
      },
    ],
    meta: {
      title: "Member retention and dues recovery for gyms",
      description:
        "A daily list of members who stopped coming or owe money, with call notes and payment links to recover dues.",
    },
  },
  {
    slug: "workouts",
    name: "Workouts, diet & progress",
    shortName: "Workouts",
    plate: "green",
    status: "live",
    oneLiner: "Workout plans, diet charts and body measurements in the member's app.",
    description:
      "Trainers build workout plans and diet charts once and assign them; members follow along and log progress in their app.",
    explorerFacts: [
      "Workout plans trainers can reuse across members",
      "Diet charts in the member's app, not on paper",
      "Weight and measurements tracked over time",
    ],
    hero: {
      title: "Plans members can follow from their phone",
      lead: "Trainers build a workout plan or diet chart once and assign it. Members see today's workout in their app and log their progress.",
    },
    problem:
      "Workout plans are written on a sheet that gets lost in a locker. Diet charts are forwarded as photos. When a member asks how much weight they've lost since joining, nobody has the numbers.",
    steps: [
      {
        title: "Build a plan",
        body: "Trainers put together exercises, sets and reps by day, and save it as a template.",
      },
      {
        title: "Assign it",
        body: "Assign the plan or a diet chart to a member, and adjust it for them.",
      },
      {
        title: "Track progress",
        body: "Members and trainers log weight and measurements, and both see the change.",
      },
    ],
    details: [
      "Workout plan templates trainers can reuse and adjust.",
      "Diet charts with vegetarian, eggetarian and non-veg options.",
      "Today's workout in the member's app.",
      "Weight and body measurements tracked over time.",
      "Trainers see which members logged their workouts this week.",
    ],
    related: ["staff", "classes", "members"],
    faq: [
      {
        q: "Do members see their plan on their phone?",
        a: "Yes. Today's workout and their diet chart are in the member app, and they log weight and measurements there.",
      },
      {
        q: "Can trainers reuse a plan?",
        a: "Yes. Save any plan as a template and assign it to other members, then adjust it for each one.",
      },
    ],
    meta: {
      title: "Workout plans and diet charts for gyms",
      description:
        "Workout plans, diet charts and progress tracking in the member's app, built and assigned by your trainers.",
    },
  },
  {
    slug: "reports",
    name: "Reports & dashboard",
    shortName: "Reports",
    plate: "blue",
    status: "live",
    oneLiner: "Today's collection, check-ins, dues and renewals on one screen.",
    description:
      "A daily dashboard for the owner: collected, outstanding, check-ins and renewals due, for one branch or all of them.",
    explorerFacts: [
      "Collected, outstanding and check-ins for today",
      "Renewals due this week, with their value",
      "One branch or all branches together",
    ],
    hero: {
      title: "Today's numbers before you leave the gym",
      lead: "Collected, outstanding, check-ins and renewals due, on one screen, for one branch or all of them.",
    },
    problem:
      "To know how the month is going you add up the receipt book, ask the desk how many came in and guess the dues. By the time the numbers are ready, the month is over.",
    steps: [
      {
        title: "Open the dashboard",
        body: "Today's collection, check-ins and dues, updated as the desk records them.",
      },
      {
        title: "Look ahead",
        body: "Renewals due in the next 7 and 30 days, with what they're worth.",
      },
      {
        title: "Export for your CA",
        body: "Download collections and invoices for any month as Excel.",
      },
    ],
    details: [
      "Today's collection by cash, UPI and card.",
      "Outstanding dues, with the members who owe them.",
      "Check-ins by day and by hour.",
      "Renewals due in the next 7 and 30 days, with their value.",
      "New members and plans sold this month.",
      "Filter by branch, or see all branches together.",
      "Export any report to Excel.",
    ],
    related: ["branches", "billing", "copilot"],
    faq: [
      {
        q: "Are the numbers live?",
        a: "Yes. Payments and check-ins appear on the dashboard as soon as the desk records them.",
      },
      {
        q: "Can I get the numbers on my phone?",
        a: "Yes. The dashboard works in your phone's browser.",
      },
    ],
    meta: {
      title: "Gym reports and owner dashboard",
      description:
        "See today's collection, dues, check-ins and upcoming renewals for one branch or all of them. Export to Excel for your CA.",
    },
  },
  {
    slug: "copilot",
    name: "AI business copilot",
    shortName: "AI copilot",
    plate: "yellow",
    status: "live",
    oneLiner: "Ask questions about your gym in plain words and get answers from your own data.",
    description:
      "Type a question like 'Who hasn't paid this month?' and get the answer from your own Zemmer data, with the list to act on.",
    explorerFacts: [
      "Ask in plain words, in English",
      "Answers come from your own Zemmer data",
      "Every answer links to the list behind it",
    ],
    hero: {
      title: "Ask your gym a question",
      lead: "Type 'Who hasn't paid this month?' or 'Which batch is emptiest?' and get the answer from your own data, with the list to act on.",
    },
    problem:
      "The answers are in your data, but finding them means knowing which report to open and which filter to set. Most owners don't have time to learn that, so the questions go unanswered.",
    steps: [
      {
        title: "Ask a question",
        body: "Type the question the way you'd ask your manager.",
      },
      {
        title: "Get the answer and the list",
        body: "The answer comes from your own records, with the members behind it so you can act.",
      },
      {
        title: "Act on it",
        body: "Open the list in Zemmer to call members, send payment links or note what they said.",
      },
    ],
    details: [
      "Ask questions about members, payments, check-ins and classes in plain English.",
      "Answers come only from your own Zemmer data.",
      "Each answer shows the list of members or payments behind it.",
      "Staff only get answers about what their role can already see.",
      "Your data is not used to train models for other gyms.",
    ],
    related: ["reports", "retention", "leads"],
    faq: [
      {
        q: "What can I ask?",
        a: "Questions about your members, payments, dues, check-ins, classes and trainers, such as 'Who hasn't paid this month?' or 'Which batch is emptiest?'.",
      },
      {
        q: "Will it see data I don't want it to?",
        a: "It follows the same permissions as your staff logins, and only reads your own gym's data.",
      },
    ],
    meta: {
      title: "AI copilot for gym owners",
      description:
        "Ask questions about your gym in plain words and get answers, with the lists behind them, from your own Zemmer data.",
    },
  },
];

export const featureBySlug = new Map(features.map((f) => [f.slug, f]));

export function getFeature(slug: string): Feature | undefined {
  return featureBySlug.get(slug);
}

export const plateOrder: Plate[] = ["blue", "red", "yellow", "green"];

export const plateGroupLabel: Record<Plate, string> = {
  blue: "Members and branches",
  red: "Money",
  yellow: "Growth",
  green: "Floor and classes",
};

export function featuresByPlate(): { plate: Plate; label: string; items: Feature[] }[] {
  return plateOrder.map((plate) => ({
    plate,
    label: plateGroupLabel[plate],
    items: features.filter((f) => f.plate === plate),
  }));
}

export const isIndexable = (f: Feature) => f.status !== "coming-soon";

/** The member app is a product surface rather than a module, but shares the green plate. */
export const memberApp = {
  name: "Member app",
  href: "/member-app",
  plate: "green" as Plate,
  status: "live" as FeatureStatus,
  oneLiner: "Pass, payments, bookings and invoices on the member's phone.",
};
