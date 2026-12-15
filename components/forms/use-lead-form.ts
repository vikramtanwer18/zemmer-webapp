"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { startTransition, useActionState, useEffect, type FormEvent } from "react";
import { useForm, type FieldValues, type Path, type Resolver } from "react-hook-form";
import type { z } from "zod";
import { initialFormState, type FormState } from "@/lib/leads/form-state";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

/**
 * React Hook Form for instant client checks, then the server action (the source of truth)
 * via useActionState. Server field errors are pushed back into the form and focused.
 */
export function useLeadForm<I extends FieldValues, O>(schema: z.ZodType<O, I>, action: Action) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  const form = useForm<I, unknown, O>({
    resolver: zodResolver(schema as never) as unknown as Resolver<I, unknown, O>,
    mode: "onTouched",
    shouldFocusError: true,
  });
  const { setError, setFocus } = form;

  useEffect(() => {
    if (state.status !== "error" || !state.fieldErrors) return;
    const entries = Object.entries(state.fieldErrors).filter(([, m]) => !!m) as [string, string][];
    for (const [key, message] of entries) setError(key as Path<I>, { type: "server", message });
    if (entries[0]) setFocus(entries[0][0] as Path<I>);
  }, [state, setError, setFocus]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    const formEl = event.currentTarget;
    return form.handleSubmit(() => {
      const data = new FormData(formEl);
      startTransition(() => formAction(data));
    })(event);
  };

  const errors = form.formState.errors as Record<string, { message?: unknown } | undefined>;
  const errorFor = (name: keyof I & string): string | undefined => {
    const message = errors[name]?.message;
    return typeof message === "string" ? message : undefined;
  };
  const errorList = Object.values(errors)
    .map((e) => (typeof e?.message === "string" ? e.message : undefined))
    .filter((m): m is string => !!m);
  const showSummary = form.formState.submitCount > 0 && errorList.length > 0;

  return { state, pending, register: form.register, onSubmit, errorFor, errorList, showSummary };
}
