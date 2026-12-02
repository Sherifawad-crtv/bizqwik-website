# 0071 Address: Heliopolis, Cairo only (2026-12-02)

The street line ("16 Hassan Mazhar") is removed everywhere. Every place that shows the address (support footer, Contact and Privacy text, the booking page, the support hub's map link, the page's structured data) now says "Heliopolis, Cairo, Egypt"; the map link searches that area; the `street` field is gone from `business` in `src/content/site.ts`.
Note: payment gateways often ask for a full street address on the Contact and About pages when they approve a merchant. If one asks, add the street back to `business` and the two lines in `src/content/support.ts`.
