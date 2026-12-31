# Zemmer website — implementation plan

How to use this file: Claude Code builds one phase per session (§11), following the rules in `CLAUDE.md`.
Each page spec below says what the page must contain and why. The words and layout are a brief, not code:
write real components, keep the intent, and improve the details.

---

## 1. Inputs needed from Zemmer

Collect these before launch. Until then use `TODO(zemmer):` placeholders.

| Input                                                                              | Used on                                    | Needed by      |
| ---------------------------------------------------------------------------------- | ------------------------------------------ | -------------- |
| Domain (replaces `{{DOMAIN}}`)                                                     | Everywhere                                 | W0             |
| Logo / wordmark (SVG), favicon                                                     | Header, footer, OG images                  | W1             |
| Legal entity name, registered address, GSTIN                                       | Footer, contact, legal pages, invoices FAQ | W5             |
| Support email, sales phone / WhatsApp number                                       | Contact, footer                            | W5             |
| Grievance officer name + email (DPDP Act)                                          | Privacy policy, contact                    | W5             |
| Privacy policy, terms, refund & cancellation text (reviewed by a lawyer)           | Legal pages                                | W5             |
| Founding-gyms offer terms, if you run one                                          | /founding-gyms, home proof section         | W4             |
| Real customer quotes with written approval (name, gym, city, photo optional)       | Proof section, /customers                  | When available |
| Gym photography with signed releases                                               | Optional, any page                         | When available |
| Feature status at launch (which modules are live)                                  | `content/features.ts`                      | W2             |
| Plans API endpoint + revalidation hook in the platform (§6)                        | Pricing                                    | W3             |
| Lead API endpoint + API key (§7), or email sender for the interim                  | Demo form                                  | W5             |
| Analytics choice (recommended: Vercel Web Analytics or Plausible, both cookieless) | All pages                                  | W6             |

## 2. Sitemap

| Route                                                                            | Page                                                                       | Release                                   |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------- |
| `/`                                                                              | Home                                                                       | v1                                        |
| `/pricing`                                                                       | Pricing (API-driven)                                                       | v1                                        |
| `/product`                                                                       | Product overview: all modules                                              | v1                                        |
| `/product/[module]`                                                              | One page per module (12, see §4.4)                                         | v1 for `live` modules, v1.1 for others    |
| `/member-app`                                                                    | The member PWA                                                             | v1                                        |
| `/solutions/independent-gyms`                                                    | For single-location gyms                                                   | v1                                        |
| `/solutions/multi-branch`                                                        | For chains with 2–10 branches                                              | v1                                        |
| `/solutions/studios`                                                             | Yoga, Pilates, dance, martial arts, CrossFit boxes                         | v1.1                                      |
| `/solutions/personal-training`                                                   | PT studios and independent trainers                                        | v1.1                                      |
| `/why-zemmer`                                                                    | Compared with registers, Excel and WhatsApp, and with desktop gym software | v1                                        |
| `/founding-gyms`                                                                 | Early-customer programme (only if Zemmer runs one)                         | v1, optional                              |
| `/customers`                                                                     | Case studies (hidden until real stories exist)                             | Later                                     |
| `/demo`                                                                          | Book a demo                                                                | v1                                        |
| `/contact`                                                                       | Contact sales and support                                                  | v1                                        |
| `/about`                                                                         | Company, team, why Zemmer exists                                           | v1                                        |
| `/security`                                                                      | Data protection, tenant isolation, backups, DPDP                           | v1                                        |
| `/blog`, `/blog/[slug]`                                                          | Guides for gym owners (MDX)                                                | v1 (3 launch posts)                       |
| `/changelog`                                                                     | What shipped, newest first (MDX)                                           | v1                                        |
| `/legal/privacy`, `/legal/terms`, `/legal/refund-cancellation`, `/legal/cookies` | Legal (MDX)                                                                | v1, required by Razorpay's website review |
| `/api/revalidate`                                                                | Plans cache refresh (POST, secret)                                         | v1                                        |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image`                                | SEO                                                                        | v1                                        |
| `not-found`                                                                      | 404 with links to home, pricing, product                                   | v1                                        |

External links: "Log in" → `https://app.{{DOMAIN}}/login`. "Start free trial" → `https://app.{{DOMAIN}}/signup` (+ plan, period and UTM query).

## 3. Global components

### 3.1 Header (sticky, 64 px, concrete background with a 1 px steel border once scrolled)

- Left: wordmark.
- Centre/left nav:
  - **Product** ▾ — a mega menu. Two columns of modules grouped by plate colour (§5.7 of CLAUDE.md), each with icon, name, one line and status badge. Third column: "Member app" and "See all features".
  - **Solutions** ▾ — independent gyms, multi-branch, studios, personal training.
  - **Pricing**
  - **Resources** ▾ — blog, changelog, security, help (external link once the help centre exists).
- Right: "Log in" (text link), "Book a demo" (secondary button), "Start free trial" (primary button).
- Mobile (< 1024 px): wordmark + "Start free trial" + menu button. The menu opens a full-height sheet with accordion sections. Focus is trapped while open; Esc closes it.

### 3.2 Footer (rubber band)

- Columns: Product (modules), Solutions, Company (about, contact, careers if any), Resources (blog, changelog, security), Legal (privacy, terms, refund & cancellation, cookies).
- Contact block: legal entity, address, GSTIN, support email, phone/WhatsApp, grievance officer link.
- Bottom line: © year + entity, "Prices in INR, excluding GST".

### 3.3 Shared building blocks

| Component               | Purpose                                                                                                                                                                                                                                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                | primary (plate-blue), secondary (ink outline), text. Sizes md and lg.                                                                                                                                                                                                                               |
| `PlateTag`              | Small round plate in a module's colour, plus the module name                                                                                                                                                                                                                                        |
| `StatusBadge`           | `Live`, `Beta`, `Coming soon` (from `content/features.ts`)                                                                                                                                                                                                                                          |
| `Price`                 | Formats paise as INR with tabular numerals, plus "+ 18% GST"                                                                                                                                                                                                                                        |
| `UIFragment`            | Paper panel with the floating shadow; holds a hand-built product UI piece                                                                                                                                                                                                                           |
| `Fragments/*`           | Reusable product UI pieces: check-in row, member pass with QR, invoice line with GST split, renewal reminder (WhatsApp bubble), dues list, class schedule row, lead card, branch switcher, KPI tile. Indian sample data, matching the app's look (app tokens: primary `#204289`, accent `#00A89D`). |
| `CtaBand`               | Final call to action used on most pages: big display line, two buttons, trial line from the API                                                                                                                                                                                                     |
| `FaqList`               | Accessible accordion. Also outputs FAQPage JSON-LD.                                                                                                                                                                                                                                                 |
| `ConsentNote`           | One line under forms: what is collected, link to privacy policy                                                                                                                                                                                                                                     |
| `Section` / `Container` | Layout primitives enforcing the grid and spacing rules                                                                                                                                                                                                                                              |

Build the dev-only page `/_design` in W1 showing every token, type size, component and fragment. Exclude it from production builds and the sitemap.

## 4. Page specs

### 4.1 Home

Purpose: in one scroll, a gym owner knows what Zemmer replaces, sees it working, and has a reason to start a trial today.

**Section 1 — Hero (signature element: the front-desk feed)**

```
┌───────────────────────────────────────────────────────────────────────────────┐
│ Run your gym from the front desk        │  ┌──────── Front desk, Andheri ────┐ │
│ to the bank.                            │  │ 6:02 am  Rohit S.    Gold   ✓ in │ │
│                                         │  │ 6:03 am  Priya K.    Silver ₹1,200 due │
│ Memberships, GST bills, QR check-ins    │  │ 6:05 am  Aman V.     PT pack ✓ in │ │
│ and renewal reminders for Indian gyms.  │  │ 6:06 am  Neha R.     Trial  ✓ in │ │
│                                         │  └──────────────────────────────────┘ │
│ [Start free trial]  [Book a demo]       │   Today: 142 check-ins, ₹38,400 in    │
│ 14-day free trial. No card needed.      │                                       │
└───────────────────────────────────────────────────────────────────────────────┘
```

- Left (5 columns): h1 in Big Shoulders at display size, a two-line lead, two buttons, and a trial line built from the API (`trial.days`, `trial.requiresCard`; the wireframe's "14-day" is only an example). Headline candidates for Zemmer to pick from (keep sentence case, no accented word):
  - "Run your gym from the front desk to the bank."
  - "Stop chasing renewals on WhatsApp."
  - "Your register, your Excel sheet and your reminder calls, replaced."
- Right (7 columns): a paper `UIFragment` styled like the app's attendance screen. New check-in rows slide in at the top every ~2.5 s (the page's only autonomous motion), with plate-green ticks for members in good standing and a plate-red "₹ due" tag for members with dues. Under it, two running totals for the day. All names and numbers are sample data, clearly fictional, Indian.
- Reduced motion: a static list of six rows.
- Below the fold line on desktop, a single row of short facts (no icons): "GST-ready invoices" / "UPI and card payments via Razorpay" / "Official WhatsApp Business API" / "Works on any phone".

**Section 2 — A day at the gym (a real sequence, so numbered by time)**

A horizontal timeline from 6 am to 10 pm on desktop (vertical on mobile). Each stop is a time, a moment in the owner's day, and what Zemmer does at that moment, with a small fragment:

- 6:00 am — morning rush: members scan their QR at the desk; staff see dues before the member walks in.
- 11:00 am — renewal reminders go out to members expiring in 7 days, with a payment link.
- 1:30 pm — a walk-in enquiry becomes a lead with a trial booked for tomorrow.
- 5:00 pm — evening classes fill; the waitlist moves up automatically when someone cancels.
- 7:30 pm — a member renews from her phone; the GST invoice is in her app.
- 10:00 pm — the day closes: collected, outstanding and check-ins, per branch.
  Stops whose module is `coming-soon` show the badge.

**Section 3 — What it replaces (before / after)**

A 4/8 split. Left: "Today" as a plain list of the owner's current tools and their cost in time and money (register at the desk, Excel for fees, WhatsApp broadcast lists, calculator for GST, calling members one by one). Right: the same five jobs in Zemmer, each a one-line outcome with a link to its module page. No fake percentages.

**Section 4 — Module explorer**

Not a grid of icon cards. A vertical list of modules on the left (plate tag, name, status badge), and on the right a large `UIFragment` for the selected module with three specific facts and "See how it works" linking to the module page. Keyboard: arrow keys move through the list (`role="tablist"`). Mobile: the list becomes an accordion, each item opening its fragment.

**Section 5 — Revenue leakage calculator (rubber band)**

The owner enters three numbers: active members, average monthly fee (₹) and the share of members who renew late or not at all (%). Defaults: 300 members, ₹1,500, 10%. Output: the monthly revenue at risk (`members × fee × rate`), shown as a big Big Shoulders number in plate-yellow on rubber, labelled "Estimate, based on your numbers". Beside it: what Zemmer does about it (expiry reminders, payment links, dues list at the front desk), with no promised recovery rate. Fire `calculator_used` once per visit.

**Section 6 — Member app**

A phone frame (drawn in code, not a device photo) showing the member's digital pass with a rotating QR, membership days left and an outstanding balance with "Pay now". Copy: members install it from a link, no app store; check in by showing the QR; pay and renew from the phone; see invoices. Link to `/member-app`.

**Section 7 — Built for India**

Six short statements in two rows, each a specific fact rather than an adjective. Render them as a list, not as six identical cards:

- GST invoices with CGST/SGST or IGST and your GSTIN
- Payments go into your own Razorpay account
- WhatsApp through your own WhatsApp Business number
- Prices in rupees, times in IST
- Consent records for the DPDP Act
- Works on low-end Android phones

**Section 8 — Multi-branch**

For chain owners: one login across branches, per-branch staff permissions, branch comparison. A branch-switcher fragment with three branches and their day's numbers.

**Section 9 — Proof (hidden until `content/proof.ts` has approved entries)**

When real quotes exist: one large quote at a time with name, role, gym and city. Until then, if Zemmer runs a founding-gyms programme, show a short invitation linking to `/founding-gyms`; otherwise render nothing.

**Section 10 — Pricing teaser**

From the API: "Plans from ₹X a month" (lowest monthly price, computed), the trial line, and a link to `/pricing`. One sentence on what every plan includes.

**Section 11 — FAQ** (6 questions): Do I need to install anything? Can I import my members from Excel? How do GST invoices work? Do members need to download an app? What happens after the trial? Is my data safe?

**Section 12 — CTA band:** big display line ("Open tomorrow with Zemmer at the desk."), both buttons, trial line.

### 4.2 Pricing

Purpose: show plans and prices clearly, let the owner pick a billing period, and send them to signup with the plan chosen.

- **Header:** h1 ("Simple plans for every size of gym"), the trial line, and "All prices in INR, excluding 18% GST".
- **Billing period switch:** the periods the API returns (expected: monthly, 6 months, yearly). Each non-monthly option shows its saving vs monthly, computed from API prices. Switching animates the numbers (250 ms) and updates the URL (`?period=`), so links are shareable.
- **Plate selector (signature element):** beside the plan cards on desktop, a side view of a barbell where each plan is a bumper plate of increasing size in its plate colour. Hovering or focusing a plan card highlights its plate; selecting a plate scrolls to the card. Purely visual reinforcement; the cards remain the accessible control. Hidden on mobile.
- **Plan cards** (one per API plan, in `sortOrder`): name, tagline, price per month for the chosen period, billed total ("₹17,988 billed yearly"), key limits (members, branches, staff), up to six highlighted features, CTA from the API (`signup` → "Start free trial" deep link with plan and period; `contact` → "Talk to sales" → `/demo?plan=`). The plan flagged `highlighted` gets a plate-blue outline and a "Most chosen" note. Use that wording only if Zemmer confirms it; otherwise use "Recommended".
- **Comparison table:** grouped by `featureGroups` from the API, sticky plan header row, ✓ / — / values (e.g. "500 members"). Collapsible groups on mobile, with the plan columns becoming a horizontal scroll with the first column pinned.
- **What is not in the price:** WhatsApp messages are billed by Meta directly to the gym's own WhatsApp Business account; payment gateway fees are charged by Razorpay to the gym's account. Say this plainly.
- **FAQ:** GST invoice for the subscription, changing plans (upgrade now, downgrade at period end), cancellation and refunds (link to the policy), data export, what happens when the trial ends, payment methods.
- **Chains:** a band for 10+ branches → "Talk to sales".
- **Structured data:** `Product`/`SoftwareApplication` JSON-LD with `offers` built from the API data.
- If the API and snapshot are both unavailable at build time, the build fails (never deploy an empty pricing page).

### 4.3 Product overview (`/product`)

A short intro, then every module grouped by plate colour, each row showing plate tag, name, two-line description, status badge and a small fragment. Ends with the member app and a CTA band.

### 4.4 Module pages (`/product/[module]`)

Generated from `content/features.ts`. One template, twelve modules:

| Slug         | Module                        | Plate  | Expected status at launch (confirm) |
| ------------ | ----------------------------- | ------ | ----------------------------------- |
| `members`    | Members & memberships         | Blue   | live                                |
| `billing`    | Billing, GST & payments       | Red    | live                                |
| `attendance` | QR check-in & attendance      | Green  | live                                |
| `classes`    | Classes & booking             | Green  | live                                |
| `staff`      | Trainers, staff & PT packages | Green  | live                                |
| `branches`   | Multi-branch                  | Blue   | live                                |
| `leads`      | Leads & CRM                   | Yellow | coming-soon                         |
| `whatsapp`   | WhatsApp & automation         | Yellow | coming-soon                         |
| `retention`  | Retention & dues recovery     | Red    | coming-soon                         |
| `workouts`   | Workouts, diet & progress     | Green  | coming-soon                         |
| `reports`    | Reports & dashboard           | Blue   | beta                                |
| `copilot`    | AI business copilot           | Yellow | coming-soon                         |

Template sections:

1. Hero: plate tag, h1 stating the outcome ("Every renewal reminded, every rupee tracked"), lead, CTA, large module fragment (signature element).
2. The problem in the owner's words (2–3 sentences, no statistics).
3. How it works: 3–4 real steps in order (numbered, because it is a sequence), each with a fragment.
4. Details: 6–9 specific capabilities in a two-column list (not cards). Each is a fact: "Freeze a membership for up to 30 days; the end date moves automatically."
5. Related modules (2–3).
6. FAQ (3–5), with FAQPage JSON-LD.
7. CTA band.

`coming-soon` modules: same template, a clear "Coming soon" banner under the hero, CTA becomes "Get notified" (adds the email to the lead form with interest = module), and the page is `noindex` until live.

### 4.5 Member app (`/member-app`)

For owners deciding whether members will use it. Phone frames for: the membership pass with QR, check-in history and streak, paying dues and renewing, class booking, invoices. Points: no app store (installs from a link), works offline for check-in, one app across gyms if a member belongs to two. A "Try the demo pass" interaction: the QR rotates every 30 s with a visible countdown.

### 4.6 Solutions pages

Same structure for each audience: who it is for (the owner's situation in plain words), the three problems that matter most to them, the modules that solve each (fragments), the plan that usually fits (from the API, by `code` mapping in `content/solutions.ts`), FAQ, CTA. Multi-branch adds a branch comparison fragment and per-branch permissions.

### 4.7 Why Zemmer (`/why-zemmer`)

Two comparisons, each as an accessible table:

- Register + Excel + WhatsApp vs Zemmer: task by task (recording a payment, finding who is due, sending reminders, making a GST bill, knowing today's collection).
- Desktop or legacy gym software vs Zemmer: installation, phone access, member app, WhatsApp, GST, multi-branch, updates.
  Do not name competitor products. Compare categories only.

### 4.8 Founding gyms (`/founding-gyms`, optional)

Only if Zemmer runs the programme: what founding gyms get, what Zemmer asks in return (feedback, a case study), the number of places, and an application form (the demo form with `programme = founding`). All terms from Zemmer, none invented.

### 4.9 Book a demo (`/demo`) and Contact (`/contact`)

- Demo: a 5/7 split. Left: what happens on the call (30 minutes, your data questions answered, setup plan), the trial alternative. Right: the form (name, mobile with +91, email, gym name, city, branches, approximate members, preferred time slot, message), Turnstile, consent note. Success state: "Request sent. We'll call you within one working day." (confirm the promise with Zemmer).
- Contact: sales and support contacts, address, GSTIN, grievance officer, a shorter form.

### 4.10 About, Security

- About: why Zemmer exists (the owner problems, in plain words), who builds it, the company details. No stock team photos.
- Security: written for owners, not engineers. Each gym's data is kept separate and enforced in the database; daily encrypted backups; payments handled by Razorpay (no card data stored by Zemmer); WhatsApp through official APIs only; data export and deletion on request; DPDP Act consent records; where data is hosted (AWS Mumbai region, if confirmed). Every statement must be true of the product at launch; check with the product team.

### 4.11 Blog and changelog

- Blog index: newest first, tag filter (Running a gym, Growth, Money & GST, Product). Article page: 68ch column, table of contents for long posts, author, date, reading time, related posts, CTA band. Three launch posts written by Zemmer (titles can be suggested; content must be real expertise).
- Changelog: one MDX file per release, newest first, each with date, title and module tags.

### 4.12 Legal pages

MDX from Zemmer's lawyer. Layout: 68ch column, last-updated date, table of contents. Required at launch: privacy policy (DPDP Act: purposes, data categories, retention, rights, grievance officer), terms of service, refund and cancellation policy, cookie notice. Keep them at these stable URLs and in the footer: Razorpay reviews them before activating payments.

### 4.13 404

A huge Big Shoulders "404" with the line "This page skipped leg day." It is the one joke allowed on the site, and Zemmer may veto it. Links to home, pricing, product, contact.

## 5. Content model (in the repo)

| File                                                                   | Holds                                                                                      |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `content/site.ts`                                                      | Company details, contacts, social links, nav structure, announcement bar (on/off + text)   |
| `content/features.ts`                                                  | Every module: slug, name, plate colour, status, one-liner, page copy, FAQ, related modules |
| `content/solutions.ts`                                                 | Solution pages, including recommended plan codes                                           |
| `content/faq.ts`                                                       | Home and pricing FAQs                                                                      |
| `content/proof.ts`                                                     | Approved quotes only (empty at launch)                                                     |
| `content/plans.mock.json`                                              | Mock API response for `PLANS_API_MODE=mock`                                                |
| `content/plans.snapshot.json`                                          | Last good API response (fallback)                                                          |
| `content/blog/*.mdx`, `content/changelog/*.mdx`, `content/legal/*.mdx` | Long-form content with front matter                                                        |

Copy lives in these files, not inside components, so Zemmer can edit text without touching layout.

## 6. Plans API contract

The website expects this public, read-only endpoint from the Zemmer platform. **It does not exist yet in the product monorepo.** Add it as a task there (it fits the SaaS billing milestone, M4) or ask Claude Code in the monorepo to add it, using this contract.

`GET {PLATFORM_API_URL}/public/v1/plans?currency=INR`

- No authentication (public data). Rate limited. `Cache-Control: public, max-age=300`.
- Returns only plans marked public and active, in their current version.

Response shape (described, money in paise):

- `version` (string) and `updatedAt` (ISO date-time)
- `currency`: `"INR"`; `taxNote`: e.g. "Prices exclude 18% GST"
- `trial`: `days` (number), `requiresCard` (boolean)
- `billingPeriods`: ordered list of `{ key: "monthly" | "semiannual" | "annual", label, months }`
- `plans`: ordered list, each with:
  - `code` (stable, used in signup links), `name`, `tagline`, `highlighted` (boolean), `sortOrder`
  - `prices`: for each billing period key, `{ amountMinor, perMonthMinor }`
  - `limits`: `{ members, branches, staff }`, where `null` means unlimited
  - `features`: list of `{ key, value }`, where value is `true`, `false`, a number or a short string
  - `cta`: `{ type: "signup" | "contact" }`
- `featureGroups`: ordered list of `{ key, label, features: [{ key, label, description? }] }`, used to build the comparison table

Revalidation: when a plan changes in the platform admin app, the platform calls `POST https://{{DOMAIN}}/api/revalidate` with header `x-revalidate-secret: <REVALIDATE_SECRET>` and body `{ "tag": "plans" }`.

Signup deep link the product must accept: `https://app.{{DOMAIN}}/signup?plan=<code>&period=<key>&utm_source=…&utm_medium=…&utm_campaign=…`. Ask the product team to pre-select the plan and store the UTM values on the new tenant (needed for attribution in the CRM milestone).

## 7. Leads API contract

`POST {PLATFORM_API_URL}/public/v1/leads` with header `Authorization: Bearer <LEAD_API_KEY>` (server-side only). This is the platform's lead-capture API from its CRM milestone (M5), used by Zemmer's own account. The website is Zemmer's first customer of its own product.

Body: name, phone (E.164), email, gymName, city, branches, approxMembers, preferredSlot, message, interest (e.g. `demo`, `founding`, `notify:<module>`), consent (text shown + timestamp), source page, UTM fields, first-touch landing page.

Until M5 ships, `LEAD_MODE=email` sends the same fields as a formatted email to `LEAD_INBOX`. Both paths are behind one function in `lib/leads/`, so switching is an env change.

## 8. SEO, analytics, performance

- Metadata per page with `generateMetadata`: title under 60 characters, description under 155, canonical URL, `en-IN` locale, Open Graph and Twitter cards.
- OG images generated with `next/og`: concrete background, Big Shoulders title, plate tag for module pages.
- JSON-LD: `Organization` (site-wide), `SoftwareApplication` with offers (pricing), `FAQPage` (pages with FAQs), `BlogPosting` (articles), `BreadcrumbList` (nested pages).
- `sitemap.xml` from routes and MDX content; `coming-soon` module pages excluded and `noindex`.
- Target search intents: "gym management software India", "gym software with GST", "gym membership app", "gym billing software", "gym attendance QR", "WhatsApp reminders for gym", plus city variants later as real content (no doorway pages).
- Analytics: cookieless (Vercel Web Analytics or Plausible), so no cookie banner is needed. Events: `cta_click` (location), `plan_select` (plan, period), `period_change`, `demo_submit`, `calculator_used`, `module_explorer_select`.
- Performance: fonts subset to Latin, `display: swap` with metric overrides; hero fragment rendered on the server, with motion added after hydration; no third-party scripts except Turnstile on form pages and the analytics script.

## 9. Project structure

```
app/
  (site)/                 layout with header + footer
    page.tsx              home
    pricing/ product/ product/[module]/ member-app/ solutions/[slug]/
    why-zemmer/ founding-gyms/ demo/ contact/ about/ security/
    blog/ blog/[slug]/ changelog/ legal/[slug]/
  api/revalidate/route.ts
  _design/                dev-only design reference (excluded in production)
  sitemap.ts  robots.ts  opengraph-image.tsx  not-found.tsx
components/
  layout/  ui/  fragments/  sections/  icons/modules/
content/                  see §5
lib/
  plans/                  fetch, schema, format, savings, snapshot script
  leads/                  submit via API or email
  utm/                    capture + append
  seo/                    metadata + JSON-LD helpers
  analytics/
styles/
  globals.css             Tailwind import + @theme tokens from CLAUDE.md §5
tests/
  unit/  e2e/
```

## 10. Environment variables

| Name                                          | Example                      | Notes                                     |
| --------------------------------------------- | ---------------------------- | ----------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                        | `https://{{DOMAIN}}`         | Canonical URLs, sitemap                   |
| `NEXT_PUBLIC_APP_URL`                         | `https://app.{{DOMAIN}}`     | Login and signup links                    |
| `PLATFORM_API_URL`                            | `https://app.{{DOMAIN}}/api` | Server only                               |
| `PLANS_API_MODE`                              | `live` or `mock`             | `mock` until the platform endpoint exists |
| `REVALIDATE_SECRET`                           | random 32+ chars             | Shared with the platform                  |
| `LEAD_MODE`                                   | `api` or `email`             |                                           |
| `LEAD_API_KEY`                                | from the platform            | Server only                               |
| `LEAD_INBOX`                                  | `sales@{{DOMAIN}}`           | For email mode                            |
| `RESEND_API_KEY` or SES SMTP settings         |                              | For email mode                            |
| `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` |                              | Site key is public; secret is server only |
| Analytics key                                 |                              | Depends on the provider chosen            |

Validate them with Zod at startup (lazily, so `next build` works without secrets). Commit `.env.example`, never `.env`.

## 11. Phases

Each phase is one or two Claude Code sessions. Do not start a phase until the previous acceptance list passes.

### W0 — Project setup

- Create the Next.js app (TypeScript, App Router, Tailwind v4, ESLint), pnpm, Prettier, `.nvmrc` (Node 24 LTS), `.env.example`.
- Scripts from CLAUDE.md §9. Vitest, Playwright with axe, Lighthouse CI config with the budgets from CLAUDE.md §4.
- GitHub Actions: install, lint, typecheck, unit tests, build, Playwright, Lighthouse CI on the preview.
- Vercel project with preview deployments per pull request.
- **Accept:** a placeholder home page deploys to a preview URL; CI is green.

### W1 — Design system and layout

- Fonts with `next/font/google` (Big Shoulders, Instrument Sans) and the type scale.
- Tokens from CLAUDE.md §5 in `globals.css` with `@theme`.
- Components from §3.3, module icons, the `UIFragment` and all fragments with sample data.
- Header with mega menu and mobile sheet; footer; `/_design` reference page.
- **Accept:** `/_design` shows every token and component; header menus work with keyboard only; axe clean; screenshots at 390 and 1440 px reviewed against CLAUDE.md §5.

### W2 — Home page

- All sections from §4.1 using `content/` files, the plans mock for the teaser, and the calculator.
- The front-desk feed with reduced-motion fallback.
- **Accept:** Lighthouse mobile ≥ 95 on all scores; LCP ≤ 2.0 s and CLS ≤ 0.05 on a throttled run; no banned words (add a lint script that greps for them); copy reviewed by Zemmer.

### W3 — Pricing and the plans integration

- `lib/plans` (fetch, Zod schema, formatting, savings, mock mode, snapshot fallback, `plans:snapshot` script), `/api/revalidate`.
- Pricing page from §4.2 with period switch, plate selector, cards, comparison table, FAQ and JSON-LD.
- Unit tests: price formatting in INR, savings maths, schema rejection of a bad payload, snapshot fallback when fetch fails or times out.
- E2E: period switch updates prices and URL; the signup link carries plan, period and UTM.
- **Accept:** works in mock mode; with the API stopped, the page renders from the snapshot; revalidation refreshes prices without a deploy.

### W4 — Product, member app, solutions, why Zemmer

- `/product`, the module template with all 12 entries (`coming-soon` ones `noindex` with "Get notified"), `/member-app`, two solution pages for v1, `/why-zemmer`, and `/founding-gyms` if confirmed.
- **Accept:** every module page builds from `content/features.ts`; status badges match the config; internal links all resolve (link checker in CI).

### W5 — Conversion and trust

- `/demo` and `/contact` forms (Server Action, Zod, Turnstile, `lib/leads` in email mode, UTM capture), `/about`, `/security`, legal pages from MDX, 404.
- **Accept:** form errors are announced to screen readers; a submission reaches the inbox with UTM data; legal pages are linked in the footer at the stable URLs.

### W6 — Content, SEO, analytics

- Blog and changelog with MDX, three launch posts, sitemap, robots, OG images, JSON-LD on all page types, analytics events.
- **Accept:** Rich Results Test passes for FAQ, SoftwareApplication and BlogPosting; sitemap lists only indexable pages; events visible in the analytics dashboard.

### W7 — QA and launch

- Cross-browser check (Chrome, Safari iOS, Firefox, Samsung Internet), low-end Android check on a real device, full axe and keyboard pass, copy proofread, broken-link check.
- Domain: apex on the host, `www` → apex redirect, HTTPS, HSTS. Security headers (CSP allowing only Turnstile and analytics).
- Switch `PLANS_API_MODE=live` and `LEAD_MODE=api` once the platform endpoints exist.
- Google Search Console and Bing Webmaster verification, sitemap submitted.
- **Accept:** everything in CLAUDE.md §10 for every page; no `TODO(zemmer):` left on any indexable page.

## 12. Progress

Update at the end of every session with evidence (commands run, results, screenshots taken).

| Phase                  | Status                     | Notes |
| ---------------------- | -------------------------- | ----- |
| W0 Setup               | Built, not deployed        | Next 16.4 (Cache Components on), pnpm, Prettier, `.nvmrc`, `.env.example`, Vitest, Playwright + axe, Lighthouse CI, GitHub Actions in `.github/workflows/ci.yml`. Not yet done: Vercel project and a CI run (no remote or Vercel project connected). |
| W1 Design system       | Done                       | Tokens in `styles/globals.css` (Tailwind defaults reset), fonts with measured fallback metrics, 12 module glyphs, all fragments, header (mega menu, mobile sheet), footer, `/_design` (404 in production). Real logo from `zemmer-logo-kit/` in header, footer, favicons, manifest and default OG image. |
| W2 Home                | Built; budgets not met     | All 12 sections. Feed is pausable and static under reduced motion. Lighthouse (mobile, local): a11y, best practices and SEO 1.0; LCP ≈ 1.0 s; CLS 0; performance 0.82–0.84 (target 0.95). JS on `/`: 148 KB gzip / 127 KB brotli (budget 120 KB); Next + React alone are ≈ 135 KB gzip. Copy review by Zemmer pending. |
| W3 Pricing + plans API | Done                       | Verified with a fake platform API: price change appears after `POST /api/revalidate` without a deploy; API down → snapshot; bad secret 401; bad body 400. 48 unit tests pass. Lighthouse perf 0.90–0.92. |
| W4 Product pages       | Done                       | `/product`, 12 module pages (coming-soon `noindex` with "Get notified"), member app, 4 solution pages, why Zemmer. Founding gyms and customers 404 until enabled. Link crawl passes. |
| W5 Conversion + trust  | Done in code               | Demo, contact and notify forms verified end to end: errors announced and focused, lead reaches the API with E.164 phone, first-touch UTM and consent. Email mode needs `RESEND_API_KEY` + `LEAD_INBOX`. Legal pages are drafts for the lawyer. |
| W6 Content + SEO       | Built; content in draft    | Blog (3 draft posts), changelog (example entry), sitemap (20 URLs, no drafts or coming-soon), robots, OG images, JSON-LD on every page type, analytics events. Every indexable page checked: title ≤ 60, description ≤ 155, canonical, OG image, valid JSON-LD, one h1. Analytics provider not chosen; Rich Results Test not run. |
| W7 QA + launch         | Not started                | Security headers (CSP, HSTS) are in `next.config.ts`. Domain, real devices, Search Console still to do. |

Evidence from the last session (2026-11-20): `pnpm lint`, `typecheck`, `format:check`, `test` (48 passed), `build` (63 pages), `test:e2e` (66 passed at 1440 and 390 px), axe sweep of 33 routes at both widths with WCAG 2.2 AA tags (0 issues), no horizontal scroll at 360/390 px. Screenshots reviewed at 390 and 1440 px.

Decisions made while building:

- Prefetching is off site-wide (`components/ui/link.tsx`, enforced by ESLint): owners are on mobile data, and prefetching made the home page download the form code.
- Zod runs on the server only; the browser bundles use small hand-written checks (`lib/utm`) so Zod isn't shipped to every visitor.
- Motion (`motion/react`) is not used: every listed interaction is CSS or a few lines of JS, which keeps the home page lighter.
- Phone frames use a 36 px radius, added to CLAUDE.md §5.3.

Session 2026-11-22: redesign and production pass (requested by Zemmer)

- **Home redesigned** in a modern SaaS layout: centred hero "Run your gym on one platform" with a drawn app window (live front-desk feed, KPIs, WhatsApp reminder, copilot answer), features bento for all 12 modules (`#features`), three setup steps, calculator, member app and multi-branch cards, built for India, pricing teaser from the API, FAQ, plate-blue CTA card. Section spacing reduced to 64–80 px desktop.
- **Light and dark themes**: toggle in the header (light default, remembered per visitor, no flash on load). Tokens re-pointed in `styles/globals.css`; CLAUDE.md §5.1 updated.
- **Header**: Product menu removed; Features (home section), Solutions, Pricing, Why Zemmer, Security.
- **All modules live**: no Coming soon or Beta for Zemmer modules anywhere; attendance is now "QR check-in & check-out".
- **Real data, no placeholders**: domain zemmer.in / admin.zemmer.in (log in /sign-in, trial /sign-up), phone +91 93527 45868, Jaipur address, support hours. Grievance officer and GSTIN removed on request. Legal pages published (not lawyer-reviewed, Zemmer's choice). Blog and changelog hidden (404, not in menus or sitemap) until there is content.
- **Plans from the real platform API** (`GET /public/v1/plans`, monorepo shape; GST-inclusive prices, per-cycle prices, module-grouped features). Mock mode and `plans.mock.json` removed. The snapshot fallback was rebuilt from the platform's migrations (Starter ₹1,499, Growth ₹2,999, Pro ₹5,999 a month; matches the platform's integration test). Refresh it with `pnpm plans:snapshot` once the API is reachable.
- **Leads**: demo requests email the team (Resend → `LEAD_INBOX`) and send the visitor a confirmation; `LEAD_MODE=api` posts in the platform's strict lead format.
- Evidence: `pnpm lint`, `tsc`, `format:check`, 48 unit tests, `build` (63 pages), 71 Playwright tests, and an end-to-end run against a fake platform API: price refresh without deploy, snapshot fallback, sign-up/sign-in links, theme toggle, lead format, SEO on all 29 sitemap pages, axe (WCAG 2.2 AA) clean on 30 pages in light and dark at 390 and 1440 px.

Session 2026-11-23: all sample data removed (requested by Zemmer)

- Deleted `content/samples.ts`, every sample-data preview (`components/fragments/`, the hero front-desk feed, the member-app demo pass), the 44 sample previews in `content/features.ts`, invented amounts in module copy, the calculator's default numbers (it starts empty), the draft blog posts, the example changelog entry and the dev-only `/_design` page.
- Product visuals are now real screenshots only: add files to `public/screenshots/` and register them in `content/screenshots.ts` (slots: `dashboard`, each module slug, `member-pass`, `member-history`, `member-pay`, `member-booking`, `member-invoices`). Empty slots show text and module icons.
- Blog and changelog load posts through `content/blog/index.ts` and `content/changelog/index.ts` (empty today).
- Resend email verified: a real demo request sent both the team notification and the visitor confirmation.
- Evidence: lint, types, 48 unit tests, build (60 pages), 72 Playwright tests, end-to-end run (prices, leads, theme, SEO on 29 pages, axe clean in light and dark at 390 and 1440 px).

Session 2026-12-26: keyword targeting and on-page SEO (requested by Zemmer)

- All titles, descriptions and keyword targets moved to `content/seo.ts`; `routeMetadata()` builds the tags. Keyword map, structured data and remaining work: `docs/SEO.md`.
- The `| Zemmer` suffix now reaches the page title (it was only in the Open Graph title). The duplicate title on `/product/branches` and `/solutions/multi-branch` is fixed.
- Module, solution and main page h1s name the product category. The home title and h1 are Zemmer's own wording, in title case, as an exception to the sentence-case rule in CLAUDE.md §6.
- SoftwareApplication on the home page, WebSite on every page, BreadcrumbList on every page except home, fuller Organization details, and alt text per module on the Open Graph images.
- "From ₹499" and the "under ₹500" FAQ are built from the plans API and disappear when no plan qualifies.
- Fixed a unit test that still expected the old ₹1,499 Starter price.
- Evidence: lint, copy check, types, format, 102 unit tests, build and 77 Playwright tests pass (9 skipped by viewport). Every sitemap page was checked with JavaScript off. Lighthouse mobile, local: SEO 100 on `/`, `/pricing` and `/product/billing`; performance 100, 100 and 93. The LCP on `/product/billing` is 3.1 s, over the 2.0 s budget, and was the same before this session. Rich Results Test not run.

Open questions for Zemmer:

- Real screenshots of the Zemmer app for the slots above (from a demo gym, or with member names and numbers blurred). Until then every slot shows a placeholder screen: an app-shaped skeleton in the module's plate colour, no names or numbers (`components/ui/screen-placeholder.tsx`). Replace each slot's entry in `content/screenshots.ts` with the real image.
- Legal entity name (the footer and legal pages say "Zemmer" until a registered company name is given).
- Resend: `RESEND_API_KEY`, `LEAD_INBOX` and a `LEAD_FROM` address on a domain verified in Resend. Without them, demo requests fail in production.
- Turnstile keys and `REVALIDATE_SECRET` for production. The platform doesn't call `/api/revalidate` yet, so prices refresh hourly.
- The platform's sign-up page ignores `plan` and UTM parameters; every trial starts on Starter. Attribution reaches the platform only through the lead API.
- The monorepo's own status notes say WhatsApp and the AI copilot have only been tested against fake providers, and online payments aren't accepted yet. The site now presents them as live, as requested.
- Home page budgets: Lighthouse 95 and 120 KB of JS can't both be met on Next 16 as set up (the framework alone is ≈ 135 KB gzip). Measure on the Vercel preview.

Session 2026-12-25: leads and visits go to the Zemmer platform console (requested by Zemmer)

- **Leads stored in the platform**: every demo, contact and notify-me lead is also sent server-to-server to `POST {WEBSITE_INGEST_URL}/leads` (platform console → Website leads), with where the visitor was (host geo headers) and their device. The email to `LEAD_INBOX` and the visitor confirmation are unchanged; the console store runs first and counts as delivered. `lib/platform/ingest.ts`, `lib/leads/submit.ts`.
- **Visitor analytics**: `components/layout/visit-beacon.tsx` (in the root layout) posts one page view per page, including client navigation, to the same-origin `/api/visit` (`app/api/visit/route.ts`), which answers 204 at once and forwards with `after()` to `{WEBSITE_INGEST_URL}/visits`. Cookieless, nothing stored in the browser, no consent banner needed; the platform stores no IP (daily-rotating visitor hash). Country/region/city come from `x-vercel-ip-*` (Vercel) or `cf-ip*` (Cloudflare); on hosts without geo headers location shows "Unknown".
- **Settings**: `WEBSITE_INGEST_URL` (prod `https://admin.zemmer.in/api/public/v1/website`, local `http://localhost:3001/api/public/v1/website`) and `WEBSITE_INGEST_KEY` (same value as in the platform's `.env`). Both empty = off. Every call has a 6 s timeout and never breaks a page or a form.
- Evidence: `pnpm typecheck`, `pnpm lint` (incl. copy check), `pnpm format:check`, `pnpm build` (new `ƒ /api/visit`). `pnpm test`: `plans-derive.test.ts > finds the lowest monthly price` fails, and fails the same way without these changes (snapshot price), so not caused here. Live run against the local platform: phone visitor home → pricing and a laptop demo request arrived in the console with UTM, device, OS and browser.

Session 2026-12-26: leads/visits not reaching the console — fixed

- Cause 1: `WEBSITE_INGEST_KEY` on the website (new 64-character key) differed from the platform's (still the dev placeholder), so the platform answered 401. Fixed by setting the same key in the platform `.env`.
- Cause 2: `serverEnv()` parsed settings once per server process, so a running `next dev` kept the values from before `.env.local` was edited. It now re-parses whenever a value changes (`lib/env.server.ts`).
- Note when testing: headless browsers are counted as bots and skipped on purpose; test with a normal browser.
- Evidence: `tsc --noEmit`, eslint clean; visits from the site (`/`, `/pricing`, `/security`, `/why-zemmer`) stored in `platform.website_visit` with device, OS, browser and UTM.

Session 2026-12-26 (later): visitor location with permission (requested by Zemmer)

- `components/layout/location-prompt.tsx` (root layout): "Share your location?" card 3 s after load; the browser's permission dialog opens only after "Allow location". Choice kept in localStorage (no cookie): "No thanks" not asked again for 30 days; once allowed, the position is sent at most once a day while the browser still grants it. `app/api/location/route.ts` forwards the position with the visitor's IP to the platform (`{WEBSITE_INGEST_URL}/locations`) after the response.
- `next.config.ts`: `Permissions-Policy` now `geolocation=(self)` (was `geolocation=()`, which blocked location everywhere). Camera and microphone stay off.
- Privacy policy must mention that visitors who allow it share their approximate location and IP address (owner to update `/legal/privacy`).
- Evidence: `pnpm typecheck`, `pnpm lint` (copy check passed, 84 files); live run with a test position: card → Allow → stored in the console as Ramganj, Jaipur, Rajasthan, PIN 302001 with IP.


Session 2026-12-29: Search Console and SEO improvements (requested by Zemmer)

- Added the original Google verification file under `public/` (SHA-256 matches downloaded file) and the Google verification metadata in the root layout. The homepage now uses “Gym Management Software in India | Zemmer”, a search-relevant H1 and description, and linked WebSite/Organization JSON-LD. Page titles match their Open Graph and Twitter titles; duplicate chain/product titles differentiated.
- Added a path- and query-preserving 308 redirect from the www host to the apex, a Jaipur solution landing page, six practical guides and the public blog index. Draft posts are not displayed, generated or included in the sitemap. Corrected CSV profile import claims after checking the current product importer. The generated sitemap contains 37 indexable URLs, including the Jaipur page, blog index and all six guides.
- Evidence: `pnpm typecheck` and `pnpm lint` passed, production `pnpm build` passed (68 generated pages), and SEO/link regression run passed (7 passed, 3 intentionally skipped). Verified local HTML file, meta tag, H1/title, sitemap, unique titles, canonical URLs, JSON-LD, internal links, 308 redirect including query string and desktop/mobile viewport fit. The known pre-existing pricing snapshot unit test remains stale (expects 149900 paise, actual snapshot 49900): 47/48 unit tests pass, not changed here. Visit ingestion showed local platform timeouts/500 during the test run; SEO tests were unaffected and ingestion is not changed by this task.
- Live check before deployment: apex and www both return HTTPS 200 via nginx; Google verification file returns 404. No deployment, git commit, DNS changes or Search Console verification performed. Deployment and Google verification/indexing steps documented in `docs/SEO_LAUNCH.md`. Existing unrelated changes retained.

Follow-up 2026-12-29: Pan-India scope clarification

- Vikram requested that the Jaipur-specific landing page be removed because Zemmer serves all of India, not a single city. Removed its solution entry, navigation, sitemap entry, launch checklist references and positive route tests. The six national blog guides, all original solution pages and Google verification remain unchanged.
- Fresh production build passed (67 generated pages); sitemap now has 36 URLs, no Jaipur-specific URL. SEO regression suite: 8 passed, 2 skipped (desktop/mobile). The removed route renders the not-found screen with a noindex directive; Next.js may return a streamed 200 for a cold dynamic missing route, as documented, or 404 before streaming starts. Neither case serves the removed content. Homepage navigation has no link to it.
- No deployment or unrelated changes.

Session 2026-12-29 (merge): keyword targeting and Search Console work combined, malicious code removed

- Commit `6b65a1d` carried an obfuscated script in `init` and `eslint.config.mjs`, ran it through `node init` in the `dev`, `build` and `start` scripts, and dropped `.env*` from `.gitignore`. The commit was rebuilt without those four changes (`a59a3ba`) and `main` and `SEO` were force-pushed.
- Where the two SEO changes overlapped, the version in `content/seo.ts` and `lib/seo/json-ld.ts` was kept, including the home title and h1. This replaces the home title and h1 noted in the 29 Dec entry above.
- `/blog` now has breadcrumb data, and the six guides have descriptions of 140 to 155 characters.
- Evidence: lint, types, build, 102 unit tests and 95 Playwright tests pass (11 skipped by viewport).

Session 2026-12-31: new SaaS pricing (requested by Zemmer)

- The platform published new plan versions (Starter ₹499/₹4,999 a year, Growth ₹799/₹7,999, Pro ₹1,499/₹14,999; 6 months 10% off; trial on Growth). `content/plans.snapshot.json` regenerated with `pnpm plans:snapshot`; unit tests updated to the new values (yearly saving 17%, Starter 150 members, Growth 2,000 WhatsApp messages, Pro 10 branches, trial plan growth).
- Pro adds only bigger limits over Growth, so its card shows its limits list and no "Everything in Growth, plus" list (test documents this).
- Evidence: `pnpm exec vitest run` 102/102.
- Pricing cards: card-only lines that aren't API features (owner's pricing document) in `content/plan-extras.ts`, shown after the API highlights: Starter membership freeze, CSV member import, standard support; Growth WhatsApp support (exports are already in the API line "Advanced reports and exports"); Pro multi-branch dashboard, branch comparison reports, priority support, dedicated setup assistance. Left out because the product doesn't do them yet: membership transfer and upgrade, PDF report exports, Excel member import. Test `tests/unit/plan-extras.test.ts` (extras cover exactly the sold plans, unique `extra.*` keys). Evidence: `pnpm typecheck`, `pnpm lint` (copy check, 92 files), `pnpm exec vitest run` 105/105; `/pricing` at 1400 px and 390 px, no horizontal overflow.
- Note: local `.env.local` reads plans from the production platform, so the local site shows the old prices until the pricing migration is deployed there.
