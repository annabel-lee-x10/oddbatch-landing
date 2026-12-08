// Seasonal themes. Each one only overrides colour tokens (see globals.css,
// html[data-season="..."]). With none active, the default look is unchanged.
// Dates are inclusive, YYYY-MM-DD. ?season=<slug> previews one; ?season= turns all off.
export type Season = { slug: string; start: string; end: string };

export const seasons: Season[] = [
  { slug: "holidays", start: "2026-12-15", end: "2027-01-02" },
];
