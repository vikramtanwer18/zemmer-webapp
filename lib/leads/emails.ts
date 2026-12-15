import { site } from "@/content/site";
import { SITE_URL } from "@/lib/env";
import { signupUrl } from "@/lib/links";
import { branchOptions, memberOptions, slotOptions, type LeadPayload } from "./schema";

/** One email, in plain text and simple HTML (both are sent; mail apps pick one). */
export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

const labelOf = (opts: readonly { value: string; label: string }[], value?: string) =>
  opts.find((o) => o.value === value)?.label ?? value;

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const interestLabel: Record<string, string> = {
  demo: "Demo request",
  founding: "Founding gyms application",
  chain: "Chain (10+ branches) enquiry",
  "contact:sales": "Contact: sales",
  "contact:support": "Contact: support",
};

export function describeInterest(interest: string): string {
  if (interestLabel[interest]) return interestLabel[interest];
  if (interest.startsWith("notify:")) return `Notify me: ${interest.slice("notify:".length)}`;
  return interest;
}

/** Every field of the lead, in a fixed order, with readable labels. */
export function leadRows(lead: LeadPayload): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Request", describeInterest(lead.interest)],
    ["Name", lead.name],
    ["Mobile", lead.phone],
    ["Email", lead.email],
    ["Gym", lead.gymName],
    ["City", lead.city],
    ["Branches", labelOf(branchOptions, lead.branches)],
    ["Approx. members", labelOf(memberOptions, lead.approxMembers)],
    ["Best time to call", labelOf(slotOptions, lead.preferredSlot)],
    ["Topic", lead.topic],
    ["Plan they looked at", lead.plan],
    ["Message", lead.message],
    ["Sent from", lead.sourcePage],
    ["First landing page", lead.landingPage],
    ["Referrer", lead.referrer],
    ["utm_source", lead.utm.source],
    ["utm_medium", lead.utm.medium],
    ["utm_campaign", lead.utm.campaign],
    ["utm_term", lead.utm.term],
    ["utm_content", lead.utm.content],
    ["Consent text", lead.consent.text],
    ["Consent given at", lead.consent.at],
  ];
  return rows.filter((r): r is [string, string] => typeof r[1] === "string" && r[1] !== "");
}

/** Sent to the Zemmer team (LEAD_INBOX) for every enquiry. */
export function ownerNotification(lead: LeadPayload): EmailContent {
  const rows = leadRows(lead);
  const who = lead.gymName ? `${lead.gymName}${lead.city ? `, ${lead.city}` : ""}` : (lead.name ?? lead.email);
  const subject = `${describeInterest(lead.interest)}: ${who}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(
      ([k, v]) =>
        `<tr><th align="left" style="border-bottom:1px solid #c9ced6;color:#4a5160;font-weight:600">${escapeHtml(k)}</th><td style="border-bottom:1px solid #c9ced6">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>`;
  return { subject, text, html };
}

/** Demo-form enquiries get a confirmation; contact and notify forms don't. */
export function wantsGreeting(lead: LeadPayload): boolean {
  return lead.interest === "demo" || lead.interest === "founding" || lead.interest === "chain";
}

/** Thank-you email to the person who booked a demo. */
export function visitorGreeting(lead: LeadPayload): EmailContent {
  const firstName = (lead.name ?? "").trim().split(/\s+/)[0] || "there";
  const slot = labelOf(slotOptions, lead.preferredSlot);
  const trialHref = signupUrl({ location: "demo-email" });
  const { phoneDisplay, supportHours, supportEmail } = site.contact;

  const paragraphs = [
    `Hi ${firstName},`,
    `Thanks for booking a Zemmer demo${lead.gymName ? ` for ${lead.gymName}` : ""}. We've got your request.`,
    `We'll call you${lead.phone ? ` on ${lead.phone}` : ""}${slot ? ` (${slot.toLowerCase()})` : ""} to fix a time for a 30-minute call. We'll show you Zemmer with your own plans and prices, answer your questions and plan your setup.`,
    `Can't wait? You can start a free trial now and explore on your own: ${trialHref}`,
    `Questions in the meantime? Reply to this email, or call or WhatsApp us on ${phoneDisplay} (${supportHours}).`,
    `Team Zemmer\n${SITE_URL.replace(/^https?:\/\//, "")}`,
  ];

  const text = paragraphs.join("\n\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5;color:#14181f;max-width:560px">${paragraphs
    .map((p) => {
      const safe = escapeHtml(p).replace(/\n/g, "<br>");
      return `<p style="margin:0 0 16px">${safe.replace(
        escapeHtml(trialHref),
        `<a href="${escapeHtml(trialHref)}" style="color:#204289">Start your free trial</a>`,
      )}</p>`;
    })
    .join(
      "",
    )}<p style="margin:0;color:#4a5160;font-size:13px">You're getting this because you asked for a demo on ${escapeHtml(
    SITE_URL.replace(/^https?:\/\//, ""),
  )}. Questions about your data: ${escapeHtml(supportEmail)}.</p></div>`;

  return { subject: "Your Zemmer demo request", text, html };
}
