import { after } from "next/server";
import { z } from "zod";
import { ingestEnabled, sendToPlatform, visitorContext } from "@/lib/platform/ingest";

/**
 * A location the visitor agreed to share (components/layout/location-prompt.tsx: they pressed
 * "Allow location" and then allowed it in the browser). Passed to the platform console with their
 * IP address after the response, so it never slows the page.
 */

const bodySchema = z.object({
  path: z.string().max(300).regex(/^\//),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  accuracy: z.number().min(0).max(1_000_000).optional(),
});

export async function POST(request: Request) {
  if (!ingestEnabled()) return new Response(null, { status: 204 });
  const text = await request.text().catch(() => "");
  if (text.length > 1000) return new Response(null, { status: 413 });
  let parsed;
  try {
    parsed = bodySchema.safeParse(JSON.parse(text));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!parsed.success) return new Response(null, { status: 400 });
  const visitor = await visitorContext();
  after(async () => {
    const result = await sendToPlatform("locations", { ...parsed.data, visitor });
    if (result && !result.ok) console.error(`[location] not recorded: ${result.reason}`);
  });
  return new Response(null, { status: 204 });
}
