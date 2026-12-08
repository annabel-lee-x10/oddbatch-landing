# CLAUDE.md for oddbatch

## What this is

A one-page landing site for a shelf of small independent apps.
Neutral curation. oddbatch does not own or represent any listed app.
Brand scope document: docs/scope-2026-08-31.md

## Hard rules

- Look: "release sheet" (chosen Dec 2026). A small label's release list, not an app-store grid.
  Bone ground #ece8df in light, #141210 in dark. Ink #111111 / #ece8df.
- Each shelf entry is a flat colour block (#e2541e orange, #2433e0 blue, then ink),
  on an uneven 12-column grid (7 + 5, then 5 + 7). No rounded cards, no shadows,
  no gradients, no emoji, no centred hero.
- Type: Archivo (via next/font/google, wdth axis) for headlines, app names and body copy;
  big headings are uppercase, weight 800, condensed. JetBrains Mono, self-hosted from
  public/fonts/, for labels, nav and small meta. No other typeface. No serif.
- Seasonal themes: the palette above is the permanent default. A season (content/seasons.ts,
  dates inclusive, visitor's local day) may only override colour tokens via
  html[data-season="<slug>"] in globals.css, and may show its own marquee band. Type, grid
  and layout never change per season. Preview any season with ?season=<slug>.
- Colour tokens live in src/app/globals.css. Text links use --accent (#b23c10 light,
  #f07a45 dark); the bright block colours are not for small text.
- No CSS framework. No Tailwind. Styles live in globals.css and the CSS modules.
- No UI or component library. No icon packages.
- No client components unless there is a proven need. ThemeToggle is the only one.
- Dependencies stay at next, react, react-dom. Adding one is a decision to raise with Root.
- The approved mockup is the Design canvas "Oddbatch landing - 3 directions", artboard C.

## Voice

Plain, unhurried, dry. No growth or marketing language.
Never write copy that implies oddbatch built the apps.
No em dashes, no exclamation marks, no emojis.

## Testing

v0 has no logic and therefore no tests, on purpose. From v1
(submission handling) onward, TDD applies: tests first, no exceptions.

## Adding shelf entries

content/apps.ts only. Descriptions under 90 characters.

## Growth path

v1: submission form route handler + Supabase ob_submissions table.
v2: ob_apps table, client-side filter, /a/[slug] pages, RSS.
See docs/scope-2026-08-31.md for full plan.
