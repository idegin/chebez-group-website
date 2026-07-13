import type { MetadataRoute } from "next";

import { COMPANIES, SITE } from "@/lib/site";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const ENTRIES: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },

  ...COMPANIES.map((company) => ({
    path: company.href,
    priority: 0.9,
    changeFrequency: "monthly" as const,
  })),

  { path: "/companies", priority: 0.9, changeFrequency: "monthly" },
  { path: "/products", priority: 0.8, changeFrequency: "monthly" },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/leadership", priority: 0.6, changeFrequency: "yearly" },
  { path: "/news", priority: 0.6, changeFrequency: "weekly" },
  { path: "/careers", priority: 0.5, changeFrequency: "weekly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ENTRIES.map(({ path, priority, changeFrequency }) => ({
    url: new URL(path, SITE.url).toString(),
    lastModified,
    changeFrequency,
    priority,
  }));
}
