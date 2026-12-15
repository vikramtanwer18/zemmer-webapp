/**
 * Refreshes content/plans.snapshot.json from the live plans API (CLAUDE.md §7).
 * Usage: PLATFORM_API_URL=https://platform.zemmer.in/api pnpm plans:snapshot
 * Writes the file only when the response passes the Zod schema.
 */
import { existsSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { plansEndpoint } from "../lib/plans/load";
import { plansResponseSchema } from "../lib/plans/schema";

const root = resolve(__dirname, "..");
for (const file of [".env.local", ".env"]) {
  const path = resolve(root, file);
  if (existsSync(path)) {
    try {
      process.loadEnvFile(path);
    } catch {
      // Ignore malformed env files; the variable check below explains what's missing.
    }
  }
}

function fail(message: string): never {
  console.error(`plans:snapshot failed: ${message}`);
  process.exit(1);
}

async function main() {
  const apiUrl = process.env.PLATFORM_API_URL;
  if (!apiUrl) fail("PLATFORM_API_URL is not set (set it in the environment or .env.local).");

  const timeoutMs = Number(process.env.PLANS_API_TIMEOUT_MS) || 10000;
  const url = plansEndpoint(apiUrl);

  let response: Response;
  try {
    response = await fetch(url, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (error) {
    fail(`could not reach ${url}: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!response.ok) fail(`${url} returned HTTP ${response.status}`);

  let json: unknown;
  try {
    json = await response.json();
  } catch {
    fail(`${url} did not return JSON`);
  }

  const parsed = plansResponseSchema.safeParse(json);
  if (!parsed.success) fail(`response failed validation:\n${parsed.error.message}`);

  const target = resolve(root, "content/plans.snapshot.json");
  writeFileSync(target, `${JSON.stringify(parsed.data, null, 2)}\n`, "utf8");
  console.log(`Wrote ${target} (${parsed.data.plans.length} plans, generated ${parsed.data.generatedAt}).`);
}

void main();
