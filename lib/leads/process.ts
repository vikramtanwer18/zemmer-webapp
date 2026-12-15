import "server-only";
import type { z } from "zod";
import { HONEYPOT_FIELD_NAME } from "@/components/forms/constants";
import { CONSENT_TEXT } from "@/components/ui/consent-note";
import { site } from "@/content/site";
import { clientIp, readAttribution } from "./attribution";
import type { FormState } from "./form-state";
import { formMetaSchema, type FormMeta, type LeadPayload } from "./schema";
import { submitLead } from "./submit";
import { verifyTurnstile } from "./turnstile";

/** Honeypot field: hidden from people, often filled in by bots. */
export const HONEYPOT_FIELD = HONEYPOT_FIELD_NAME;

type LeadFields = Omit<LeadPayload, "consent" | "sourcePage" | "utm" | "landingPage" | "referrer">;

function fieldErrorsFrom(error: z.ZodError): Partial<Record<string, string>> {
  const out: Partial<Record<string, string>> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

function stringEntries(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") out[key] = value;
  }
  return out;
}

/**
 * Validate, check Turnstile, read attribution, then submit. Every lead form action goes through here,
 * so behaviour (and the consent record) stays the same everywhere.
 */
export async function processLeadForm<S extends z.ZodType>(
  prev: FormState,
  formData: FormData,
  schema: S,
  toLead: (values: z.output<S>, meta: FormMeta) => LeadFields,
): Promise<FormState> {
  const attempt = (prev.attempt ?? 0) + 1;
  const raw = stringEntries(formData);

  if (raw[HONEYPOT_FIELD]) {
    // Pretend it worked; don't tell bots what tripped them.
    return { status: "success", attempt };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      fieldErrors: fieldErrorsFrom(parsed.error),
      message: "Check the highlighted fields and send again.",
      attempt,
    };
  }

  const meta = formMetaSchema.parse(raw);

  const human = await verifyTurnstile(raw["cf-turnstile-response"], await clientIp());
  if (!human.ok) {
    return {
      status: "error",
      message: "We couldn't confirm you're not a bot. Wait for the check above the button to finish, then send again.",
      attempt,
    };
  }

  const attr = await readAttribution();
  const lead: LeadPayload = {
    ...toLead(parsed.data, meta),
    consent: { text: CONSENT_TEXT, at: new Date().toISOString() },
    sourcePage: meta.sourcePage,
    utm: {
      source: attr?.utm_source,
      medium: attr?.utm_medium,
      campaign: attr?.utm_campaign,
      term: attr?.utm_term,
      content: attr?.utm_content,
    },
    landingPage: attr?.landing,
    referrer: attr?.referrer,
  };

  const result = await submitLead(lead);
  if (!result.ok) {
    return {
      status: "error",
      message: `Your request didn't go through. Try again in a minute, or email ${site.contact.salesEmail}.`,
      attempt,
    };
  }
  return { status: "success", attempt };
}
