import { after } from "next/server";
import { z } from "zod";
import { ingestEnabled, sendToPlatform, visitorContext } from "@/lib/platform/ingest";

/**
 * Page-view beacon (components/layout/visit-beacon.tsx). Answers at once; the view is passed to the
 * platform console after the response, so a slow or failing platform never slows the site.
 * Same-origin and cookieless: no consent banner needed, nothing stored in the browser.
 */

const beaconSchema = z.object({
  path: z.string().max(300).regex(/^\//),
  referrer: z.string().max(500).optional().catch(undefined),
  utm: z
    .object({
      source: z.string().max(120).optional(),
      medium: z.string().max(120).optional(),
      campaign: z.string().max(120).optional(),
    })
    .optional()
    .catch(undefined),
});

export async function POST(request: Request) {
  if (!ingestEnabled()) return new Response(null, { status: 204 });
  const text = await request.text().catch(() => "");
  if (text.length > 2000) return new Response(null, { status: 413 });
  let parsed;
  try {
    parsed = beaconSchema.safeParse(JSON.parse(text));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!parsed.success) return new Response(null, { status: 400 });
  const visitor = await visitorContext();
  const siteHost = request.headers.get("host") ?? undefined;
  after(async () => {
    const result = await sendToPlatform("visits", { ...parsed.data, siteHost, visitor });
    if (result && !result.ok) console.error(`[visits] not recorded: ${result.reason}`);
  });
  return new Response(null, { status: 204 });
}
