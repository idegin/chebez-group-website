import { PiEnvelopeSimpleBold, PiMapPinBold, PiPhoneBold } from "react-icons/pi";

import { CONTACT, SITE, SOCIALS } from "@/lib/site";

export function TopBar() {
  return (
    <div className="hidden bg-navy-950 text-white/70 lg:block">
      <div className="shell flex h-11 items-center justify-between gap-6 text-caption">
        <div className="flex items-center gap-6">
          <a
            href={`tel:${CONTACT.phones[0]}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-400"
          >
            <PiPhoneBold className="size-4 text-brand-500" aria-hidden="true" />
            {CONTACT.phones[0]}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-brand-400"
          >
            <PiEnvelopeSimpleBold
              className="size-4 text-brand-500"
              aria-hidden="true"
            />
            {CONTACT.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <PiMapPinBold className="size-4 text-brand-500" aria-hidden="true" />
            {CONTACT.headOffice.street}, {CONTACT.headOffice.area},{" "}
            {CONTACT.headOffice.city}
          </span>
        </div>

        <ul className="flex items-center gap-1">
          {SOCIALS.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${SITE.name} on ${social.name}`}
                className="inline-flex size-8 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-brand-400"
              >
                <social.icon className="size-4" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
