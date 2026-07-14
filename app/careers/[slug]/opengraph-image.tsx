import { getJob, getJobs } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Chebez Group role";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((job) => ({ slug: job.slug }));
}

export default async function JobOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getJob(slug);

  if (!job) {
    return renderOgImage({ eyebrow: "Careers", title: "Chebez Group" });
  }

  return renderOgImage({
    eyebrow: `We are hiring · ${job.department}`,
    title: job.title,
    meta: [job.company, job.location, job.type],
  });
}
