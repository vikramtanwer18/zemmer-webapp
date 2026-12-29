# Zemmer SEO launch checklist

## Changes in this checkout

- Google Search Console ownership: static Google-provided `public/googlefda6701f4c5d8c54.html` and the root metadata verification token.
- Preferred public origin is `https://zemmer.in`. The Next server redirects requests whose host is `www.zemmer.in` to the same path on the apex with HTTP 308. Canonicals and sitemap use `NEXT_PUBLIC_SITE_URL=https://zemmer.in`.
- Search-friendly homepage title, visible H1, consistent page and social-card titles, distinct studio/chain/product metadata, and homepage WebSite structured data linked to the existing Organization.
- Pan-India solutions and feature pages remain the focus; no city-specific landing page.
- Blog enabled with six original practical guides and cross-links to pricing, demos and product modules. Draft blog entries are excluded from the public index, related posts, static params and sitemap.
- Corrected member import descriptions: CSV profiles with preview; membership dates and dues require separate reconciliation.

The product and platform admin projects are not modified by this SEO pass. Do not add unsupported ratings, testimonials, keywords stuffed into metadata, or generated city doorway pages.

## 1. Deploy safely

The live host was checked on 29 December 2026: both apex and www returned HTTPS 200 through nginx, and the verification file returned 404. The code changes above were made locally; deploy the intended marketing-site changes through the normal reviewed production deployment process. Keep unrelated in-progress changes separate. Preserve email DNS records and existing certificates.

Check the deployed responses, for example:

```sh
curl -I https://zemmer.in/
curl -I 'https://www.zemmer.in/pricing?utm_source=seo-test'
curl -fsS https://zemmer.in/googlefda6701f4c5d8c54.html
curl -fsS https://zemmer.in/robots.txt
curl -fsS https://zemmer.in/sitemap.xml
```

Expected: apex 200; www 308 or 301 with the original path and query on the apex; the Google file returns 200 and the original verification text; robots.txt advertises the apex sitemap; URLs in the sitemap return 200 with corresponding apex canonical links. Ensure nginx forwards the incoming Host header to the Next server, or configure the equivalent path-preserving redirect at nginx for the www host after checking the actual server blocks. Do not redirect the apex back to www.

## 2. Verify Search Console

- Open Search Console and select or add the URL-prefix property `https://zemmer.in/`.
- In Ownership verification, select HTML file and Verify only after the file is accessible on the public apex. The HTML-tag method is also available through metadata. Keep the verification evidence in place after success.
- For a domain-wide property covering every subdomain, use Google's DNS TXT method separately. Do not remove MX, SPF, DKIM, or DMARC records.
- In Sitemaps, enter `sitemap.xml` and submit. Check the status and discovered URL count.

## 3. Request indexing of important pages

Use URL Inspection, Test Live URL, then Request Indexing for the homepage first; then the product, pricing and key pages:

- `/`
- `/product`
- `/pricing`
- `/product/members`
- `/product/billing`
- `/product/attendance`
- `/product/leads`
- `/solutions/independent-gyms`
- `/solutions/studios`
- `/solutions/multi-branch`
- `/blog`

The six individual guides are discoverable through the blog and sitemap. Avoid repeatedly requesting indexing for the same URL. The request is not a guarantee of inclusion or ranking.

## 4. Monitor and improve

- In Search Console, investigate concrete Page Indexing issues such as duplicate canonical, server error, blocked by robots or crawled-not-indexed. Check that Google's selected canonical is the apex.
- Track impressions, clicks and queries for Zemmer, gym management software, fitness studio management software, gym billing software, gym membership software and multi-branch management. Use PageSpeed Insights for mobile performance and verify structured data on the deployed pages.
- Publish useful guides based on actual gym-owner questions, link to relevant features, and update posts when functionality changes. Earn relevant links through real business relationships; do not buy links or copy competitors.
- Check progress after the first crawl and weekly thereafter. Search visibility can take days to weeks to emerge, and competitive rankings take longer. No exact time or rank is guaranteed.

References: [Google Search Console verification](https://support.google.com/webmasters/answer/9008080), [Google canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
