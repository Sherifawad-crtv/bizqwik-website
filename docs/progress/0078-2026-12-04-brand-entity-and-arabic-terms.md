# 0078: Brand entity and Arabic search terms (2026-12-04)

Why: Google treats "bizqwik" as a misspelling of another brand. Google Suggest for "bizqwik" (hl=en, gl=eg) returned no suggestions at all, so there is no brand demand yet. Sites cannot force a spelling-correction change; it follows brand searches, mentions and profiles over time.

Suggest data (Egypt, 2026-12-04): "برنامج ادارة جيم" suggests "برنامج إدارة جيم مجاني"; "سيستم جيم" suggests "سيستم ادارة جيم" (colloquial "سيستم" is real demand). "برنامج استوديو بيلاتس" returned nothing. English "gym management software" suggestions are India/Pakistan/UK, none Egypt.

Changes:
- Home title carries the Arabic spelling: "Bizqwik (بيزكويك) | ...".
- Organization JSON-LD: alternateName "بيزكويك" and a disambiguatingDescription.
- Home FAQ first question "What is Bizqwik?" (visible and in FAQPage schema).
- Arabic gym page title and description use "سيستم إدارة جيم"; both Arabic page titles carry "بيزكويك".

Not done: sameAs (no real social profile URLs known; none invented). No search volumes (no Keyword Planner).

Fix: src/app/favicon.ico from 0077 failed `next build` ("PNG is not in RGBA format"). Regenerated from favicon-96.png as RGBA (16/32/48). Check whether the production deployment of 0077 failed and the last good deploy was still serving.
