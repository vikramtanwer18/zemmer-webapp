"use server";

import type { FormState } from "./form-state";
import { processLeadForm } from "./process";
import { notifySchema } from "./schema";

/** "Get notified" on coming-soon module pages: interest is e.g. "notify:whatsapp". */
export async function submitNotify(prev: FormState, formData: FormData): Promise<FormState> {
  return processLeadForm(prev, formData, notifySchema, (values, meta) => ({
    ...values,
    interest: meta.interest ?? "notify:general",
  }));
}
