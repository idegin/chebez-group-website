import Image from "next/image";
import Link from "next/link";
import {
  PiArrowUpRightBold,
  PiClockBold,
  PiEnvelopeSimpleBold,
  PiMapPinBold,
  PiPhoneBold,
} from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import {
  COMPANIES,
  CONTACT,
  FOOTER_LINKS,
  SITE,
  SOCIALS,
} from "@/lib/site";

const columns = [FOOTER_LINKS.company, FOOTER_LINKS.resources];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-white/70">
      <ArcMark
        strokeWidth={26}
        topClassName="stroke-white/5"
        bottomClassName="stroke-brand-500/10"
        className="pointer-events-none absolute -right-24 -bottom-32 -z-10 size-128 lg:size-160"
      />

      <div className="shell relative grid gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="flex flex-col items-start gap-6 lg:col-span-4">
          <Link
            href="/"
            aria-label={`${SITE.name} — home`}
            className="inline-flex items-center gap-3 rounded-button"
          >
            <Image
              src="/brand/chebez-group-icon-white.png"
              alt=""
              width={442}
              height={442}
              sizes="44px"
              className="h-11 w-11"
            />
            <span className="font-ui text-h5 leading-none font-extrabold tracking-tight text-white">
              Chebez <span className="text-brand-400">Group</span>
            </span>
          </Link>

          <p className="max-w-sm text-caption leading-relaxed">
            {SITE.shortDescription}
          </p>

          <ul className="flex items-center gap-2">
            {SOCIALS.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${SITE.name} on ${social.name}`}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 transition-colors hover:border-brand-500/50 hover:bg-brand-500/10 hover:text-brand-400"
                >
                  <social.icon className="size-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-3">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="eyebrow text-white">{column.title}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-caption transition-colors hover:text-brand-400"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="eyebrow text-white">Companies</h2>
            <ul className="mt-5 flex flex-col gap-3">
              {COMPANIES.map((company) => (
                <li key={company.slug}>
                  <Link
                    href={company.href}
                    className="group inline-flex items-center gap-1.5 text-caption transition-colors hover:text-brand-400"
                  >
                    {company.shortName}
                    <PiArrowUpRightBold
                      aria-hidden="true"
                      className="size-3 opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-white">Contact</h2>
          <ul className="mt-5 flex flex-col gap-4 text-caption">
            <li className="flex gap-3">
              <PiMapPinBold
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand-500"
              />
              <a
                href={CONTACT.mapUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-brand-400"
              >
                {CONTACT.headOffice.full}
              </a>
            </li>
            <li className="flex gap-3">
              <PiPhoneBold
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand-500"
              />
              <span className="flex flex-col gap-1">
                {CONTACT.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone}`}
                    className="transition-colors hover:text-brand-400"
                  >
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <PiEnvelopeSimpleBold
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand-500"
              />
              <a
                href={`mailto:${CONTACT.email}`}
                className="transition-colors hover:text-brand-400"
              >
                {CONTACT.email}
              </a>
            </li>
            <li className="flex gap-3">
              <PiClockBold
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand-500"
              />
              <span className="flex flex-col gap-1">
                {CONTACT.hours.map((entry) => (
                  <span key={entry.days}>
                    {entry.days}:{" "}
                    <span className="text-white/50">{entry.time}</span>
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col items-center justify-between gap-4 py-6 text-caption sm:flex-row">
          <p className="text-white/50">
            © {year} {SITE.legalName}. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {FOOTER_LINKS.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/50 transition-colors hover:text-brand-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
