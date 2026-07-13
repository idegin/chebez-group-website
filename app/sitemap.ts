import type { MetadataRoute } from "next";

import { COMPANIES, NAV, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = NAV.map((item) => ({
    url: `${SITE.url}${item.href === "/" ? "" : item.href}`,
    lastModified,
    changeFrequency: item.href === "/" ? ("weekly" as const) : ("monthly" as const),
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const companies = COMPANIES.map((company) => ({
    url: `${SITE.url}${company.href}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const extras = ["/leadership", "/privacy-policy", "/terms"].map((href) => ({
    url: `${SITE.url}${href}`,
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.4,
  }));

  return [...pages, ...companies, ...extras];
}
