import type { MetadataRoute } from "next";
import { apps } from "../../content/apps";

const base = "https://oddbatch.app";

// Pages that sit outside the shelf but are still public.
const extraPaths = [
  "/privacy",
  "/fourfold/privacy",
  "/wheresmunki/privacy",
  "/wheresmunki/support",
  "/munkikitchen/privacy",
  "/munkikitchen/support",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const appPaths = apps
    .filter((app) => !app.direct)
    .map((app) => `/apps/${app.slug}`);

  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...appPaths.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...extraPaths.map((path) => ({
      url: `${base}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
