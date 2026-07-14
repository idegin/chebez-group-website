import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type NewsMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  author?: string;
  image?: string;
  imageAlt?: string;
};

export type JobMeta = {
  slug: string;
  title: string;
  description: string;
  department: string;
  location: string;
  type: string;
  company: string;
  posted: string;
  closes?: string;
};

export type Entry<T> = T & { body: string };

async function readCollection(collection: string) {
  const dir = path.join(CONTENT_DIR, collection);

  let files: string[];
  try {
    files = await fs.readdir(dir);
  } catch {
    return [];
  }

  const entries = await Promise.all(
    files
      .filter((file) => /\.mdx?$/.test(file) && !file.startsWith("_"))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(dir, file), "utf8");
        const { data, content } = matter(raw);
        return {
          slug: file.replace(/\.mdx?$/, ""),
          body: content,
          ...data,
        };
      }),
  );

  return entries;
}

export async function getNews(): Promise<Entry<NewsMeta>[]> {
  const entries = (await readCollection("news")) as Entry<NewsMeta>[];
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNewsPost(slug: string) {
  const posts = await getNews();
  return posts.find((post) => post.slug === slug);
}

export async function getJobs(): Promise<Entry<JobMeta>[]> {
  const entries = (await readCollection("careers")) as Entry<JobMeta>[];
  return entries.sort((a, b) => b.posted.localeCompare(a.posted));
}

export async function getJob(slug: string) {
  const jobs = await getJobs();
  return jobs.find((job) => job.slug === slug);
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
