# 0076: Arabic landing pages, hreflang, footer links (2026-12-04)

Requested by the owner ("proceed even if there are visible changes, I will audit later"). Visible changes to review:

**New pages.** `/ar/pilates-studio-software` and `/ar/gym-management-software-egypt`: Arabic twins of the two English landing pages, right to left (`lang="ar" dir="rtl"` on the page's main element; the root layout stays `lang="en"`). Copy in `src/content/landing-ar.ts`, plain Modern Standard Arabic, same facts as the English pages, Western digits, plan names kept in Latin. Cairo (Arabic subset, SIL OFL) added in `src/assets/fonts` and loaded only by these pages. Headings use no negative tracking (it breaks Arabic joins). Needs a native read before anyone relies on the wording.

**Language linking.** Every landing page (en and ar) now emits `hreflang` for en, ar and x-default plus a self canonical (`landingAlternates` in `lib/seo.ts`); each footer has an "English" / "العربية" switch. Arabic pages are in the sitemap; FAQ JSON-LD carries `inLanguage`.

**Footer links (visible).** Home closing card footer: Pilates studio software, Gym management software (after Support, Privacy). Support shell footer: the same two links. Landing page footers: link to the other page and to the other language.

**Copy fix.** English "QR check-in" line said attendance shows "who was on time or late"; that is staff attendance, not member check-in. Now: "Members check in with a QR code, and the front desk can check them in and book them into classes."

**Limits.** Root layout is a single `lang="en"`, so the Arabic pages declare language on their own element only; a separate root layout for `/ar` would be the stricter fix. The Arabic home page and the rest of the site are not translated.
