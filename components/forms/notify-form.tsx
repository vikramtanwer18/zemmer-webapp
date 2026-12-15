"use client";

import { Button } from "@/components/ui/button";
import { ConsentNote } from "@/components/ui/consent-note";
import { submitNotify } from "@/lib/leads/notify-action";
import { notifySchema, type NotifyInput, type NotifyValues } from "@/lib/leads/schema";
import { FormAlert, TextField } from "./fields";
import { FormSuccess } from "./form-success";
import { MetaFields } from "./meta-fields";
import { Turnstile } from "./turnstile";
import { useLeadForm } from "./use-lead-form";

/** "Get notified" for coming-soon modules. `interest` is e.g. "notify:whatsapp". */
export function NotifyForm({ interest, moduleName }: { interest: string; moduleName: string }) {
  const { state, pending, register, onSubmit, errorFor } = useLeadForm<NotifyInput, NotifyValues>(
    notifySchema,
    submitNotify,
  );

  if (state.status === "success") {
    return <FormSuccess title="You're on the list.">We&apos;ll email you when {moduleName} is ready.</FormSuccess>;
  }

  const fieldId = `notify-email-${interest.replace(/[^a-z0-9]/gi, "-")}`;

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative grid gap-4"
      aria-label={`Get notified about ${moduleName}`}
    >
      {state.status === "error" && state.message && !state.fieldErrors ? <FormAlert message={state.message} /> : null}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <TextField
          id={fieldId}
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="name@yourgym.in"
          className="flex-1"
          error={errorFor("email")}
          {...register("email")}
        />
        <Button type="submit" size="md" disabled={pending} className="h-12 sm:mt-[1.6875rem]">
          {pending ? "Sending" : "Get notified"}
        </Button>
      </div>
      <MetaFields interest={interest} />
      <Turnstile action="notify" resetKey={state.attempt} />
      <ConsentNote />
    </form>
  );
}
