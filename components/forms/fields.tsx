import { CircleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cx } from "@/components/ui/cx";

const controlBase =
  "w-full rounded-control border bg-paper px-3 text-body text-ink placeholder:text-graphite/70 transition-colors duration-150 hover:border-graphite";

function describedBy(id: string, hint?: ReactNode, error?: string) {
  return [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
}

export function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-small text-ink">
      <CircleAlert aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-plate-red" />
      {error}
    </p>
  );
}

function Label({ id, label, optional }: { id: string; label: string; optional?: boolean }) {
  return (
    <label htmlFor={id} className="block text-small font-semibold text-ink">
      {label}
      {optional ? <span className="font-normal text-graphite"> (optional)</span> : null}
    </label>
  );
}

function Hint({ id, hint }: { id: string; hint?: ReactNode }) {
  if (!hint) return null;
  return (
    <p id={`${id}-hint`} className="mt-1 text-small text-graphite">
      {hint}
    </p>
  );
}

type InputProps = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  /** Fixed text before the input, e.g. "+91". */
  prefix?: string;
  className?: string;
};

export function TextField({ id, label, hint, error, optional, prefix, className, ...input }: InputProps) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <Hint id={id} hint={hint} />
      <div className={cx("mt-1.5 flex", prefix && "[&>input]:rounded-l-none")}>
        {prefix ? (
          <span
            aria-hidden="true"
            className="inline-flex h-12 items-center rounded-l-control border border-r-0 border-steel bg-concrete px-3 text-body text-graphite tabular"
          >
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={cx(controlBase, "h-12", error ? "border-plate-red" : "border-steel")}
          {...input}
        />
      </div>
      <FieldError id={id} error={error} />
    </div>
  );
}

type SelectProps = Omit<ComponentProps<"select">, "id"> & {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  options: readonly { value: string; label: string }[];
  placeholder?: string;
  className?: string;
};

export function SelectField({
  id,
  label,
  hint,
  error,
  options,
  placeholder = "Choose",
  className,
  ...select
}: SelectProps) {
  return (
    <div className={className}>
      <Label id={id} label={label} />
      <Hint id={id} hint={hint} />
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cx(
          controlBase,
          "mt-1.5 h-12 appearance-none bg-[length:16px] pr-9",
          error ? "border-plate-red" : "border-steel",
        )}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%234a5160' stroke-width='1.75'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 12px center",
        }}
        defaultValue=""
        {...select}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <FieldError id={id} error={error} />
    </div>
  );
}

type TextareaProps = Omit<ComponentProps<"textarea">, "id"> & {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
  className?: string;
};

export function TextareaField({ id, label, hint, error, optional, className, ...textarea }: TextareaProps) {
  return (
    <div className={className}>
      <Label id={id} label={label} optional={optional} />
      <Hint id={id} hint={hint} />
      <textarea
        id={id}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cx(controlBase, "mt-1.5 min-h-28 py-3", error ? "border-plate-red" : "border-steel")}
        {...textarea}
      />
      <FieldError id={id} error={error} />
    </div>
  );
}

/** Error summary at the top of a form. Announced as an alert when it appears. */
export function FormAlert({ message, errors }: { message?: string; errors?: string[] }) {
  if (!message && !errors?.length) return null;
  return (
    <div role="alert" className="rounded-panel border border-plate-red bg-paper p-4">
      {message ? (
        <p className="flex items-start gap-2 text-small font-semibold text-ink">
          <CircleAlert aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-4 shrink-0 text-plate-red" />
          {message}
        </p>
      ) : null}
      {errors?.length ? (
        <ul className="mt-2 list-disc pl-6 text-small text-ink">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
