# CLAUDE.md — Zemmer marketing website

The public website for **Zemmer**, gym management and growth software for gyms in India.
This repo is **only the marketing site**. The product itself (gym dashboard, member app, platform admin)
lives in a separate monorepo and is reached through links and one public API.

Read this file at the start of every session. Then read `docs/IMPLEMENTATION_PLAN.md` for the page specs and
the phase you are working on. Update the **Progress** section at the end of that plan before you finish.

---

## 1. What the site must do

| Job                                                                      | Measured by                                                                       |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Make a gym owner understand in 10 seconds what Zemmer does for their gym | Hero + first scroll answer: who it is for, what it replaces, what it costs to try |
| Get them to start a free trial or book a demo                            | Clicks on "Start free trial" and demo form submissions                            |
| Show honest, always-current pricing                                      | Pricing comes from the Zemmer plans API, never typed into the page                |
| Rank for gym-software searches in India                                  | Lighthouse SEO 100, structured data valid, pages indexed                          |

**Audience:** owners and managers of independent gyms, studios and small chains (1–10 branches) across India.
Mostly on phones, run their business on WhatsApp and paper registers today, price-sensitive, short on time.
Write for them, not for investors or developers.

## 2. Domains and links

The site is `zemmer.in`; the Zemmer app is `admin.zemmer.in` (set by `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_APP_URL`).

| URL | What | Built where |
| --- | --- | --- |
| `https://zemmer.in` | This website | This repo |
| `https://www.zemmer.in` | 308 redirect to the apex | Hosting config |
| `https://admin.zemmer.in/sign-in` | Gym staff login ("Log in" in the header) | Product monorepo |
| `https://admin.zemmer.in/sign-up` | Trial sign-up (every trial starts on the platform's trial plan; no card) | Product monorepo |
| `https://admin.zemmer.in/m` | Member app (PWA) | Product monorepo |
| `PLATFORM_API_URL` (env) | Public API: plans, lead capture. Production `https://platform.zemmer.in/api`, local `http://localhost:3001/api` | Product monorepo |

Never link to the platform admin app from this site.

## 3. Stack (check installed versions and current docs before using any API)

- **Next.js** (latest stable, App Router, TypeScript strict, Server Components by default)
- **Tailwind CSS v4** (tokens in CSS with `@theme`, no `tailwind.config.js`)
- **next/font/google** for fonts (self-hosted at build, no runtime request to Google)
- **Zod** for every external input: API responses, form submissions, search params
- No animation library: the listed interactions use CSS transitions and a few lines of JS (keeps the home page light).
- **MDX** for blog, changelog and legal pages, stored in the repo under `content/`. No CMS in v1.
- **React Hook Form** + Zod for the demo form, submitted through a Server Action
- **Cloudflare Turnstile** for spam protection on forms
- **Lucide** icons for interface chrome only (menus, chevrons, close). Module icons are custom SVGs (see §5.6).
- **Vitest** for logic, **Playwright** + **@axe-core/playwright** for pages, **Lighthouse CI** for budgets
- Hosting: **Vercel** (recommended). The site must also run on any Node host with `next build && next start`.
- Package manager: **pnpm**

## 4. Non-negotiable rules

**Content honesty**

- No invented testimonials, customer logos, ratings, user counts, revenue figures or "trusted by" claims. The proof section stays hidden until real, approved quotes exist (`content/proof.ts` is empty by default).
- No invented statistics ("gyms lose 30% of revenue…"). The leakage calculator uses the visitor's own numbers and is labelled as an estimate.
- Every feature shown has a status in `content/features.ts`: `live`, `beta` or `coming-soon`. The site shows the badge. Never present a `coming-soon` feature as available.
- Prices, trial length, plan limits and plan features come only from the plans API (§7). Never hard-code a price in a component or in copy. No mock price data anywhere.
- Prices are shown in INR with the tax note from the API next to every price: "incl. GST" while `taxInclusive` is true (it is today).

**Design** (full system in §5)

- Follow the tokens. No new colours, fonts, radii or shadows without updating §5 first.
- Product visuals are **real screenshots of the Zemmer app only**, registered in `content/screenshots.ts` and shown with `<AppScreenshot>`. No sample or made-up data anywhere (names, amounts, gyms). A slot without a screenshot shows text and module icons instead. No AI-generated images of people, no stock photos, no dashboards on gradient blobs.

**Engineering**

- Server Components by default. A file gets `"use client"` only when it needs state, effects or browser APIs.
- API keys and secrets stay on the server. Nothing secret uses the `NEXT_PUBLIC_` prefix.
- Every external call (plans API, lead API, email) has a timeout, Zod validation and a fallback. A failing API never breaks a page.
- Accessibility: WCAG 2.2 AA. Visible focus on everything focusable, keyboard-operable menus, `prefers-reduced-motion` respected everywhere.
- Performance budgets (mobile, slow 4G): LCP ≤ 2.0 s, CLS ≤ 0.05, INP ≤ 200 ms, ≤ 120 KB of JavaScript (compressed) on the home page.
- No layout shift from fonts or images: `next/font` with fallback metrics, every image has width and height.

## 5. Design system

**Concept: the gym floor.** Zemmer's look comes from the physical world of an Indian gym: cool concrete floors,
black rubber mats, and the colour code painted on Olympic bumper plates (red 25 kg, blue 20 kg, yellow 15 kg,
green 10 kg). The brand blue is the 20 kg plate and the same blue as the Zemmer app, so site and product feel like
one thing. The plate colours are a quiet **code** for the product's modules, never decoration.

### 5.1 Colour

Two themes: **light** (default) and **dark**, switched by the header toggle (`data-theme="dark"` on `<html>`, remembered in `localStorage` as `zm-theme`). Components use tokens only, so both themes come from the same classes.

| Token          | Hex       | Role                                                                               |
| -------------- | --------- | ---------------------------------------------------------------------------------- |
| `concrete`     | `#E8EAED` | Page background (cool grey)                                                        |
| `paper`        | `#FFFFFF` | Raised surfaces: UI fragments, forms, pricing panels                               |
| `rubber`       | `#16181D` | Dark bands (one or two per page), footer                                           |
| `ink`          | `#14181F` | Body text and headings on light backgrounds                                        |
| `graphite`     | `#4A5160` | Secondary text                                                                     |
| `steel`        | `#C9CED6` | Borders and rules on concrete                                                      |
| `fog`          | `#A7AEBB` | Secondary text on rubber                                                           |
| `plate-blue`   | `#204289` | Brand. Primary buttons, links, focus ring                                          |
| `plate-red`    | `#D7262E` | Module code + "dues"/overdue states                                                |
| `plate-yellow` | `#F2C230` | Module code + highlights on rubber                                                 |
| `plate-green`  | `#17793F` | Module code + "paid"/"checked in" states                                           |
| `pulse`        | `#00A89D` | The app's accent (reserved; matches the real app)                                 |
| `pulse-ink`    | `#00756D` | Pulse as text                                                                      |
| `white`        | `#FFFFFF` | Fixed: text on plate fills and on rubber (never changes with the theme)            |
| `ink-fixed`    | `#14181F` | Fixed: text on plate-yellow and on white buttons                                   |
| `link`         | `#204289` | Links and focus ring (lighter blue in dark)                                        |
| `tint`         | `#E3E9F6` | Soft blue for badges and icon chips                                                |

Dark theme values: concrete `#0F1217` · paper `#171B22` · rubber `#0B0E12` · ink `#E9ECF1` · graphite `#A3ABB9` · steel `#2A303A` · pulse-ink `#3CC9BE` · link `#8EA8F0` · tint `#1B2440`. Plate colours don't change. Never use `text-paper` for text on a fill; use `text-white` or `text-ink-fixed`.

Contrast (measured): ink on concrete 14.8:1 · white on plate-blue 9.5:1 · graphite on concrete 6.6:1 ·
white on plate-red 5.0:1 · ink on plate-yellow 10.6:1 · fog on rubber 8.0:1 · pulse-ink on paper 5.6:1.
Plate colours are fills, tags and markers, never body text. Plate yellow never sits on white or concrete (1.7:1).

**Never:** gradients as decoration (the one exception: the faint grid and single soft plate-blue glow behind the home hero, `hero-backdrop`), glassmorphism, purple, neon or acid green, cream or beige backgrounds,
near-black `#0B0B0B` page backgrounds, coloured drop-shadows.

### 5.2 Typography

| Role                             | Family                                                       | Settings                                                                          |
| -------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Display (headlines, big numbers) | **Big Shoulders** (Google Fonts, variable `wght` + `opsz`)   | Weights 700–800, sentence case, tight tracking (`-0.01em`), line-height 0.95–1.05 |
| Text (body, UI, forms, tables)   | **Instrument Sans** (Google Fonts, variable `wght` + `wdth`) | 400 body, 500 UI, 600 emphasis; line-height 1.5 body, 1.3 UI                      |

Big Shoulders is a condensed face drawn from Chicago's signage: it reads like gym-wall numbers and scoreboards.
Use it large and confident (the h1 is the loudest thing on every page). Never use it below 24 px.

Type scale (fluid with `clamp`, min at 360 px, max at 1440 px):
`display` 56→112 · `h1` 44→80 · `h2` 32→56 · `h3` 22→28 (Instrument Sans 600) · `lead` 18→21 · `body` 16→17 · `small` 14 · `micro` 12.
Body line length 60–75 characters (`max-w-[68ch]`). Tabular figures (`font-variant-numeric: tabular-nums`) for every price, time and count.

**Never:** all-caps labels, tracked-out eyebrow text above headings, one word in a headline set in a different
colour/italic/weight, monospace for labels, `→` appended to button or link text, middle-dot meta strings (`A · B · C`) in the UI.

### 5.3 Layout

- 12-column grid, max content width 1240 px, gutters 16 px (mobile) / 24 px / 32 px.
- **Left-aligned** by default on inner pages. The home page centres its hero and section intros, SaaS-style; the final CTA is a centred plate-blue card.
- Asymmetric splits (5/7, 4/8) instead of equal halves. Sections differ in shape; no page is a stack of identical card rows.
- Vertical rhythm on an 8 px grid. Section spacing 64–80 px desktop, 56–64 px mobile.
- At most two `rubber` bands per page. The footer counts as one.
- Radii carry hierarchy: 4 px controls and tags · 10 px UI fragments and panels · 36 px (26 px inner) only for the phone frames drawn in code · full-round only for plate/pill shapes. Not one radius everywhere.
- One shadow token for floating UI fragments: `0 1px 0 #C9CED6, 0 12px 32px -12px rgba(20,24,31,.28)`. Cards that sit flat on the page use a 1 px `steel` border and no shadow.

### 5.4 Signature element

Spend boldness in **one** place per page.

- Home: the real dashboard screenshot under the hero (until it exists: the row of module chips).
- Pricing: the **plate selector**. Plans are shown as bumper plates of increasing weight next to the plan cards.
- Feature pages: the module's real screenshot, or its highlights panel in its plate colour.

Everything around the signature element stays quiet: plain type, generous space, no extra ornaments.

### 5.5 Motion

- One orchestrated moment per page (the signature element). No fade-and-slide-up on every section, no hover-lift on every card.
- Motion that answers a person's action is welcome: menu open, tab change, accordion, billing-period switch (prices count to the new value in 250 ms).
- Durations 150–300 ms, easing `cubic-bezier(.2,.8,.2,1)`. Under `prefers-reduced-motion`, everything is instant.

### 5.6 Iconography and imagery

- Module icons: a custom set of 12 simple 24 px line glyphs (1.75 px stroke, square caps), one per module, each paired with its plate colour. Store them in `components/icons/modules/`.
- Interface icons: Lucide at 1.75 px stroke.
- Photos: only real photography (a client gym shoot with signed releases). Until then, the site uses UI fragments and type, not photos.
- Illustrations: none in v1.

### 5.7 Module colour code

| Plate  | Modules                                                                      |
| ------ | ---------------------------------------------------------------------------- |
| Blue   | Members & memberships · Multi-branch · Reports                               |
| Red    | Billing, GST & payments · Retention & dues recovery                          |
| Yellow | Leads & CRM · WhatsApp & automation · AI Copilot                             |
| Green  | QR check-in & attendance · Classes & booking · Trainers & staff · Member app |

## 6. Writing

**Voice:** a sharp, friendly gym manager explaining the software to another owner. Specific, plain, Indian English.

- Sentence case for everything, including buttons and headings.
- Say what it does, with a concrete example: "Sends a WhatsApp reminder 7 days before a membership ends", not "Automate engagement".
- Use the owner's words: members, renewals, dues, front desk, branch, trainer, PT sessions, GST bill, UPI, register.
- Rupees as `₹1,499` (Indian grouping: `₹1,23,456`). Time as `6:05 am`. Dates as `5 Nov 2026`.
- Buttons say exactly what happens: "Start free trial", "Book a demo", "See pricing", "Send request". The success message reuses the verb: "Request sent".
- Errors explain what to fix, without apologising: "Enter a 10-digit mobile number."

**Banned words and phrases:** revolutionise, seamless(ly), unlock, supercharge, elevate, empower, cutting-edge, next-gen,
game-changer, leverage, robust, all-in-one solution, take it to the next level, effortless(ly), streamline, world-class,
"in today's fast-paced world", "say goodbye to", "look no further", and any emoji in copy.

## 7. Plans API (pricing data)

The pricing page, the home pricing teaser, signup links and structured data all read plans from the Zemmer platform.
Full contract in `docs/IMPLEMENTATION_PLAN.md` §6. The rules:

- Fetch on the server only, through `lib/plans/` (one module). Components never call `fetch` for plans themselves.
- Validate with the Zod schema in `lib/plans/schema.ts`. A response that fails validation is treated as "API down".
- Cache with Next.js data caching: revalidate every 3600 s and tag `plans`. `POST /api/revalidate` (protected by `REVALIDATE_SECRET`) refreshes the tag when the platform admin changes a plan.
- **Fallback:** `content/plans.snapshot.json` is committed and used when the API is unreachable or invalid. The pricing page must never render empty. Refresh the snapshot with `pnpm plans:snapshot`.
- The response shape is the platform's (`zemmer-monorepo` `packages/core/src/saas-billing/public-plans.ts`): plans with per-cycle `prices` (MONTHLY, HALF_YEARLY, YEARLY), features with `module`/`type`/`value`/`display`/`status`, `taxInclusive` and `trial`. Derived views live in `lib/plans/derive.ts`.
- Money arrives as integer paise (`amountMinor`). Format with `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`. Savings percentages come from the API's `savingsPercent`, never typed.
- Features the API marks `coming_soon` (platform features such as expenses, POS, inventory) are shown with the API's own text, never as included.

## 8. Forms and leads

- "Book a demo" and "Contact" submit through Server Actions with Zod validation and Turnstile verification.
- Destination: `LEAD_MODE=email` sends every lead by Resend to `LEAD_INBOX`; `LEAD_MODE=api` also posts it to the platform lead API (`POST {PLATFORM_API_URL}/public/v1/leads`, `LEAD_API_KEY`, body mapped in `lib/leads/submit.ts`). Demo requests also get a confirmation email to the person who booked.
- Capture UTM parameters and the landing page on first visit (first-party cookie, 30 days). Send them with every lead and append them to every signup link, so the platform's campaign attribution works.
- Collect only what is needed: name, mobile (+91), email, gym name, city, number of branches, approximate members, message (optional). Show a short consent line with a link to the privacy policy (DPDP Act).

## 9. Commands

Fill in during phase W0 and keep accurate:

- `pnpm dev` · `pnpm build` · `pnpm start`
- `pnpm lint` · `pnpm typecheck` · `pnpm format:check`
- `pnpm test` (Vitest) · `pnpm test:e2e` (Playwright + axe) · `pnpm lhci` (Lighthouse budgets)
- `pnpm plans:snapshot` (refresh `content/plans.snapshot.json` from the live API)

## 10. Definition of done (per page)

Matches the page spec in the plan · copy follows §6 with no banned words · real data or clearly marked placeholders ·
responsive from 360 px to 1440 px · keyboard and screen-reader checked · axe reports no violations ·
Lighthouse ≥ 95 on all four scores (mobile) · metadata, Open Graph image and structured data present ·
`pnpm lint typecheck test test:e2e build` all pass · Progress section in the plan updated.

## 11. Working style

- Build one phase at a time from `docs/IMPLEMENTATION_PLAN.md`. Do not start the next phase until the current phase's acceptance checklist passes.
- After building a page, run it, take screenshots at 390 px and 1440 px, and review them against §5 before moving on. Remove one ornament if in doubt.
- If a design rule here conflicts with what a page needs, stop and propose a change to this file rather than quietly breaking it.
- Placeholders are allowed only where the plan lists "Inputs needed from Zemmer". Mark them with `TODO(zemmer):` so they are easy to find.
