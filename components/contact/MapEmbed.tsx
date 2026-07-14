"use client";

import { useState } from "react";
import { PiArrowSquareOutBold, PiMapPinBold } from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { CONTACT } from "@/lib/site";

const EMBED_SRC =
  "https://www.google.com/maps?q=Plot+C-83+Murtala+Mohammed+Expressway+Dawaki+Abuja&output=embed";

export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title="Map showing the Chebez Group head office in Dawaki, Abuja"
        src={EMBED_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-96 w-full border-0"
      />
    );
  }

  return (
    <div className="relative isolate flex h-96 flex-col items-center justify-center overflow-hidden bg-navy-950 px-6 text-center">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-navy-700)_1px,transparent_0)] bg-size-[32px_32px] opacity-40"
      />
      <ArcMark
        strokeWidth={24}
        topClassName="stroke-white/5"
        bottomClassName="stroke-brand-500/12"
        className="pointer-events-none absolute -right-20 -bottom-24 -z-10 size-80"
      />

      <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
        <PiMapPinBold aria-hidden="true" className="size-7" />
      </span>

      <p className="mt-6 font-ui text-h6 font-bold text-white">
        {CONTACT.headOffice.full}
      </p>

      <p className="mt-3 max-w-md text-caption text-white/60">
        The map is loaded from Google, which sets its own cookies. We do not load
        it until you ask us to.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="inline-flex h-12 items-center justify-center rounded-button bg-brand-500 px-6 font-ui text-small font-semibold tracking-button text-on-brand shadow-brand transition-all duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-brand-400 active:translate-y-0"
        >
          Load the map
        </button>

        <a
          href={CONTACT.mapUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-button border border-white/25 px-6 font-ui text-small font-semibold tracking-button text-white transition-colors hover:border-white/40 hover:bg-white/10"
        >
          Open in Google Maps
          <PiArrowSquareOutBold aria-hidden="true" className="size-4" />
        </a>
      </div>
    </div>
  );
}
