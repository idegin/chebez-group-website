import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PiArrowLeftBold,
  PiBriefcaseBold,
  PiBuildingsBold,
  PiCalendarBlankBold,
  PiMapPinBold,
} from "react-icons/pi";

import { MdxContent } from "@/components/mdx/MdxContent";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { ShareBar } from "@/components/ui/ShareBar";
import { formatDate, getJob, getJobs } from "@/lib/content";
import { CONTACT, SITE } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((job) => ({ slug: job.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJob(slug);

  if (!job) return {};

  return {
    title: job.title,
    description: job.description,
    alternates: { canonical: `/careers/${job.slug}` },
  };
}

export default async function JobPage({ params }: Params) {
  const { slug } = await params;
  const job = await getJob(slug);

  if (!job) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.posted,
    ...(job.closes ? { validThrough: job.closes } : {}),
    employmentType: job.type.toUpperCase().replace(/[\s-]/g, "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: job.company,
      sameAs: SITE.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: job.location,
        addressLocality: "Abuja",
        addressCountry: "NG",
      },
    },
  };

  const facts = [
    { icon: PiBuildingsBold, label: "Company", value: job.company },
    { icon: PiBriefcaseBold, label: "Department", value: job.department },
    { icon: PiMapPinBold, label: "Location", value: job.location },
    { icon: PiCalendarBlankBold, label: "Posted", value: formatDate(job.posted) },
  ];

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden bg-navy-950 text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-30"
          />

          <div className="shell relative py-14 lg:py-20">
            <Breadcrumb
              items={[
                { label: "Careers", href: "/careers" },
                { label: job.title },
              ]}
            />

            <p className="eyebrow mt-10 text-brand-400">
              {job.department} · {job.type}
            </p>

            <h1 className="mt-4 max-w-4xl text-h1 text-white">{job.title}</h1>

            <p className="mt-5 max-w-reading text-lead text-white/75">
              {job.description}
            </p>

            <Button
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Application — ${job.title}`)}`}
              size="lg"
              className="mt-9"
            >
              Apply for this Role
            </Button>
          </div>
        </header>

        <div className="section bg-canvas">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <MdxContent source={job.body} />

              <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-neutral-200 pt-8">
                <ShareBar
                  url={`${SITE.url}/careers/${job.slug}`}
                  title={`${job.title} at ${job.company}`}
                  label="Know someone?"
                />

                <Link
                  href="/careers"
                  className="group inline-flex items-center gap-2 font-ui text-small font-semibold text-navy-900 transition-colors hover:text-brand-700"
                >
                  <PiArrowLeftBold
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  All open roles
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-32 rounded-section border border-neutral-200 bg-surface p-8">
                <h2 className="eyebrow text-ink-muted">Role details</h2>

                <dl className="mt-6 flex flex-col gap-5">
                  {facts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-[auto_1fr] gap-x-3">
                      <dt className="col-span-2 flex items-center gap-3 text-caption text-ink-muted">
                        <fact.icon
                          aria-hidden="true"
                          className="size-4 shrink-0 text-brand-700"
                        />
                        {fact.label}
                      </dt>
                      <dd className="col-start-2 font-ui text-small font-semibold text-navy-900">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <Button
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Application — ${job.title}`)}`}
                  size="lg"
                  className="mt-8 w-full"
                >
                  Apply Now
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
