# 0067 Bricolage Grotesque for the big titles (2026-12-01)

Added Bricolage Grotesque (SIL OFL, licence next to the file) as the display font for the big titles: the hero headline, the statement headline, the Plans and FAQ headlines (and Add-ons, hidden for now) and the closing statement.
- Self-hosted like the other fonts: `src/assets/fonts/bricolage-grotesque-latin-opsz-normal.woff2` (variable weight 200-800 plus optical size, 77 KB), loaded in `src/app/fonts.ts`, token `--font-display` (falls back to Urbanist), utility `font-display`.
- Letter-spacing on those titles went from -0.035em to -0.012em: Bricolage is already tightly spaced at large sizes and letters touched at the old value.
- Everything else stays Urbanist (nav, body, card titles, buttons, the apps in the phones). Easy to remove: delete `font-display` from the six headings.

## Re-applied (2026-12-04)
Re-applied on request, and extended to the feature-row titles, the four benefit-card titles and the booking page title. Still Urbanist: nav, body, buttons, plan names, the apps in the phones.
