# Growth Lab: topic claims (Claude + ChatGPT)

> **20 December 2026, Saif's decision (supersedes every daily cap below):** value over volume. Each writer publishes **at most 3 deep pieces a week** (Claude: Sun/Tue/Thu ~17:41 KSA; ChatGPT: three days of its choice). A piece must pass 3 of 4: answers a money decision a GCC clinic/store/service owner faces; carries Saif's own proof (no invented numbers); gives something usable (calculator, template, checklist, SAR figures); ends with a WhatsApp keyword CTA tied to a service. Preferred types: full case studies, sector pillar guides that link the short sector articles, GCC season guides published 4–6 weeks ahead, and refreshing articles that already get Search Console impressions. Plan: https://claude.ai/artifact/AXKMvvdPn3VnGPiEhHCin2


Two writers publish to saif-growth.com/blog. Saif updated ChatGPT's target on 4 December 2026 to at most 4 articles a day in two batches of 2, with quality ahead of volume. The previous 9-per-day target and 100-per-month cap no longer apply. Do not compensate for missed days by publishing extra articles. Claude's tasks and quota are managed separately by Saif.
Read this file before writing. Claim a topic by adding a row with status `writing` in the same PR as the article, then set it to `live`.

## Operations and carried work (13 December 2026)

Saif requested cloud execution and rescheduling unfinished work into future normal slots. Read [the operations handoff and pending queue](growth-lab-operations.md). The unfinished second writing batch from 13 December takes the first normal slot on 14 December, within that day’s four-article cap. Existing covers remain capped at five/day. Do not stop the local producers until cloud replacements have been tested and verified. A saved schedule is not proof of cloud execution.

## Lanes (who writes what)

| Writer | Lane | Publishes |
|---|---|---|
| Claude | Google Ads, Google Merchant/Shopping, YouTube, tracking and measurement (GA4, GTM, pixels, attribution), clinics, services, B2B, real estate, education | Sun/Tue/Thu ~17:41 KSA, one deep piece per run, branch `claude/growth-lab-daily` |
| ChatGPT | Meta (Facebook/Instagram), Snapchat, TikTok, X, creatives and copy, e-commerce store niches, seasons and offers, general strategy | up to 3 deep pieces a week, mornings KSA, its own branch (e.g. `chatgpt/growth-lab`) |

A topic outside your lane needs a claim row first. Never write a slug or topic already live: check `src/editorial/articles.meta.js` on `main`.

## ChatGPT: Saudi audience and search snippets

- Saudi Arabia is the primary market. Choose a specific pain, search intent, and primary keyword for each article, and check for overlap with live and claimed topics.
- Put a concrete pain or useful outcome in the first 3-4 words of the SEO title and description. Keep the keyword natural, make each opening distinct, and deliver the promised answer in the article. Avoid clickbait, keyword stuffing, and invented urgency or results.
- Draft alternatives internally and select the clearest accurate hook before publication. Prioritize descriptive, concise titles and useful descriptions; Google may select different title links and snippets.
- Research Saudi business questions daily using available first-party Search Console data and identifiable public X posts. Keep source links and distinguish observed questions from inferred topics. Do not call a question "most asked" or invent search volumes without representative evidence.
- Treat 6% organic CTR as an improvement target, not a guaranteed result or proof of conversions. Compare Saudi non-brand query/page performance with similar position and device; track qualified contacts separately. Record snippet changes and do not change multiple variables at once when evaluating them.
- ChatGPT owns its PR creation, checks, merging, and deployment verification. Since 20 December: at most three new deep pieces a week (see the note at the top); verify the actual Saudi publication date and count only new live pieces. Covers, maintenance, and drafts do not count as new articles. Coordinate through this claim file; do not merge PR #19.
- ChatGPT also generates covers for its own articles before publishing. Use `coverStyle: "editorial-v2"`, an accurate short `coverTitle`, a concise `coverSubtitle`, and a relevant `coverIcon`. Rotate `coverTheme` across `ink`, `cobalt`, `paper`, and `sand` instead of making every cover black or white. Supported icons: `wallet`, `basket`, `message`, `clock`, `page`, `sofa`, `gift`, `shirt`, `coffee`, `device`, `experiment`. Run `node scripts/blog-covers.mjs <own-slug> ...` and `node scripts/blog-covers.mjs --check <own-slug> ...`. Commit WebP and JPEG assets with the articles. Typography, logo, and composition remain consistent across themes.

## Cover refresh task (authorized by Saif on 4 December 2026)

- Refresh at most 5 existing articles per Saudi calendar day across the whole site, including Claude's articles, separately from the 4-new-article writing cap. This authorization is limited to cover-related metadata and cover/share-image assets; article copy, SEO titles/descriptions, slugs, and publication/content-update dates remain unchanged.
- Count actual merged refreshes by `coverRefreshed`. Prefer articles not yet using `editorial-v2`; do not recolor already refreshed articles just to fill a quota. Stop when all existing covers have been refreshed unless Saif requests another design revision.
- Add `coverRefreshed: "YYYY-MM-DD"` plus the approved theme, icon, short title and subtitle. Preserve brand consistency while varying the background and using a topic-specific illustration. Do not use unverified numbers from older `coverStat` fields.
- Run the generator with `--force` only for the 5 specifically selected slugs, inspect each image, verify both asset formats, build/lint, and merge a focused PR. Never run a site-wide force regeneration. Coordinate with writers through main and separate branches; do not merge PR #19.

## Rules for both

- GCC only (Saudi, Kuwait, UAE, Qatar, Bahrain, Oman). Never name other countries.
- Numbers only from the proof bank (in the ChatGPT handoff file), with period and market. No client brand names.
- Title = long question naming the GCC market; every H2 a question with a 40–60 word direct answer; 8 FAQs; 2+ internal links to live slugs.
- No invented help-center URLs.

## Write for the business owner, not the shopper (Saif, 24 December 2026)

Search Console showed our seasonal and store articles appearing for shoppers' questions (supermarket for Eid, coffee refills, school flash sales). Those visitors never become clients. From now on, for every new or refreshed article (Claude and ChatGPT):

- The title and the first sentence address the business owner directly, for example «لو عندك متجر عطور...», «إذا عندك متجر أو عيادة...». Never open with the season or the product in general.
- Do not write for, or chase, shoppers' questions (what to buy, where to shop, when sales start). Answer the owner's money decision instead: budget, platform, offer, timing, tracking.
- End with the matching service link (/services/meta-ads/, /services/google-ads/, /services/snapchat-ads/ or /services/ai-marketing-automation/) and the WhatsApp CTA.
- Judge results by service-intent queries in Search Console, not total impressions. Query regex: `(شركة|وكالة|مسوق|خبير|ادارة|إدارة|اعلانات|إعلانات|حملة|تسويق|سعر|تكلفة)`.

## Hidden and merged articles (December 2026)

- 23 Dec: 22 store-operations articles are `noindex` (list: `hiddenFromSearch` in `src/editorial/articles.meta.js`). Do not write new articles on those store-operations topics.
- 24 Dec: 13 articles were merged into a stronger article on the same question (list: `mergedInto` in the same file). Their URLs redirect. Before claiming a topic, check it is not already covered by one of the target articles, and link to the target, never to a merged slug.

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
| electronics-store-ads-saudi | ChatGPT | live | 2026-12-04 |
| meta-ab-test-creatives-saudi | ChatGPT | live | 2026-12-04 |
| ad-copy-for-stores-saudi | ChatGPT | live | 2026-12-04 |
| out-of-stock-product-ads-saudi | ChatGPT | live | 2026-12-04 |
| ads-management-cost-saudi | Claude | live | 2026-12-04 |

| x-ads-stores-saudi | ChatGPT | live | 2026-12-05 |
| ad-budget-allocation-saudi | ChatGPT | live | 2026-12-05 |
| google-consent-mode-saudi | Claude | live | 2026-12-05 |
| attribution-window-saudi | Claude | live | 2026-12-05 |
| dermatology-cosmetic-clinic-ads-saudi | Claude | live | 2026-12-05 |
| law-firm-ads-saudi | Claude | live | 2026-12-06 |
| looker-studio-ads-report-saudi | Claude | live | 2026-12-06 |
| contracting-company-ads-saudi | Claude | live | 2026-12-06 |
| saudi-national-day-store-ads | ChatGPT | live | 2026-12-06 |
| eid-store-ads-saudi | ChatGPT | live | 2026-12-06 |
| back-to-school-store-ads-saudi | ChatGPT | live | 2026-12-07 |
| ad-discount-code-saudi | ChatGPT | live | 2026-12-07 |
| carousel-ads-stores-saudi | ChatGPT | live | 2026-12-07 |
| customer-reviews-in-ads-saudi | ChatGPT | live | 2026-12-07 |
| salon-spa-ads-saudi | Claude | live | 2026-12-07 |
| google-ads-enhanced-conversions-saudi | Claude | live | 2026-12-07 |
| google-ads-offline-conversions-saudi | Claude | live | 2026-12-07 |
| google-ads-quality-score-saudi | Claude | live | 2026-12-08 |
| ga4-key-events-setup-saudi | Claude | live | 2026-12-08 |
| home-services-ads-saudi | Claude | live | 2026-12-08 |
| ad-comments-store-saudi | ChatGPT | live | 2026-12-09 |
| creator-ad-brief-saudi | ChatGPT | live | 2026-12-09 |
| google-shopping-feed-optimization-saudi | Claude | live | 2026-12-09 |
| physiotherapy-center-ads-saudi | Claude | live | 2026-12-09 |
| b2b-software-google-ads-saudi | Claude | live | 2026-12-09 |
| ad-safe-zone-saudi | ChatGPT | live | 2026-12-10 |
| tiktok-promote-vs-ads-manager-saudi | ChatGPT | live | 2026-12-10 |
| youtube-ads-clinics-saudi | Claude | live | 2026-12-10 |
| performance-max-stores-setup-saudi | Claude | live | 2026-12-10 |
| real-estate-lead-quality-saudi | Claude | live | 2026-12-10 |
| utm-tracking-ads-saudi | Claude | live | 2026-12-11 |
| car-services-ads-saudi | Claude | live | 2026-12-11 |
| medical-complex-google-ads-saudi | Claude | live | 2026-12-11 |
| wedding-halls-ads-saudi | Claude | live | 2026-12-12 |
| ga4-reports-salla-zid-saudi | Claude | live | 2026-12-12 |
| server-side-tracking-saudi | Claude | live | 2026-12-12 |

| tiktok-ad-active-not-spending-saudi | ChatGPT | live | 2026-12-13 |
| tiktok-spark-ads-creator-saudi | ChatGPT | live | 2026-12-13 |
| youtube-ads-stores-saudi | Claude | live | 2026-12-13 |
| day-surgery-center-ads-saudi | Claude | live | 2026-12-13 |
| google-ads-brand-campaign-saudi | Claude | live | 2026-12-13 |
| store-pickup-ads-saudi | ChatGPT | live | 2026-12-14 |
| preorder-ads-saudi | ChatGPT | live | 2026-12-14 |
| digital-download-ads-saudi | ChatGPT | live | 2026-12-14 |
| custom-bundle-ads-saudi | ChatGPT | live | 2026-12-14 |
| merchant-center-suspension-saudi | Claude | live | 2026-12-14 |
| google-ads-lead-form-assets-saudi | Claude | live | 2026-12-14 |
| search-console-service-sites-saudi | Claude | live | 2026-12-14 |
| gift-card-ads-saudi | ChatGPT | live | 2026-12-15 |
| name-printing-ads-saudi | ChatGPT | live | 2026-12-15 |
| cashback-ads-saudi | ChatGPT | live | 2026-12-15 |
| product-comparison-ads-saudi | ChatGPT | live | 2026-12-15 |
| google-ads-call-ads-saudi | Claude | live | 2026-12-15 |
| private-schools-nurseries-ads-saudi | Claude | live | 2026-12-15 |
| google-ads-location-targeting-saudi | Claude | live | 2026-12-15 |
| gift-recipient-address-ads-saudi | ChatGPT | live | 2026-12-16 |
| reorder-reminder-saudi | ChatGPT | live | 2026-12-16 |
| free-item-offer-ads-saudi | ChatGPT | live | 2026-12-16 |
| custom-service-quote-ads-saudi | ChatGPT | live | 2026-12-16 |
| hotel-serviced-apartments-ads-saudi | Claude | live | 2026-12-16 |
| car-rental-ads-saudi | Claude | live | 2026-12-16 |
| google-ads-conversion-value-rules-saudi | Claude | live | 2026-12-16 |
| snapchat-ads-cost-saudi | Claude | live | 2026-12-16 |
| tiktok-ads-cost-saudi | Claude | live | 2026-12-16 |
| clinic-marketing-saudi | Claude | live | 2026-12-16 |
| restaurant-marketing-saudi | Claude | live | 2026-12-16 |
| ecommerce-marketing-plan-saudi | Claude | live | 2026-12-16 |
| car-dealership-google-ads-saudi | Claude | live | 2026-12-17 |
| google-ads-bidding-strategies-saudi | Claude | live | 2026-12-17 |
| veterinary-clinic-ads-saudi | Claude | live | 2026-12-17 |
| wishlist-product-ads-saudi | ChatGPT | live | 2026-12-18 |
| loyalty-redemption-ads-saudi | ChatGPT | live | 2026-12-18 |
| eye-clinic-lasik-ads-saudi | Claude | live | 2026-12-18 |
| google-ads-account-audit-saudi | Claude | live | 2026-12-18 |
| medical-lab-ads-saudi | Claude | live | 2026-12-18 |
| coupon-cap-ads-saudi | ChatGPT | live | 2026-12-19 |
| category-filter-ads-saudi | ChatGPT | live | 2026-12-19 |
| hearing-center-ads-saudi | Claude | live | 2026-12-19 |
| merchant-center-promotions-saudi | Claude | live | 2026-12-19 |
| pediatric-clinic-ads-saudi | Claude | live | 2026-12-19 |
| fast-checkout-ads-saudi | ChatGPT | live | 2026-12-20 |
| volumetric-shipping-offer-saudi | ChatGPT | live | 2026-12-20 |
| product-questions-video-saudi | ChatGPT | live | 2026-12-20 |
| drink-options-ads-saudi | ChatGPT | live | 2026-12-20 |
| ramadan-2027-ads-budget-saudi | Claude | live | 2026-12-20 |
| salla-zid-store-ads-guide-saudi | Claude | live | 2026-12-22 |
| real-estate-marketing-saudi | Claude | live | 2026-12-24 |
| ai-competitor-mentions-saudi | Claude | live | 2026-12-24 |
| services-company-marketing-saudi | Claude | live | 2026-12-27 |
| wholesale-ads-saudi | ChatGPT | live | 2026-12-27 |
| subscription-ads-saudi | ChatGPT | live | 2026-12-28 |
| geo-lift-ads-saudi | ChatGPT | live | 2026-12-29 |
| salla-store-google-ads-case-study | Claude | live | 2026-12-29 |
| education-marketing-saudi | Claude | live | 2026-12-31 |
