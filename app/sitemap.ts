import type { MetadataRoute } from "next";
import { articles } from "./lib/insights";

// Built from the same articles list as the Writing page, so a new essay
// appears here as soon as it is added to app/lib/insights.ts.
const BASE = "https://pankaj.nordneuron.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/insights", "/about", "/labs/job-tailor", "/labs/visa-report"].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const essays = articles.map((a) => ({
    url: `${BASE}${a.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...essays];
}
