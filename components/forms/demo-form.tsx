"use client";

import { useEffect } from "react";
import { submitDemo } from "@/app/(site)/demo/actions";
import { Button } from "@/components/ui/button";
import { ConsentNote } from "@/components/ui/consent-note";
import { site } from "@/content/site";
import { track } from "@/lib/analytics";
import {
  branchOptions,
  demoSchema,
  memberOptions,
  slotOptions,
  type DemoInput,
  type DemoValues,
} from "@/lib/leads/schema";
import { FormAlert, SelectField, TextareaField, TextField } from "./fields";
import { FormSuccess } from "./form-success";
import { MetaFields } from "./meta-fields";
import { Turnstile } from "./turnstile";
import { useLeadForm } from "./use-lead-form";

/** Book-a-demo form (plan §4.9). Reads ?plan= and ?interest= from the URL into hidden fields. */
export function DemoForm() {
  const { state, pending, register, onSubmit, errorFor, errorList, showSummary } = useLeadForm<DemoInput, DemoValues>(
    demoSchema,
    submitDemo,
  );

  useEffect(() => {
    if (state.status === "success") track("demo_submit", { form: "demo" });
  }, [state.status]);

  if (state.status === "success") {
    return <FormSuccess title="Request sent.">{site.demoResponsePromise}</FormSuccess>;
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-label="Book a demo">
      {showSummary ? (
        <FormAlert message="Fix these and send again:" errors={errorList} />
      ) : state.status === "error" && state.message ? (
        <FormAlert message={state.message} />
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="demo-name"
          label="Your name"
          autoComplete="name"
          error={errorFor("name")}
          {...register("name")}
        />
        <TextField
          id="demo-phone"
          label="Mobile number"
          prefix="+91"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="98200 41234"
          error={errorFor("phone")}
          {...register("phone")}
        />
        <TextField
          id="demo-email"
          label="Email"
          type="email"
          autoComplete="email"
          error={errorFor("email")}
          {...register("email")}
        />
        <TextField
          id="demo-gym"
          label="Gym name"
          autoComplete="organization"
          error={errorFor("gymName")}
          {...register("gymName")}
        />
        <TextField
          id="demo-city"
          label="City"
          autoComplete="address-level2"
          error={errorFor("city")}
          {...register("city")}
        />
        <SelectField
          id="demo-branches"
          label="Branches"
          options={branchOptions}
          error={errorFor("branches")}
          {...register("branches")}
        />
        <SelectField
          id="demo-members"
          label="Approximate members"
          options={memberOptions}
          error={errorFor("approxMembers")}
          {...register("approxMembers")}
        />
        <SelectField
          id="demo-slot"
          label="Best time for the call"
          hint="Monday to Saturday, IST"
          options={slotOptions}
          error={errorFor("preferredSlot")}
          {...register("preferredSlot")}
        />
      </div>
      <TextareaField
        id="demo-message"
        label="Anything we should know?"
        optional
        hint="For example: we use Excel today and have 2 trainers selling PT."
        error={errorFor("message")}
        {...register("message")}
      />

      <MetaFields readQuery />
      <Turnstile action="demo" resetKey={state.attempt} />

      <div className="flex flex-col gap-4">
        <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto sm:self-start">
          {pending ? "Sending request" : "Send request"}
        </Button>
        <ConsentNote />
      </div>
    </form>
  );
}
