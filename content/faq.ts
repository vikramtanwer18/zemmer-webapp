import type { FaqItem } from "./types";

/** Home page FAQ (plan §4.1, section 11). Trial length is not repeated here: it comes from the API. */
export const homeFaq: FaqItem[] = [
  {
    q: "How do I choose the best gym management software in India?",
    a: "Start with the jobs your desk does every day. Check that it makes GST invoices, takes UPI, tracks attendance and dues, sends reminders from your own WhatsApp Business number and works on the phones you have. Then try it with your own members before you pay. Zemmer does all of these, though some are only on the bigger plans; the pricing page lists what each one includes.",
  },
  {
    q: "What does the AI in Zemmer do?",
    a: "The AI business copilot answers questions about your gym, such as 'Who hasn't paid this month?', from your own Zemmer data and shows the list behind the answer. It isn't part of every plan, so check the pricing page.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. Zemmer runs in the browser on any phone, tablet or computer. Log in from the front desk, your phone at home, or a laptop at another branch.",
  },
  {
    q: "Can I import my members from Excel?",
    a: "Yes. Upload your Excel or CSV sheet, match the columns to Zemmer's fields and check the preview before anything is saved. Members keep their current end dates and dues.",
  },
  {
    q: "How do GST invoices work?",
    a: "Add your GSTIN once. Every payment then gets a numbered tax invoice with the GST split worked out: CGST and SGST, or IGST where it applies. Export any month for your CA.",
  },
  {
    q: "Do members need to download an app?",
    a: "No app store needed. Members open a link, add the app to their home screen and see their pass, dues, bookings and invoices.",
  },
  {
    q: "What happens after the trial?",
    a: "Pick a plan and pay to keep going. If you don't, your account is paused, not deleted, so you can come back or export your data.",
  },
  {
    q: "Is my data safe?",
    a: "Each gym's data is kept separate, payments are handled by Razorpay, and you can export or delete your data on request. The security page explains how.",
  },
];

/** Pricing page FAQ (plan §4.2). */
export const pricingFaq: FaqItem[] = [
  {
    q: "Do prices include GST? Do I get a GST invoice?",
    a: "Yes, every price on this page includes GST. Every subscription payment comes with a GST invoice; add your GSTIN in billing settings so you can claim input tax credit.",
  },
  {
    q: "Can I change plans later?",
    a: "Yes. Upgrades apply straight away and you pay the difference for the rest of the period. Downgrades take effect at the end of the period you've paid for.",
  },
  {
    q: "Can I cancel? Do you give refunds?",
    a: "You can cancel any time from billing settings and keep access until the end of the paid period. Refunds follow our refund and cancellation policy.",
  },
  {
    q: "Can I take my data with me?",
    a: "Yes. Export members, payments, invoices and attendance to Excel at any time, on every plan.",
  },
  {
    q: "What happens when the trial ends?",
    a: "Choose a plan and pay to continue. If you don't, the account is paused and your data is kept, so you can pick up where you left off.",
  },
  {
    q: "How can I pay for Zemmer?",
    a: "UPI, debit or credit card, or net banking. Yearly plans can also be paid by bank transfer; talk to sales.",
  },
];
