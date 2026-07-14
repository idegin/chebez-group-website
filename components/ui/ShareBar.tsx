"use client";

import { useEffect, useState } from "react";
import {
  PiCheckBold,
  PiFacebookLogoBold,
  PiLinkBold,
  PiLinkedinLogoBold,
  PiShareNetworkBold,
  PiWhatsappLogoBold,
  PiXLogoBold,
} from "react-icons/pi";

type ShareBarProps = {
  url: string;
  title: string;
  label?: string;
};

const button =
  "inline-flex size-11 items-center justify-center rounded-full border border-neutral-300 text-navy-900 transition-all duration-200 ease-out-soft hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700";

export function ShareBar({ url, title, label = "Share this" }: ShareBarProps) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && "share" in navigator);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const targets = [
    {
      name: "X",
      icon: PiXLogoBold,
      href: `https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      name: "LinkedIn",
      icon: PiLinkedinLogoBold,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      name: "WhatsApp",
      icon: PiWhatsappLogoBold,
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      name: "Facebook",
      icon: PiFacebookLogoBold,
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      // The visitor dismissed the share sheet. Nothing to do.
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <p className="eyebrow text-ink-muted">{label}</p>

      <ul className="flex flex-wrap items-center gap-2">
        {targets.map((target) => (
          <li key={target.name}>
            <a
              href={target.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Share on ${target.name}`}
              className={button}
            >
              <target.icon aria-hidden="true" className="size-4" />
            </a>
          </li>
        ))}

        <li>
          <button
            type="button"
            onClick={copyLink}
            aria-label={copied ? "Link copied" : "Copy link"}
            className={button}
          >
            {copied ? (
              <PiCheckBold aria-hidden="true" className="size-4 text-brand-700" />
            ) : (
              <PiLinkBold aria-hidden="true" className="size-4" />
            )}
          </button>
        </li>

        {canShare && (
          <li>
            <button
              type="button"
              onClick={nativeShare}
              aria-label="Share"
              className={button}
            >
              <PiShareNetworkBold aria-hidden="true" className="size-4" />
            </button>
          </li>
        )}
      </ul>

      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
