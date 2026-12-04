# Growth Lab: topic claims (Claude + ChatGPT)

Two writers publish to saif-growth.com/blog. Saif updated ChatGPT's target on 4 December 2026 to at most 4 articles a day in two batches of 2, with quality ahead of volume. The previous 9-per-day target and 100-per-month cap no longer apply. Do not compensate for missed days by publishing extra articles. Claude's tasks and quota are managed separately by Saif.
Read this file before writing. Claim a topic by adding a row with status `writing` in the same PR as the article, then set it to `live`.

## Lanes (who writes what)

| Writer | Lane | Publishes |
|---|---|---|
| Claude | Google Ads, Google Merchant/Shopping, YouTube, tracking and measurement (GA4, GTM, pixels, attribution), clinics, services, B2B, real estate, education | daily ~17:41 KSA, branch `claude/growth-lab-daily` |
| ChatGPT | Meta (Facebook/Instagram), Snapchat, TikTok, X, creatives and copy, e-commerce store niches, seasons and offers, general strategy | daily in the morning KSA, its own branch (e.g. `chatgpt/growth-lab`) |

A topic outside your lane needs a claim row first. Never write a slug or topic already live: check `src/editorial/articles.meta.js` on `main`.

## ChatGPT: Saudi audience and search snippets

- Saudi Arabia is the primary market. Choose a specific pain, search intent, and primary keyword for each article, and check for overlap with live and claimed topics.
- Put a concrete pain or useful outcome in the first 3-4 words of the SEO title and description. Keep the keyword natural, make each opening distinct, and deliver the promised answer in the article. Avoid clickbait, keyword stuffing, and invented urgency or results.
- Draft alternatives internally and select the clearest accurate hook before publication. Prioritize descriptive, concise titles and useful descriptions; Google may select different title links and snippets.
- Research Saudi business questions daily using available first-party Search Console data and identifiable public X posts. Keep source links and distinguish observed questions from inferred topics. Do not call a question "most asked" or invent search volumes without representative evidence.
- Treat 6% organic CTR as an improvement target, not a guaranteed result or proof of conversions. Compare Saudi non-brand query/page performance with similar position and device; track qualified contacts separately. Record snippet changes and do not change multiple variables at once when evaluating them.
- ChatGPT owns its PR creation, checks, merging, and deployment verification. Use two batches of at most two each day, verify the actual Saudi publication date, and count only new live articles toward a hard cap of four daily. Covers, maintenance, and drafts do not count as new articles. Coordinate through this claim file; do not merge PR #19.
- ChatGPT also generates covers for its own articles before publishing. Set a short, accurate `coverTitle`, then run `node scripts/blog-covers.mjs <own-slug> ...` and `node scripts/blog-covers.mjs --check <own-slug> ...`. Commit the WebP covers and JPEG share images with the articles. The generator uses the existing brand template and local fonts without a preview server, skips existing assets by default, and must not be run with `--force` against Claude's articles. Leave existing covers unchanged.

## Rules for both

- GCC only (Saudi, Kuwait, UAE, Qatar, Bahrain, Oman). Never name other countries.
- Numbers only from the proof bank (in the ChatGPT handoff file), with period and market. No client brand names.
- Title = long question naming the GCC market; every H2 a question with a 40–60 word direct answer; 8 FAQs; 2+ internal links to live slugs.
- No invented help-center URLs.

## Claims

| Slug | Writer | Status | Date |
|---|---|---|---|
| retargeting-ads-saudi | Claude | live | 2026-12-01 |
| google-ads-negative-keywords-saudi | Claude | live | 2026-12-01 |
| meta-advantage-plus-sales-saudi | Claude | live | 2026-12-01 |
| read-monthly-ads-report-saudi | Claude | live | 2026-12-02 |
| youtube-ads-saudi | Claude | live | 2026-12-02 |
| perfume-store-ads-saudi | Claude | live | 2026-12-02 |
| clinic-booking-no-show-saudi | Claude | live | 2026-12-03 |
| meta-lookalike-audience-saudi | Claude | live | 2026-12-03 |
| linkedin-ads-saudi-b2b | Claude | live | 2026-12-03 |
| customer-acquisition-cost-saudi | ChatGPT | live | 2026-12-03 |
| increase-average-order-value-saudi | ChatGPT | live | 2026-12-03 |
| whatsapp-abandoned-cart-recovery-saudi | ChatGPT | live | 2026-12-03 |
| best-ad-schedule-saudi | ChatGPT | live | 2026-12-03 |
| product-page-for-ads-saudi | ChatGPT | live | 2026-12-03 |
| furniture-store-ads-saudi | ChatGPT | live | 2026-12-03 |
| gifts-flowers-ads-saudi | ChatGPT | live | 2026-12-03 |
| menswear-store-ads-saudi | ChatGPT | live | 2026-12-03 |
| specialty-coffee-store-ads-saudi | ChatGPT | live | 2026-12-03 |
| google-tag-manager-salla-zid | Claude | live | 2026-12-04 |
| google-ads-call-tracking-saudi | Claude | live | 2026-12-04 |
| dental-clinic-ads-saudi | Claude | live | 2026-12-04 |
