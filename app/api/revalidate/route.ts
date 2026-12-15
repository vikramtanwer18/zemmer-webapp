import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { serverEnv } from "@/lib/env.server";
import { PLANS_TAG } from "@/lib/plans";

const bodySchema = z.object({ tag: z.literal(PLANS_TAG) });

function secretsMatch(given: string, expected: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    // Compare against itself so timing doesn't reveal the expected length.
    timingSafeEqual(b, b);
    return false;
  }
  return timingSafeEqual(a, b);
}

/**
 * Called by the Zemmer platform when a plan changes (plan §6):
 * POST with `x-revalidate-secret` and body `{ "tag": "plans" }`.
 */
export async function POST(request: Request) {
  let expected: string | undefined;
  try {
    expected = serverEnv().REVALIDATE_SECRET;
  } catch {
    expected = undefined;
  }
  if (!expected) {
    return Response.json({ revalidated: false, error: "Revalidation is not configured" }, { status: 500 });
  }

  const given = request.headers.get("x-revalidate-secret") ?? "";
  if (!given || !secretsMatch(given, expected)) {
    return Response.json({ revalidated: false, error: "Unauthorised" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ revalidated: false, error: "Body must be JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ revalidated: false, error: `Unknown tag; expected "${PLANS_TAG}"` }, { status: 400 });
  }

  revalidateTag(parsed.data.tag, "max");
  return Response.json({ revalidated: true, tag: parsed.data.tag });
}
