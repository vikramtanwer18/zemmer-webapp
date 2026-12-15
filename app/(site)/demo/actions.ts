"use server";

import type { FormState } from "@/lib/leads/form-state";
import { processLeadForm } from "@/lib/leads/process";
import { demoSchema } from "@/lib/leads/schema";

export async function submitDemo(prev: FormState, formData: FormData): Promise<FormState> {
  return processLeadForm(prev, formData, demoSchema, (values, meta) => ({
    ...values,
    interest: meta.interest ?? "demo",
    plan: meta.plan,
  }));
}
