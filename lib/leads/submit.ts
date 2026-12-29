import "server-only";
import { z } from "zod";
import { DOMAIN } from "@/lib/env";
import { isProductionDeploy, serverEnv } from "@/lib/env.server";
import { sendToPlatform, visitorContext } from "@/lib/platform/ingest";
import { describeInterest, ownerNotification, visitorGreeting, wantsGreeting, type EmailContent } from "./emails";
import { leadPayloadSchema, type LeadPayload } from "./schema";

export type SubmitResult = { ok: true; via: "platform" | "api" | "email" | "console" } | { ok: false; reason: string };

const TIMEOUT_MS = 8000;

function describe(error: unknown): string {
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error);
}

/* ---------------------------------------------------------------- platform lead API */

/**
 * Body for POST {PLATFORM_API_URL}/public/v1/leads (zemmer-monorepo packages/core/src/crm/capture.ts,
 * `apiLeadSchema`, strict: unknown fields are rejected). The website's own fields that the API
 * doesn't have go into `message`.
 */
export function toPlatformLead(lead: LeadPayload) {
  const [first, ...rest] = (lead.name ?? lead.email.split("@")[0]).trim().split(/\s+/);
  const details = [
    lead.gymName && `Gym: ${lead.gymName}`,
    lead.city && `City: ${lead.city}`,
    lead.branches && `Branches: ${lead.branches}`,
    lead.approxMembers && `Members: ${lead.approxMembers}`,
    lead.preferredSlot && `Best time to call: ${lead.preferredSlot}`,
    lead.plan && `Plan viewed: ${lead.plan}`,
    lead.message,
  ]
    .filter(Boolean)
    .join("\n");
  const clip = (v: string | undefined, max: number) => (v ? v.slice(0, max) : undefined);
  return {
    first_name: first.slice(0, 60),
    last_name: clip(rest.join(" "), 60) || undefined,
    phone: lead.phone,
    email: lead.email,
    interest: clip(describeInterest(lead.interest), 300),
    message: clip(details, 1000) || undefined,
    source: "Website",
    utm_source: clip(lead.utm.source, 120),
    utm_medium: clip(lead.utm.medium, 120),
    utm_campaign: clip(lead.utm.campaign, 120),
    utm_term: clip(lead.utm.term, 120),
    utm_content: clip(lead.utm.content, 120),
    referrer: clip(lead.referrer, 300),
    consent: { given: true as const, text: lead.consent.text.slice(0, 500), marketing: false },
  };
}

async function sendToApi(lead: LeadPayload, apiUrl: string, apiKey: string): Promise<SubmitResult> {
  try {
    const response = await fetch(`${apiUrl.replace(/\/+$/, "")}/public/v1/leads`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${apiKey}`,
        "content-type": "application/json",
        accept: "application/json",
        "idempotency-key": `web-${crypto.randomUUID()}`,
      },
      body: JSON.stringify(toPlatformLead(lead)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) return { ok: false, reason: `lead API HTTP ${response.status}` };
    return { ok: true, via: "api" };
  } catch (error) {
    return { ok: false, reason: `lead API ${describe(error)}` };
  }
}

/* ---------------------------------------------------------------- email (Resend) */

const resendResponse = z.object({ id: z.string() });

async function sendEmail(
  to: string,
  content: EmailContent,
  replyTo?: string,
): Promise<{ ok: true } | { ok: false; reason: string } | undefined> {
  const env = serverEnv();
  if (!env.RESEND_API_KEY) return undefined;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: env.LEAD_FROM ?? `Zemmer <hello@${DOMAIN}>`,
        to: [to],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject: content.subject,
        text: content.text,
        html: content.html,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    if (!response.ok) {
      // Resend explains refusals (unverified sender, bad address) in the body; keep it for the logs.
      const detail = await response.text().catch(() => "");
      return { ok: false, reason: `email HTTP ${response.status} ${detail.slice(0, 300)}`.trim() };
    }
    const parsed = resendResponse.safeParse(await response.json().catch(() => null));
    if (!parsed.success) return { ok: false, reason: "email provider sent an unexpected response" };
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: `email ${describe(error)}` };
  }
}

/* ---------------------------------------------------------------- submit */

/**
 * The one place leads leave the site.
 * 0. Store it in the Zemmer platform console (Website leads) when WEBSITE_INGEST_URL/KEY are set.
 * 1. Deliver the lead: LEAD_MODE=api posts it to the platform (falls back to email);
 *    LEAD_MODE=email emails it to LEAD_INBOX through Resend.
 * 2. Tell the team: LEAD_INBOX gets every lead by email, in both modes.
 * 3. Thank the visitor: demo requests get a confirmation email (best effort; never fails the form).
 * Outside a production deploy with nothing configured, the lead is logged so forms work locally.
 */
export async function submitLead(input: LeadPayload): Promise<SubmitResult> {
  const parsed = leadPayloadSchema.safeParse(input);
  if (!parsed.success) return { ok: false, reason: `invalid lead: ${parsed.error.message}` };
  const lead = parsed.data;
  const env = serverEnv();
  const owner = ownerNotification(lead);

  let delivered: SubmitResult | undefined;
  const failures: string[] = [];

  const stored = await sendToPlatform(
    "leads",
    { ...lead, visitor: await visitorContext() },
    `web-${crypto.randomUUID()}`,
  );
  if (stored?.ok) delivered = { ok: true, via: "platform" };
  else if (stored) failures.push(stored.reason);

  if (env.LEAD_MODE === "api") {
    if (env.PLATFORM_API_URL && env.LEAD_API_KEY) {
      const result = await sendToApi(lead, env.PLATFORM_API_URL, env.LEAD_API_KEY);
      if (result.ok) delivered ??= result;
      else failures.push(result.reason);
    } else {
      failures.push("PLATFORM_API_URL or LEAD_API_KEY is not set");
    }
  }

  const ownerEmail = env.LEAD_INBOX ? await sendEmail(env.LEAD_INBOX, owner, lead.email) : undefined;
  if (ownerEmail?.ok) delivered ??= { ok: true, via: "email" };
  else if (ownerEmail) failures.push(ownerEmail.reason);
  else if (!delivered) failures.push("RESEND_API_KEY or LEAD_INBOX is not set");

  if (!delivered && !isProductionDeploy && !env.RESEND_API_KEY) {
    console.info(`[leads] no email provider configured; lead logged instead:\n${owner.text}`);
    delivered = { ok: true, via: "console" };
  }

  if (!delivered) {
    const reason = failures.join("; ");
    console.error(`[leads] lead not delivered: ${reason}`);
    return { ok: false, reason };
  }
  if (failures.length) console.error(`[leads] delivered, with problems: ${failures.join("; ")}`);

  if (wantsGreeting(lead)) {
    const greeting = await sendEmail(lead.email, visitorGreeting(lead), env.LEAD_INBOX);
    if (greeting && !greeting.ok) console.error(`[leads] confirmation email not sent: ${greeting.reason}`);
  }

  return delivered;
}
