# 0073: Per-page share metadata (2026-12-04)

**Problem.** `layout.tsx` set `openGraph.url: "/"` plus the home title and description. Pages without their own `openGraph` (About, Contact, Privacy, Refund, Delivery, Support, /book) inherited it, so their `og:url`, `og:title`, `og:description` and Twitter card all described the home page.

**Change (metadata only, nothing visual).**
- `src/lib/seo.ts`: new `pageSocial(title, description, path)` returning `openGraph` + `twitter` for one page.
- Every page now spreads `pageSocial(...)` in its `metadata`; home uses `seo.title` / `seo.description`.
- `layout.tsx`: removed `url: "/"` from the site-wide `openGraph`.

**Checked.** tsc, oxlint, check:content, check:motion pass. In the built HTML, `og:url` is `https://bizqwik.com/about`, `/book`, `/support`, and `https://bizqwik.com` on home. `next build` printed a security notice from the tool and exited non-zero after generating the pages; not a code error, ignored (see HANDOFF).

**Not done on purpose.** `/foundation` is both `Disallow`ed in robots and `noindex`; left as is until asked.
