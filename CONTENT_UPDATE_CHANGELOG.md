# Opercruit Global — Content Update

This content update is designed for the `fawwadkhan15/Opercruit` main branch as inspected on 20 December 2026.

## What changed

- Expanded RPO, BPO and technology service copy, covering cross-industry staffing, outsourcing, website and app development, software integrations, and AI automation.
- Added a `/technology` service page using the **existing** service layout and 3D visual component.
- Refreshed home, about, industries, contact, navigation, footer and SEO copy.
- Added privacy, cookie and website terms **draft** pages; they require verification and legal review before publication.
- Expanded industry listings to 17 sectors; these are capability categories, not claims of past placements.
- Replaced sample testimonials and performance claims with company principles and on-page service counts.
- Reframed illustrative timeline as an aspirational roadmap.

## Protected files

`Scene.jsx`, `Visuals3D.jsx`, `UI.jsx`, `Backdrop.jsx`, `Cursor.jsx`, all CSS, all `src/lib` files, `package.json`, Vite and deployment configs were not modified by the patch. Existing graphics, fonts and images are preserved.

## Before production

1. Review whether each technology service is deliverable by the current team.
2. Supply a **real** contact email/API endpoint in `src/data.js`: placeholders are untouched.
3. Review legal privacy/cookie/terms content separately, if adding those pages.
4. Run `npm install && npm run build` then compare original vs updated pages at desktop and mobile widths.
5. If 3D performance is a concern, review the extra reuse of the existing `BpoVisual` in the Technology service page.

## Quick verification

Run `git diff -- src/components/Scene.jsx src/components/Visuals3D.jsx src/components/UI.jsx src/styles.css src/lib` and confirm **no changes**.
