# 0074: Two search landing pages (2026-12-04)

**Why.** `docs/SEO-KEYWORDS.md`: Egypt-modified terms are open, head terms are not. These two pages target "pilates studio software Egypt" and "gym management software Egypt".

**What.**
- `/pilates-studio-software` and `/gym-management-software-egypt`, plain server HTML (hero, six feature boxes, plan fit, five FAQs, call/email card). Same paper, boxes, buttons and fonts as home; no new colours, no animation.
- Copy in `src/content/landing.ts`. Every line is a fact already in features/apps/plans/faq. Prices are read from `plans.ts`, never typed. Left out on purpose until confirmed in the product: coach session swap, wallet top-up.
- Title, description, canonical and share data per page; FAQPage and BreadcrumbList JSON-LD (`pageJsonLd` in `lib/seo.ts`).
- Added to the sitemap (priority 0.9). `scripts/check-content.ts` now also scans this copy for forbidden claims.

**Checked.** tsc, oxlint, check:content, check:motion, next build pass. Screenshots at 1440 and 390 wide look right. Both pages are `noindex` like the rest until launch.

**Not done.** No link to these pages from home or the support footer (would change a visible design; the pages are only in the sitemap and link to each other). Needs the owner's OK.
