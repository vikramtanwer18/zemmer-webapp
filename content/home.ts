/**
 * Home page copy. Prices and trial length are never written here: they come from the plans API.
 * Module names and one-liners come from content/features.ts.
 */
export const home = {
  hero: {
    badge: { label: "New", text: "AI business copilot for gym owners", href: "/product/copilot" },
    title: "AI-Powered Gym Management Software for India",
    lead: "Memberships, QR attendance, GST billing, gym CRM, WhatsApp automation and an AI business copilot, on one platform. Built for gyms, studios and chains across India.",
    proof: ["GST-ready invoices", "UPI and card via Razorpay", "Official WhatsApp Business API", "Works on any phone"],
  },

  features: {
    title: "Every job at your gym, in one place",
    lead: "From the front desk to your bank account. Each part works on its own and better together.",
    /** The six modules shown as large cards, in order. */
    spotlight: ["members", "attendance", "billing", "leads", "whatsapp", "copilot"],
    moreTitle: "And everything around it",
    more: ["classes", "staff", "branches", "retention", "workouts", "reports"],
  },

  steps: {
    title: "Live in a week, not a quarter",
    lead: "No installation and no hardware. Your team keeps working while you move over.",
    items: [
      {
        title: "Bring your members across",
        body: "Save your member sheet as CSV and check the import preview. Reconcile membership end dates and dues separately before going live.",
      },
      {
        title: "Set your plans and payments",
        body: "Add the plans you already sell, your GSTIN and your Razorpay account. Invoices number themselves.",
      },
      {
        title: "Open the desk",
        body: "Members scan in and out with the QR in their app. Reminders and reports run in the background.",
      },
    ],
  },

  calculator: {
    title: "How much is slipping through?",
    lead: "Put in your own numbers to estimate the fees at risk each month from late or missed renewals.",
    resultLabel: "Monthly fees at risk",
    note: "Estimate, based on your numbers.",
    whatZemmerDoes: [
      "An expiring list every morning, so nobody's end date passes unnoticed.",
      "WhatsApp reminders with a payment link, sent before the plan ends.",
      "Dues shown in red at the front desk, before the member walks in.",
    ],
  },

  memberApp: {
    title: "A member app without the app store",
    lead: "Members open a link and add Zemmer to their home screen. Their pass, payments and bookings live there.",
    points: [
      "QR pass that refreshes every 30 seconds",
      "Pay dues and renew from the phone",
      "Book classes and see invoices",
    ],
  },

  multiBranch: {
    title: "One login for every branch",
    lead: "Staff see only their own branch. You see every branch's collection, check-ins and dues side by side.",
    points: [
      "Switch branches without logging out",
      "Per-branch invoice series and staff",
      "Compare branches every day",
    ],
  },

  india: {
    title: "Built for gyms in India",
    items: [
      { title: "GST invoices", body: "CGST and SGST, or IGST, with your GSTIN on every bill." },
      { title: "Your own Razorpay", body: "UPI and card payments settle straight to your bank." },
      { title: "Your WhatsApp number", body: "Reminders go from your own WhatsApp Business number." },
      { title: "Rupees and IST", body: "Prices in ₹ with Indian grouping, times in IST." },
      { title: "DPDP Act consent", body: "Member consent is recorded with the date and what they agreed to." },
      { title: "Any phone", body: "Works on low-end Android phones and a weak connection." },
    ],
  },

  pricing: {
    title: "Affordable plans that grow with your gym",
  },

  faqTitle: "Questions owners ask about gym management software",
  cta: {
    title: "Run your gym on one platform",
    lead: "Start a free trial today, or book a 30-minute demo and we'll set it up with you.",
  },
};
