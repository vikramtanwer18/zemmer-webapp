# Zemmer website

The public marketing site for Zemmer, gym management software for gyms in India. The product itself
(gym dashboard, member app, platform admin) lives in a separate monorepo; this site links to it and reads
one public API for plans.

- Project rules and design system: [CLAUDE.md](CLAUDE.md)
- Page specs, phases and progress: [docs/IMPLEMENTATION_PLAN.md](docs/IMPLEMENTATION_PLAN.md)

## Stack

Next.js 16 (App Router, Cache Components), TypeScript strict, Tailwind CSS v4 (tokens in
`styles/globals.css`), MDX for blog, changelog and legal pages, Zod, React Hook Form, Vitest, Playwright
with axe, and Lighthouse CI. Package manager: pnpm. Node 24 (see `.nvmrc`).

## Setup

```bash
pnpm install
cp .env.example .env.local   # optional: the site runs on defaults
pnpm dev                     # http://localhost:3000
```

Prices come from the Zemmer platform (`PLATFORM_API_URL`, locally `http://localhost:3001/api`). When it can't be reached, the site uses `content/plans.snapshot.json`, the last good response. Without `RESEND_API_KEY`, demo requests are logged to the console in development.

## Commands

| Command                             | What it does                                                                              |
| ----------------------------------- | ----------------------------------------------------------------------------------------- |
| `pnpm dev`                          | Development server                                                                        |
| `pnpm build` / `pnpm start`         | Production build and server                                                               |
| `pnpm lint`                         | ESLint plus the copy check (banned words, emoji, arrows in copy)                          |
| `pnpm lint:copy`                    | Copy check only (`scripts/check-copy.ts`)                                                 |
| `pnpm typecheck`                    | Route types plus `tsc --noEmit`                                                           |
| `pnpm format` / `pnpm format:check` | Prettier                                                                                  |
| `pnpm test`                         | Unit tests (Vitest)                                                                       |
| `pnpm test:e2e`                     | Playwright + axe against `pnpm start` on port 3100 (run `pnpm build` first)               |
| `pnpm lhci`                         | Lighthouse CI budgets (mobile): scores ≥ 95, LCP ≤ 2.0 s, CLS ≤ 0.05, ≤ 120 KB JS on home |
| `pnpm plans:snapshot`               | Refresh `content/plans.snapshot.json` from the live plans API                             |

To run e2e tests against a preview deployment, set `PLAYWRIGHT_BASE_URL`.

## Environment variables

All are listed with comments in [.env.example](.env.example) and validated in `lib/env.ts`.

| Name                                        | Notes                                                           |
| ------------------------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                      | Canonical URL, sitemap, Open Graph                              |
| `NEXT_PUBLIC_APP_URL`                       | Login and signup links                                          |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`            | Turnstile widget (public)                                       |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER`            | `vercel`, `plausible` or `none` (both providers are cookieless) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`              | Only for Plausible                                              |
| `PLATFORM_API_URL`                          | Server only. Platform public API                                |
| `PLANS_API_TIMEOUT_MS`                      | Timeout before falling back to the snapshot                     |
| `REVALIDATE_SECRET`                         | Shared with the platform for `POST /api/revalidate`             |
| `LEAD_MODE`                                 | `email` until the platform lead API exists, then `api`          |
| `LEAD_API_KEY`                              | Server only                                                     |
| `LEAD_INBOX`, `LEAD_FROM`, `RESEND_API_KEY` | Lead emails and demo confirmations                              |
| `TURNSTILE_SECRET_KEY`                      | Server only                                                     |

Nothing secret may use the `NEXT_PUBLIC_` prefix.

## Content

Copy lives in `content/`, not in components:

- `content/site.ts`: company details, contacts, navigation, announcement bar
- `content/seo.ts`: page titles, descriptions and keyword targets (see [docs/SEO.md](docs/SEO.md))
- `content/features.ts`: every module with its status (`live`, `beta`, `coming-soon`)
- `content/solutions.ts`, `content/faq.ts`, `content/proof.ts` (approved quotes only; empty by default)
- `content/blog/*.mdx`, `content/changelog/*.mdx`, `content/legal/*.mdx`: long-form pages with front matter.
  Entries with `draft: true` show a draft banner, are `noindex` and stay out of the sitemap.

Search for `TODO(zemmer):` to find every input still needed from Zemmer (docs/IMPLEMENTATION_PLAN.md §1).
No `TODO(zemmer):` may remain on an indexable page at launch.

## Deploying

Vercel is recommended; the site also runs on any Node host with `pnpm build && pnpm start`.

1. **Domain.** The site is set up for `zemmer.in` (site) and `admin.zemmer.in` (app).
   `NEXT_PUBLIC_APP_URL` per environment.
2. **Redirects.** Serve the site on the apex domain. Add `www` in the hosting settings as a 308 redirect to
   the apex. HTTPS and HSTS are on; security headers (including the CSP) are set in `next.config.ts`.
3. **Preview deployments.** Each pull request gets a Vercel preview. CI runs lint, typecheck, unit tests,
   build, Playwright + axe and Lighthouse budgets.
4. **At launch**, once the platform endpoints exist:
   - set `PLATFORM_API_URL`, then run `pnpm plans:snapshot` and commit the snapshot
   - set `LEAD_MODE=api` and `LEAD_API_KEY`
   - give the platform `REVALIDATE_SECRET`, so plan changes call `POST /api/revalidate` with `{ "tag": "plans" }`
5. **Search.** Verify the domain in Google Search Console and Bing Webmaster Tools and submit `/sitemap.xml`.
