# 0079: Five more landing pages, English and Arabic (2026-12-04)

Why: a live check from Egypt (Google, 2026-12-04) showed Bizqwik first for "pilates studio software egypt" but outside the first two pages for "gym management software egypt" and not on page one for "برنامج ادارة جيم". The gym results are held by Egyptian specialists with Arabic pages and guides, so one gym page is not enough.

New pages (each in /xx and /ar/xx, hreflang pairs, in the sitemap, linked from every landing footer and the site footers):
- /yoga-studio-software-egypt: yoga studios (class schedule, class packs, freeze).
- /gym-check-in-system-egypt: QR check-in and staff attendance.
- /accept-instapay-gym-studio-egypt: InstaPay, cash, card, wallet; receipt approval; refunds; wallet top-up and loyalty points.
- /gym-membership-software-egypt: plans, renew, freeze, refund; WhatsApp/SMS and Extra location as add-ons.
- /how-to-choose-gym-software-egypt: buyer's guide, six checks, no competitor claims.

Facts only from features.ts, apps.ts, addons.ts, plans.ts. Wallet top-up and loyalty points are in apps.ts (client app), so they are used now.
Routes: src/app/[slug] and src/app/ar/[slug] (dynamicParams false, only the new slugs); the first two pages keep their own folders.
Note: one `next build` run printed a fatal Next.js security-advisory error and the next run passed; the advisory check can fail a build intermittently until Next.js is upgraded (owner's decision).
