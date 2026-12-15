/** State returned by the lead server actions to `useActionState`. Shared with the client. */
export interface FormState {
  status: "idle" | "success" | "error";
  fieldErrors?: Partial<Record<string, string>>;
  message?: string;
  /** Increments on every response, so the client can reset Turnstile and refocus. */
  attempt?: number;
}

export const initialFormState: FormState = { status: "idle", attempt: 0 };
