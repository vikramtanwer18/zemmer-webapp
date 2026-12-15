"use client";

import { CircleCheck } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** Replaces a form after it's sent. Takes focus so screen readers announce it. */
export function FormSuccess({ title, children }: { title: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-panel border border-steel bg-paper p-6 outline-none">
      <p className="flex items-center gap-2 text-h3 font-semibold">
        <CircleCheck aria-hidden="true" strokeWidth={1.75} className="size-6 text-plate-green" />
        {title}
      </p>
      {children ? <div className="mt-2 text-body text-graphite">{children}</div> : null}
    </div>
  );
}
