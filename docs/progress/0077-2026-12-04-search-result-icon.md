# 0077: Site icon for Google results (2026-12-04)

**Problem.** In Google's mobile results bizqwik.com showed the generic globe, not the Bizqwik mark. The only icons were 16x16 and 32x32 PNGs and there was no `/favicon.ico`. Google's favicon rules: square, at least 48x48 and a multiple of 48 px (or an SVG/ICO that meets it), reachable by Googlebot.

**Change.** Same artwork (from `apple-touch-icon.png`), new sizes: `public/favicon-48.png`, `public/favicon-96.png`, and `src/app/favicon.ico` (16/32/48). Declared first in `layout.tsx` `icons`. The tab icon looks the same.

**Expect.** Google refreshes site icons on its own schedule: usually days, sometimes a few weeks. No way to force it. Cannot be verified from here until Google re-crawls.
