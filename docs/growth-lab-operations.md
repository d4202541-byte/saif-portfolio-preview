# Growth Lab: cloud operations and pending work

Updated on 14 December 2026 after independent scheduled cloud execution was verified. This file is a durable handoff for the tasks. A plan or ACTIVE schedule is not proof of execution; keep verifying each run against GitHub Actions and the live site.

## Verified cloud schedules

The cloud chat is `6b1e942d-a2f8-83eb-b7cb-d46d9648e07f` on host `durable`, with inherited managed configuration `asenvcfg_base` and working directory `/workspace`. The scheduled host probe reported `provider=cloud`, connected and running, on 14 December at 09:03 UTC. Independently scheduled writing and existing-cover runs then published successfully. This is evidence of actual cloud execution without Saif's Windows device, not merely a saved environment selection.

Times below use Saif's personal timezone, **Asia/Jerusalem**. Daily quotas use the Saudi calendar date. Normal production recurrence starts on 15 December because the controlled runs completed 14 December's quotas.

| Task | Cloud automation ID | Schedule | Local equivalent |
| ---- | ------------------- | -------- | ---------------- |
| Writing | `Automation_795ca6b482e08191911e663e2f5d1116` | Was daily 06:00 and 10:00 (four/day); since 20 Dec at most three deep pieces a week | `automation`, paused after verified production |
| Existing covers | `Automation_6df7508373c8819196d0d5799c812baf` | Daily 12:00, up to five/day until legacy covers are complete | `automation-2`, paused after verified production |
| Read-only audit | `Automation_66f09b406884819181eb7e6baac7269f` | Daily 14:30 | `0c53dd6a-011c-469b-bb38-d054c7ae531f`, paused after verified cloud probe |

The first two articles were published through [PR #88](https://github.com/d4202541-byte/saif-portfolio-preview/pull/88), with their definition/diagnosis structure corrected in [PR #89](https://github.com/d4202541-byte/saif-portfolio-preview/pull/89). The independent scheduled writing run published the second pair through [PR #90](https://github.com/d4202541-byte/saif-portfolio-preview/pull/90); [deployment 49251464061](https://github.com/d4202541-byte/saif-portfolio-preview/actions/runs/49251464061) succeeded on its second attempt after a temporary Pages artifact lookup failure. The independently scheduled cover run published five refreshes through [PR #91](https://github.com/d4202541-byte/saif-portfolio-preview/pull/91) and [deployment 49253097394](https://github.com/d4202541-byte/saif-portfolio-preview/actions/runs/49253097394). Live pages, canonical URLs, sitemap/RSS and image bytes were checked. Result: four new articles, five legacy covers refreshed, 66 legacy covers remaining, 143 total articles.

The test tool's `run_now` returned 404, but the scheduled probe and both scheduled producers subsequently ran. Do not treat a missing automation history row, an early failure, or `last_run_time` alone as proof of success or failure; inspect the actual cloud conversation, PR, Actions and live result.

Do not assume that `/workspace/work/cloud.env`, Chrome downloads or a checkout survive a newly provisioned environment. Discover the authorized connection, read or clone the repository and bootstrap dependencies and official Google Chrome as needed. Never copy credentials or browser cookies. Keep checkpoints in accessible task outputs as well as any durable journal. Cloud execution does not remove account usage limits; record a blocked stage and resume it within the next normal slot. Pause a producer if Saif cancels it; stop the cover task after the last legacy cover and stop the audit if the project is cancelled.

Authenticated Search Console access remains separate. No indexing requests were made by the cloud runs on 14 December. Traffic diagnosis and indexing verification below remain pending documented access, rather than being reported as completed.

## Source of truth and limits

- Repository: d4202541-byte/saif-portfolio-preview. Publish to https://saif-growth.com/blog/. Read AGENTS.md if present and docs/growth-lab-topics.md before work.
- Main, merged PRs, successful deployment Actions, and verified live URLs/assets determine completion. Read all four before resuming or counting work. Never merge PR #19.
- Since 20 December 2026 (Saif's decision): ChatGPT writes at most three new deep pieces a week, each passing the value test in [growth-lab-topics.md](growth-lab-topics.md). The earlier four-a-day cap is retired. Missed days are never made up with extra pieces.
- Existing-cover maintenance is separate: at most five per Saudi day across all authors. New article covers do not count as existing-cover refreshes.
- Preserve Claude's writing lane and content. Cover maintenance may update only its six allowed cover fields and the matching assets. Do not touch Claude's article copy, SEO snippets, dates, slugs, or social tasks.
- Saudi Arabia is the main market. Keep the editorial requirements and paused topics in the topic ledger. Do not invent metrics, client stories, search volumes, or X questions. The local numeric proof bank is not part of a fresh cloud checkout: write new articles without numeric case studies unless approved evidence is explicitly supplied.

## Pending work and order

| Work                                                  | Next slot                                                                                | Completion condition                                                                                                                            |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| The second writing batch not published on 13 December | Completed in the first normal slot on 14 December via PR #88 and correction #89 | Live pages and assets verified; no compensating articles above the daily cap |
| Remaining old covers                                  | Daily batches below, starting 14 December                                                | All existing legacy entries upgraded, assets verified live; stop after the last legacy cover                                                    |
| Traffic diagnosis follow-up                           | Next available operations slot from 14 December; read-only first                         | Fresh completed GSC periods, Saudi query/page and device breakdown, branded/non-branded where supported; actual counts before assigning a cause |
| Indexing verification                                 | After the next writing batch; keep publication separate from indexing                    | Check ChatGPT URLs with accepted requests; record indexed vs accepted vs pending. Request indexing only for owned URLs, at most five/day.       |
| Cloud migration                                       | Completed on 14 December after the scheduled probe and both producers ran | Cloud recurrences verified and equivalent local schedules paused; continue checking actual completion each day |

The older skipped days are not permission to invent filler articles or publish a large compensating batch. Use the current queue and remaining normal daily capacity. Record a quality or access blocker explicitly when work cannot be completed.

## Existing-cover queue

Baseline: 71 legacy covers after merged PR #85. These dates are planned slots, not publication claims or guaranteed finish dates. Before each batch, reread main and open/merged PRs, count today's actual refreshes, skip already upgraded or concurrently edited entries, and prioritize confirmed broken assets or genuine Search Console page visibility over this fallback oldest-first order. Do not write future coverRefreshed dates into metadata.

| Planned Saudi date | Maximum covers | Candidate slugs                                                                                                                                                            |
| ------------------ | -------------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-14         |              5 | `clinic-google-ads-case-study`, `whatsapp-ads-saudi-guide`, `meta-pixel-capi-salla`, `google-ads-conversion-tracking-salla`, `snapchat-ads-saudi-guide`                    |
| 2026-12-15         |              5 | `google-ads-guide-saudi`, `marketing-agency-vs-freelancer-saudi`, `digital-marketing-saudi-start`, `store-visits-no-sales`, `fake-roas-google-ads`                         |
| 2026-12-16         |              5 | `clothing-store-returns-rate`, `whatsapp-ads-no-orders`, `restaurant-delivery-apps-commission`, `when-to-increase-ad-budget`, `google-ads-vs-appsflyer-conversions`        |
| 2026-12-17         |              5 | `cash-on-delivery-refused-orders`, `roas-with-discounts`, `tiktok-views-no-sales`, `store-marketing-no-budget`, `losing-restaurant-branch`                                 |
| 2026-12-18         |              5 | `roas-drops-when-scaling`, `google-merchant-center-salla`, `clinic-whatsapp-ads`, `international-shipping-salla-profit`, `ad-revenue-vs-profit`                            |
| 2026-12-19         |              5 | `google-maps-ads-restaurants`, `salon-or-online-store-test-demand`, `app-ads-cost-per-registration`, `constant-discounts-eat-margin`, `seo-organic-traffic-growth`         |
| 2026-12-20         |              5 | `tiktok-ads-saudi-guide`, `zid-store-tracking-setup`, `google-ads-ecommerce-saudi`, `google-ads-real-estate-saudi`, `cost-per-lead-saudi`                                  |
| 2026-12-21         |              5 | `google-ads-education-saudi`, `meta-lead-forms-vs-whatsapp`, `static-vs-video-ads-saudi`, `competitor-ads-research-saudi`, `ai-ugc-ads-gulf`                               |
| 2026-12-22         |              5 | `black-friday-results-review`, `google-vs-meta-ads-saudi`, `meta-ad-account-disabled-saudi`, `snapchat-vs-tiktok-ads-saudi`, `ad-creative-fatigue-saudi`                   |
| 2026-12-23         |              5 | `expand-ads-to-gcc`, `retargeting-ads-saudi`, `google-ads-negative-keywords-saudi`, `meta-advantage-plus-sales-saudi`, `ai-marketing-team-saudi`                           |
| 2026-12-24         |              5 | `read-monthly-ads-report-saudi`, `youtube-ads-saudi`, `clinic-booking-no-show-saudi`, `meta-lookalike-audience-saudi`, `furniture-store-ads-saudi`                         |
| 2026-12-25         |              5 | `gifts-flowers-ads-saudi`, `menswear-store-ads-saudi`, `specialty-coffee-store-ads-saudi`, `google-tag-manager-salla-zid`, `google-ads-call-tracking-saudi`                |
| 2026-12-26         |              5 | `dental-clinic-ads-saudi`, `google-consent-mode-saudi`, `attribution-window-saudi`, `dermatology-cosmetic-clinic-ads-saudi`, `law-firm-ads-saudi`                          |
| 2026-12-27         |              5 | `looker-studio-ads-report-saudi`, `salon-spa-ads-saudi`, `google-ads-enhanced-conversions-saudi`, `google-ads-offline-conversions-saudi`, `google-ads-quality-score-saudi` |
| 2026-12-28         |              1 | `ga4-key-events-setup-saudi`                                                                                                                                               |

## Editorial and cover acceptance

Audience rule (Saif, 24 December 2026): the title and first sentence address the business owner («لو عندك متجر...»), never shoppers; no articles that answer shoppers' questions; end with the matching service link plus the WhatsApp CTA; measure success by service-intent Search Console queries. Full rule in docs/growth-lab-topics.md.

For each new article: 800–1200 words including summary, takeaways and FAQ; a long Saudi question for H1; a primary keyword and intent; a specific pain/result in the opening words of a concise SEO title and unique description; a matching direct introduction; then a definition H2, a diagnostic H2, three to five solution sections, and a practical same-day check. Every content H2 is a question followed by a 40–60-word direct answer. Include one or two lists, eight FAQs, a three/four-sentence summary, five takeaways, at least two internal links to live articles, and the exact CTA: إذا تبي أراجع حسابك، أرسل «AUDIT» على الواتساب. Author: سيف الشرفا. Use simple Saudi Arabic, no em dash, no invented numbers or client names. Allowed body HTML: h2, p, ul, li, a. Append metadata/content and preserve all earlier articles. Claim writing before drafting and set live with the real Saudi publication date before merge.

Covers use the existing scripts/blog-cover-design.mjs system: editorial-v2; short two-line coverTitle, concise coverSubtitle; vary ink, cobalt, paper and sand; use wallet, basket, message, clock, page, sofa, gift, shirt or coffee. Preserve font, logo and spacing. Never display old coverStat numbers. Add coverRefreshed only for an existing article refreshed that day. Cover-only changes are restricted to coverTitle, coverSubtitle, coverStyle, coverTheme, coverIcon, coverRefreshed and the selected WebP/JPEG assets.

Use Google Chrome only, not Edge. On Windows set CHROME_PATH to C:\Program Files\Google\Chrome\Application\chrome.exe. In the cloud configure CHROME_PATH to the actual installed Google Chrome binary after checking it exists. Use Chrome for local Playwright checks too. For existing covers, pass --force only with the selected slugs. Run selected --check, inspect the full and small previews, Prettier for changed editorial files, npm run build, npm run lint, and relevant Chrome Playwright checks. For cover-only runs verify all non-cover metadata/body and unselected image bytes are unchanged.

## Cloud cutover checklist

1. Run in a verified cloud host, with the correct GitHub repository and branch available without local folders, Windows paths, or Chrome session cookies.
2. Install dependencies, build, lint, and check all current cover/OG pairs. Confirm Chrome/font/logo rendering support before scheduling cover generation.
3. Confirm the authorized GitHub connection can create a scoped branch/PR and merge allowed changes, and can inspect Actions and live deployment. Do not expose or copy credentials.
4. Create the cloud schedules using tools actually available in that cloud context or the web Scheduled interface. Preserve two writing batches, one cover batch, and a read-only audit. Verify their environment, timezone, next run, and saved prompt. Do not label a device-only heartbeat as cloud.
5. Execute one controlled cloud run and verify its result. Check current counts first so the test cannot exceed a daily cap or duplicate a publication. A read-only readiness run is the first check, not proof that publishing or recurring execution works.
6. Only after the equivalent cloud producer is verified, pause its local producer to prevent duplicate work. Keep the local fallback active if the cloud replacement is not ready.
7. Browser-only GSC access is a separate dependency. Never copy browser cookies to the cloud, promise a signed-in session there, or block valid content publication just because indexing is pending. Report the access boundary accurately.

## Checkpoints and recovery

Persist a checkpoint after selection/claim, checks, PR creation, merge, deployment and live verification. Store the task ID, Saudi date, UTC timestamp, branch, slugs, PR, Action run and blocker. A cloud run must keep its journal in durable accessible storage or its task output, not a local-only Windows path. On resumption verify the real GitHub/live state before acting. Distinguish in_progress, blocked, published/live_verified, and indexing-pending. Never mark execution complete based on a timer or a draft.

The read-only audit compares actual production with the two planned writing slots and the cover queue, reports an unexplained missing batch or failed publish, and suppresses duplicate alerts. It does not write or merge content itself. The operation remains incomplete if all schedules are cloud-hosted but any required publishing access has never been tested.
