# 0075: Launch and one main address, www (2026-12-04)

**Launch.** `SITE_INDEXABLE=true` added in Vercel (Production only) and redeployed. Production tracks branch `claude/nice-faraday-4v6b7t`. Live check: `robots.txt` open (only `/foundation` blocked), sitemap lists 10 pages, pages serve `index, follow`.

**Problem found at launch.** Vercel redirects `bizqwik.com` to `www.bizqwik.com` (308), but canonicals, sitemap, Open Graph and JSON-LD all named the bare domain, a redirecting address.

**Fix.** `siteUrl` default in `src/lib/seo.ts` is now `https://www.bizqwik.com`, so every canonical, sitemap URL, og:url and JSON-LD id matches the address visitors and Google actually reach. No redirect or domain setting was changed. `NEXT_PUBLIC_SITE_URL` is not set in Vercel, so the default applies.

**Search Console.** Domain property `bizqwik.com` created (covers www and bare). Verification TXT record not yet saved in GoDaddy DNS (owner to click Save), then Verify, then submit `https://www.bizqwik.com/sitemap.xml`.

**Search Console verification.** The DNS TXT route was blocked, so the URL-prefix property `https://www.bizqwik.com/` is verified with Google's HTML file, `public/google2300e4135df07fca.html`. Keep the file: removing it un-verifies the property.

**Two small metadata fixes.** (1) `/about` title was "About Bizqwik | Bizqwik" (brand twice); now "About us | Bizqwik". The on-page heading is unchanged. (2) `/foundation` was both blocked in `robots.txt` and `noindex`; a robots block stops crawlers reading the `noindex`, so the block is removed and the `noindex` stays. Nothing visible changes.
