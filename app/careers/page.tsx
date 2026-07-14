import type { Metadata } from "next";
import Link from "next/link";
import {
  PiArrowUpRightBold,
  PiBriefcaseBold,
  PiGraduationCapBold,
  PiHandshakeBold,
  PiMapPinBold,
  PiSealCheckBold,
  PiTrendUpBold,
  PiUsersThreeBold,
} from "react-icons/pi";

import { CtaBanner } from "@/components/sections/CtaBanner";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { IMAGES } from "@/lib/images";
import { formatDate, getJobs } from "@/lib/content";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Work at Chebez Group — across manufacturing, industrial supply, real estate and natural foods, from our base in Abuja.",
  alternates: { canonical: "/careers" },
};

const REASONS = [
  {
    title: "Real ownership",
    description:
      "Three companies, small teams. What you build is visible, and it carries your name on it.",
    icon: PiBriefcaseBold,
  },
  {
    title: "Room to grow",
    description:
      "A group that spans manufacturing, property and food is a group where you can change direction without changing employer.",
    icon: PiTrendUpBold,
  },
  {
    title: "Standards worth holding",
    description:
      "We do not ship work we would not put our name on. If that is how you work already, you will fit.",
    icon: PiSealCheckBold,
  },
  {
    title: "People first",
    description:
      "Our teams sit at the centre of how decisions get made — not at the end of them.",
    icon: PiUsersThreeBold,
  },
];

const PROCESS = [
  {
    title: "Apply",
    description:
      "Send your CV and a short note on why the role fits. No cover-letter theatre required.",
  },
  {
    title: "First conversation",
    description:
      "A call to understand what you have actually done and what you want to do next.",
  },
  {
    title: "Meet the team",
    description:
      "You meet the people you would work with, and they answer your questions honestly.",
  },
  {
    title: "Offer",
    description:
      "If it is a fit both ways, we move quickly and tell you where you stand.",
  },
];

export default async function CareersPage() {
  const jobs = await getJobs();

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build something that lasts longer than you do."
        description="Chebez Group hires people who would rather own a hard problem than be handed an easy one."
        crumbs={[{ label: "Careers" }]}
        image={IMAGES.heroCareers}
      >
        <Button href="#open-roles" size="lg" className="mt-9">
          See Open Roles
        </Button>
      </PageHero>

      <section aria-labelledby="why-title" className="section bg-canvas">
        <div className="shell">
          <p className="eyebrow text-brand-800">Why Work With Us</p>
          <h2 id="why-title" className="mt-4 max-w-3xl text-h2 text-navy-900">
            Life at Chebez.
          </h2>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {REASONS.map((reason) => (
              <li
                key={reason.title}
                className="group flex gap-5 rounded-card border border-neutral-200 bg-surface p-8 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-on-brand">
                  <reason.icon aria-hidden="true" className="size-6" />
                </span>

                <span>
                  <span className="block font-ui text-h6 font-bold text-navy-900">
                    {reason.title}
                  </span>
                  <span className="mt-2 block text-small text-ink-muted">
                    {reason.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="open-roles"
        aria-labelledby="roles-title"
        className="section bg-surface"
      >
        <div className="shell">
          <p className="eyebrow text-brand-800">Open Roles</p>
          <h2 id="roles-title" className="mt-4 text-h2 text-navy-900">
            {jobs.length > 0
              ? `${jobs.length} role${jobs.length === 1 ? "" : "s"} open right now.`
              : "Where we are hiring."}
          </h2>

          <div className="mt-12">
            {jobs.length > 0 ? (
              <ul className="flex flex-col gap-4">
                {jobs.map((job) => (
                  <li key={job.slug}>
                    <Link
                      href={`/careers/${job.slug}`}
                      className="group grid gap-5 rounded-card border border-neutral-200 bg-surface p-8 transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg lg:grid-cols-12 lg:items-center"
                    >
                      <span className="lg:col-span-6">
                        <span className="font-ui text-tiny tracking-eyebrow text-brand-700 uppercase">
                          {job.department} · {job.company}
                        </span>
                        <h3 className="mt-2 font-ui text-h5 font-bold text-navy-900">
                          {job.title}
                        </h3>
                        <span className="mt-2 block text-small text-ink-muted">
                          {job.description}
                        </span>
                      </span>

                      <span className="flex flex-wrap gap-2 lg:col-span-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-caption text-ink-muted">
                          <PiMapPinBold
                            aria-hidden="true"
                            className="size-3.5"
                          />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-caption text-ink-muted">
                          <PiBriefcaseBold
                            aria-hidden="true"
                            className="size-3.5"
                          />
                          {job.type}
                        </span>
                      </span>

                      <span className="flex lg:col-span-2 lg:justify-end">
                        <span className="inline-flex items-center gap-2 font-ui text-small font-semibold text-navy-900 transition-colors group-hover:text-brand-700">
                          View role
                          <PiArrowUpRightBold
                            aria-hidden="true"
                            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="No open roles at the moment."
                description="We still want to hear from people who are good at what they do. Send your CV and tell us what you would want to own."
                actionLabel="Send a Speculative Application"
                actionHref={`mailto:${CONTACT.email}?subject=Speculative%20application`}
              />
            )}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="process-title"
        className="section relative isolate overflow-hidden bg-navy-900"
      >
        <div className="shell">
          <p className="eyebrow text-brand-400">Application Process</p>
          <h2 id="process-title" className="mt-4 max-w-3xl text-h2 text-white">
            Four steps, no black hole.
          </h2>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, index) => (
              <li
                key={step.title}
                className="flex flex-col gap-4 rounded-card border border-white/10 bg-white/3 p-8 backdrop-blur-md transition-colors duration-300 hover:border-brand-500/40 hover:bg-white/6"
              >
                <span className="font-display text-h2 leading-none text-brand-400">
                  0{index + 1}
                </span>
                <h3 className="font-ui text-h6 font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-small text-white/70">{step.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-5 rounded-section border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <PiGraduationCapBold
                aria-hidden="true"
                className="mt-1 size-6 shrink-0 text-brand-400"
              />
              <div>
                <h3 className="font-ui text-h6 font-bold text-white">
                  Graduates and early careers
                </h3>
                <p className="mt-1 text-small text-white/70">
                  If you are starting out, say so. We would rather train someone
                  who wants it than hire someone who does not.
                </p>
              </div>
            </div>

            <Button
              href={`mailto:${CONTACT.email}?subject=Graduate%20application`}
              size="lg"
              className="shrink-0"
            >
              <PiHandshakeBold aria-hidden="true" className="size-4" />
              Get in Touch
            </Button>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
