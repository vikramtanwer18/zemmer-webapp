"use client";

import { submitContact } from "@/app/(site)/contact/actions";
import { Button } from "@/components/ui/button";
import { ConsentNote } from "@/components/ui/consent-note";
import { cx } from "@/components/ui/cx";
import { contactSchema, type ContactInput, type ContactValues } from "@/lib/leads/schema";
import { FieldError, FormAlert, TextareaField, TextField } from "./fields";
import { FormSuccess } from "./form-success";
import { MetaFields } from "./meta-fields";
import { Turnstile } from "./turnstile";
import { useLeadForm } from "./use-lead-form";

/** Shorter form for /contact: sales or support. */
export function ContactForm() {
  const { state, pending, register, onSubmit, errorFor, errorList, showSummary } = useLeadForm<
    ContactInput,
    ContactValues
  >(contactSchema, submitContact);

  if (state.status === "success") {
    return <FormSuccess title="Message sent.">We&apos;ll reply to the email address you gave.</FormSuccess>;
  }

  const topicError = errorFor("topic");

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5" aria-label="Contact Zemmer">
      {showSummary ? (
        <FormAlert message="Fix these and send again:" errors={errorList} />
      ) : state.status === "error" && state.message ? (
        <FormAlert message={state.message} />
      ) : null}

      <fieldset aria-describedby={topicError ? "contact-topic-error" : undefined}>
        <legend className="text-small font-semibold">What is it about?</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {[
            { value: "sales", label: "Plans and pricing" },
            { value: "support", label: "Help with my account" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={cx(
                "inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-control border bg-paper px-4 text-body has-[:checked]:border-plate-blue has-[:checked]:font-semibold",
                topicError ? "border-plate-red" : "border-steel",
              )}
            >
              <input type="radio" value={opt.value} className="size-4 accent-plate-blue" {...register("topic")} />
              {opt.label}
            </label>
          ))}
        </div>
        <FieldError id="contact-topic" error={topicError} />
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          id="contact-name"
          label="Your name"
          autoComplete="name"
          error={errorFor("name")}
          {...register("name")}
        />
        <TextField
          id="contact-phone"
          label="Mobile number"
          prefix="+91"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          error={errorFor("phone")}
          {...register("phone")}
        />
        <TextField
          id="contact-email"
          label="Email"
          type="email"
          autoComplete="email"
          className="sm:col-span-2"
          error={errorFor("email")}
          {...register("email")}
        />
      </div>
      <TextareaField id="contact-message" label="Message" error={errorFor("message")} {...register("message")} />

      <MetaFields />
      <Turnstile action="contact" resetKey={state.attempt} />

      <div className="flex flex-col gap-4">
        <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto sm:self-start">
          {pending ? "Sending message" : "Send message"}
        </Button>
        <ConsentNote />
      </div>
    </form>
  );
}
