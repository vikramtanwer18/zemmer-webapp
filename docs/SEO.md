# SEO: keyword map and implementation

Written 26 Dec 2026. The live source is [content/seo.ts](../content/seo.ts); if this table and that file disagree, the file is right.

No search volumes or difficulty scores are listed, because none were measured. Add them from Google Search Console or a keyword tool once there is data.

## Keyword map

Each primary keyword belongs to one page. A unit test fails if two pages claim the same keyword.

| Page | Primary keyword | Secondary keywords | Title |
| --- | --- | --- | --- |
| `/` | gym management software India | gym management software, best gym management software in India, AI gym management software | Best Gym Management Software in India \| Zemmer |
| `/pricing` | affordable gym management software | gym management software under ₹500, gym software price in India | Affordable gym management software pricing \| Zemmer |
| `/product` | gym management software features | gym management system modules | Gym management software features and modules \| Zemmer |
| `/product/members` | gym membership management software | gym member management, import gym members from Excel | Gym membership management software for India \| Zemmer |
| `/product/billing` | gym billing software | GST billing software for gym, gym fees and dues management | Gym billing software with GST invoices and UPI \| Zemmer |
| `/product/attendance` | gym attendance software | QR code attendance for gym, gym check-in software | Gym attendance software with QR code check-in \| Zemmer |
| `/product/classes` | class booking software for gyms | gym class schedule, class waitlist | Class booking software for gyms and studios \| Zemmer |
| `/product/staff` | gym staff management | PT package tracking, gym trainer commission | Gym trainer, staff and PT package management \| Zemmer |
| `/product/branches` | multi-branch gym management software | compare gym branches, branch-wise staff permissions | Multi-branch gym management software, one login \| Zemmer |
| `/product/leads` | gym CRM software | gym lead management, gym enquiry management | Gym CRM software for leads, trials and follow-ups \| Zemmer |
| `/product/whatsapp` | gym WhatsApp automation software | WhatsApp reminders for gym, gym renewal reminders | Gym WhatsApp automation software for renewals \| Zemmer |
| `/product/retention` | gym member retention | gym dues recovery | Member retention and dues recovery for gyms \| Zemmer |
| `/product/workouts` | workout plan software for gyms | diet chart software, gym member progress tracking | Workout plan and diet chart software for gyms \| Zemmer |
| `/product/reports` | gym reports and dashboard | gym daily collection report | Gym reports and a daily dashboard for owners \| Zemmer |
| `/product/copilot` | AI copilot for gym owners | AI for gym business | AI copilot for gym owners: ask your own data \| Zemmer |
| `/member-app` | gym member app | gym app for members, digital gym pass | Gym member app with QR pass, no app store needed \| Zemmer |
| `/solutions/independent-gyms` | gym software for independent gyms | software for small gym, single gym software | Gym software for independent gyms in India \| Zemmer |
| `/solutions/multi-branch` | gym chain software | gym franchise software | Gym chain software for owners with 2 to 10 branches \| Zemmer |
| `/solutions/studios` | fitness studio management software | yoga studio software, CrossFit box software | Fitness studio management software for India \| Zemmer |
| `/solutions/personal-training` | personal training software | PT studio software | Personal training software for PT studios \| Zemmer |
| `/why-zemmer` | gym software vs Excel | gym register software, online vs desktop gym software | Gym software vs registers, Excel and desktop apps \| Zemmer |
| `/demo` | gym management software demo | gym software demo India | Book a 30-minute gym management software demo \| Zemmer |
| `/contact` | contact Zemmer | Zemmer support number | Contact Zemmer gym software sales and support \| Zemmer |
| `/about` | about Zemmer | gym software company in Jaipur | About us: gym software built in Jaipur, India \| Zemmer |
| `/security` | gym data security | DPDP Act for gyms | Gym data security, backups and DPDP consent \| Zemmer |

The four legal pages target no keywords. Their titles and descriptions are in the front matter of `content/legal/*.mdx`.

`/customers`, `/founding-gyms`, `/blog` and `/changelog` return 404 today and are not in the sitemap. Their metadata is ready for when they are switched on.

### Where the 12 requested keywords went

| Keyword | Page |
| --- | --- |
| Gym Management Software | `/` |
| Gym Management Software India | `/` |
| Best Gym Management Software in India | `/` (title, and an FAQ on how to choose) |
| AI Gym Management Software | `/` (h1), supported by `/product/copilot` |
| Gym Billing Software | `/product/billing` |
| Gym Membership Management Software | `/product/members` |
| Gym Attendance Software | `/product/attendance` |
| Gym CRM Software | `/product/leads` |
| Gym WhatsApp Automation Software | `/product/whatsapp` |
| Affordable Gym Management Software | `/pricing` |
| Gym Management Software under ₹500 | `/pricing` (FAQ, shown only while true) |
| Fitness Studio Management Software | `/solutions/studios` |

### Pages that could compete, and how they are kept apart

- `/product/branches` and `/solutions/multi-branch` had the same title. The first now targets the feature ("multi-branch gym management software"), the second the buyer ("gym chain software").
- `/` and `/product/copilot`: the home page targets AI gym management software; the copilot page targets "AI copilot for gym owners".
- `/` and `/product`: the product page targets "features", not the head term.

## How it works

| Piece | Where |
| --- | --- |
| Title, description and keywords per route | `content/seo.ts` |
| Canonical, Open Graph, Twitter card, robots | `routeMetadata()` in `lib/seo/index.ts` |
| Organization, WebSite, SoftwareApplication, BreadcrumbList | `lib/seo/json-ld.ts` |
| Search copy that quotes a price | `lib/seo/pricing.ts` |
| FAQPage | `components/ui/faq-list.tsx` |

To add a page: add its entry to `content/seo.ts`, export `routeMetadata("/path")`, render `breadcrumbJsonLd`, and add the path to `app/sitemap.ts`. The tests then check it.

### Structured data by page

| Type | Pages |
| --- | --- |
| Organization, WebSite | Every page |
| SoftwareApplication, with offers from the plans API | `/`, `/pricing` |
| BreadcrumbList | Every page except `/` |
| FAQPage | `/`, `/pricing`, modules, solutions, `/member-app` |

There is no `aggregateRating` or `review`, because there are no approved reviews. Google needs one of them to show the software rich result, so the markup helps search engines understand the product but won't show stars.

### Claims tied to the plans API

The pricing description and the "under ₹500" answer are built from the plans. The answer needs a plan whose monthly price, GST included, is below ₹500. If the price rises to ₹500 or more, it disappears from the page and from the structured data.

## What stays out of search

- `/api/` is disallowed in `robots.txt`.
- Hidden and unknown pages return 404 with `noindex`.
- `?period=` and `?interest=` URLs have a canonical pointing to the clean page.
- Sign-in, sign-up, the dashboard and the member app are on `admin.zemmer.in`, which is built in the product monorepo. This repo can't set `noindex` there; see the first item below.

## Still to do

1. **`admin.zemmer.in` (product monorepo).** On 26 Dec 2026 `/sign-in`, `/sign-up` and `/m` had no `noindex`, and `/robots.txt` returned 404. Send `X-Robots-Tag: noindex, nofollow` on every response. Don't block crawling in `robots.txt` as well, or search engines won't see the header.
2. **`www.zemmer.in` (hosting).** It returns 200 with a copy of the site instead of a 308 redirect to the apex. The canonical tag limits the harm; the redirect fixes it.
3. **Plans API.** `https://platform.zemmer.in/api/public/v1/plans` returned 404, so the live site shows prices from the committed snapshot. The "from ₹499" and "under ₹500" copy is only as current as that file.
4. **Google Search Console and Bing Webmaster Tools.** Verify the domain, submit `/sitemap.xml`, and run the Rich Results Test on `/`, `/pricing` and one module page.
5. **Real reviews.** When approved quotes exist, add them to `content/proof.ts`; `/customers` then goes live.
6. **Module page speed.** `/product/billing` has an LCP of about 3.1 s on simulated mobile (budget 2.0 s). It was the same before the SEO work; the other modules share its template.
7. **Blog posts.** Good first topics from the map: GST on gym memberships, moving from a register to software, and WhatsApp renewal reminders.
8. **"Best" in the home title.** It is a claim Zemmer chose. The page supports it with buying advice, not proof. Review it if competitors or reviewers raise it.
