"use server";

import type { FormState } from "@/lib/leads/form-state";
import { processLeadForm } from "@/lib/leads/process";
import { contactSchema } from "@/lib/leads/schema";

export async function submitContact(prev: FormState, formData: FormData): Promise<FormState> {
  return processLeadForm(prev, formData, contactSchema, (values) => ({
    ...values,
    interest: `contact:${values.topic}`,
  }));
}
