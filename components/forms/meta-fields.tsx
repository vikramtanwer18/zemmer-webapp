"use client";

import { useEffect, useState } from "react";
import { HONEYPOT_FIELD_NAME } from "./constants";

/**
 * Hidden fields every lead form sends: the page it was sent from, and (on /demo) the plan and
 * interest from the query string. Read in the browser so the page itself stays static.
 */
export function MetaFields({ interest, readQuery = false }: { interest?: string; readQuery?: boolean }) {
  const [meta, setMeta] = useState<{ sourcePage: string; plan?: string; interest?: string }>({
    sourcePage: "/",
    interest,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    // Reading the URL after hydration keeps the page static; it can't be done during render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMeta({
      sourcePage: window.location.pathname,
      plan: readQuery ? (params.get("plan") ?? undefined) : undefined,
      interest: interest ?? (readQuery ? (params.get("interest") ?? undefined) : undefined),
    });
  }, [interest, readQuery]);

  return (
    <>
      <input type="hidden" name="sourcePage" value={meta.sourcePage} />
      {meta.plan ? <input type="hidden" name="plan" value={meta.plan} /> : null}
      {meta.interest ? <input type="hidden" name="interest" value={meta.interest} /> : null}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name={HONEYPOT_FIELD_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
    </>
  );
}
