import type { MetadataRoute } from "next";

import { getJobs, getNews } from "@/lib/content";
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
  { path: "/articles/ifeora-emeka", priority: 0.4, changeFrequency: "yearly" },
  { path: "/articles/idegin-technologies", priority: 0.4, changeFrequency: "yearly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const buildDate = new Date();

  const staticEntries = ENTRIES.map(({ path, priority, changeFrequency }) => ({
    url: new URL(path, SITE.url).toString(),
    lastModified: buildDate,
    changeFrequency,
    priority,
  }));

  const [posts, jobs] = await Promise.all([getNews(), getJobs()]);

  const newsEntries = posts.map((post) => ({
    url: new URL(`/news/${post.slug}`, SITE.url).toString(),
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  const jobEntries = jobs.map((job) => ({
    url: new URL(`/careers/${job.slug}`, SITE.url).toString(),
    lastModified: new Date(job.posted),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticEntries, ...newsEntries, ...jobEntries];
}
