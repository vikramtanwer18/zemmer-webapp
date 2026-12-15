import { z } from "zod";

const utmValue = z.string().trim().min(1).max(120);

/** Server-side check of the attribution cookie before it is attached to a lead. */
export const attributionSchema = z.object({
  utm_source: utmValue.optional(),
  utm_medium: utmValue.optional(),
  utm_campaign: utmValue.optional(),
  utm_term: utmValue.optional(),
  utm_content: utmValue.optional(),
  landing: z.string().max(300).optional(),
  referrer: z.string().max(300).optional(),
  ts: z.number().int().optional(),
});
