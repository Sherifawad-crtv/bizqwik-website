# 0068 Clay texture on the hero's flying pieces (2026-12-01)

The manual-process pieces that fly into the phone (sticky note, receipt, polaroid, calendar strip, calculator, ledger, clipboard, class card, spreadsheet) now look like modelling clay:
- A clay layer over each face (`ClayLayer` in `src/components/hero/Chaos.tsx`): an SVG turbulence run through a diffuse light gives a hand-pressed, bumpy surface, plus a fine grain, blended soft-light so each piece keeps its colour; inset highlight on the top edges and a darker belly give it volume.
- Puffier corners (12-24px instead of 2-9px), matching the soft clay illustrations in the benefit cards.
- Texture is pure CSS/SVG (no image files). The morph into the Bizqwik components is unchanged: the clay layer lives inside the face that fades out, and the app components they become stay clean.
To remove: delete `<ClayLayer />` in the two places in `Chaos`.
