"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  PiArrowUpRightBold,
  PiCaretDownBold,
  PiListBold,
  PiPhoneBold,
  PiXBold,
} from "react-icons/pi";

import { ArcMark } from "@/components/brand/ArcMark";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { TopBar } from "@/components/layout/TopBar";
import { COMPANIES, CONTACT, NAV } from "@/lib/site";
import { cn } from "@/lib/cn";

const ACCENT_DOT: Record<string, string> = {
  brand: "bg-brand-500",
  navy: "bg-navy-700",
  lime: "bg-lime-500",
};

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [companiesOpen, setCompaniesOpen] = useState(false);
  const companiesRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCompaniesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setCompaniesOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!companiesRef.current?.contains(event.target as Node)) {
        setCompaniesOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      <TopBar />

      <div
        className={cn(
          "border-b transition-all duration-300 ease-out-soft",
          scrolled
            ? "border-neutral-200 bg-surface/85 shadow-sm backdrop-blur-lg"
            : "border-transparent bg-surface",
        )}
      >
        <div className="shell flex h-18 items-center justify-between gap-6 lg:h-22">
          <Logo priority />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => {
                if (item.label !== "Companies") {
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "relative inline-flex h-10 items-center rounded-button px-3.5 font-ui text-caption font-semibold transition-colors",
                          isActive(item.href)
                            ? "text-brand-700"
                            : "text-navy-900/75 hover:text-navy-900",
                        )}
                      >
                        {item.label}
                        {isActive(item.href) && (
                          <span className="absolute inset-x-3.5 -bottom-px h-0.5 rounded-full bg-brand-500" />
                        )}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={item.href} ref={companiesRef} className="relative">
                    <button
                      type="button"
                      aria-expanded={companiesOpen}
                      aria-controls="companies-menu"
                      onClick={() => setCompaniesOpen((open) => !open)}
                      className={cn(
                        "inline-flex h-10 items-center gap-1.5 rounded-button px-3.5 font-ui text-caption font-semibold transition-colors",
                        isActive(item.href) || companiesOpen
                          ? "text-brand-700"
                          : "text-navy-900/75 hover:text-navy-900",
                      )}
                    >
                      {item.label}
                      <PiCaretDownBold
                        aria-hidden="true"
                        className={cn(
                          "size-3 transition-transform duration-300",
                          companiesOpen && "rotate-180",
                        )}
                      />
                    </button>

                    {companiesOpen && (
                      <div
                        id="companies-menu"
                        className="animate-fade-up absolute top-full left-1/2 mt-3 w-[min(46rem,90vw)] -translate-x-1/2 overflow-hidden rounded-card border border-neutral-200 bg-surface shadow-lg"
                      >
                        <div className="grid gap-1 p-3 sm:grid-cols-3">
                          {COMPANIES.map((company) => (
                            <Link
                              key={company.slug}
                              href={company.href}
                              className="group flex flex-col gap-2 rounded-[18px] p-4 transition-colors hover:bg-neutral-50"
                            >
                              <span className="flex items-center gap-2">
                                <span
                                  className={cn(
                                    "size-2 shrink-0 rounded-full",
                                    ACCENT_DOT[company.accent],
                                  )}
                                />
                                <span className="font-ui text-small font-bold text-navy-900">
                                  {company.shortName}
                                </span>
                              </span>
                              <span className="text-tiny text-ink-subtle uppercase">
                                {company.industry}
                              </span>
                              <span className="text-caption text-ink-muted">
                                {company.offerings.join(" · ")}
                              </span>
                              <span className="mt-auto inline-flex items-center gap-1 pt-2 font-ui text-caption font-semibold text-brand-700">
                                Explore
                                <PiArrowUpRightBold
                                  aria-hidden="true"
                                  className="size-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                              </span>
                            </Link>
                          ))}
                        </div>

                        <div className="flex items-center justify-between gap-4 border-t border-neutral-200 bg-neutral-50 px-6 py-3">
                          <p className="text-caption text-ink-muted">
                            One group. Three companies. Six industries.
                          </p>
                          <Link
                            href="/companies"
                            className="font-ui text-caption font-semibold text-navy-900 hover:text-brand-700"
                          >
                            View all companies →
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <Button href="/companies" variant="ghost" size="sm">
              Explore Our Companies
            </Button>
            <Button href="/contact" size="sm">
              Contact Us
            </Button>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={`tel:${CONTACT.phones[0]}`}
              aria-label="Call Chebez Group"
              className="inline-flex size-11 items-center justify-center rounded-button text-navy-900 transition-colors hover:bg-neutral-100"
            >
              <PiPhoneBold className="size-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
              className="inline-flex size-11 items-center justify-center rounded-button border border-neutral-200 text-navy-900 transition-colors hover:bg-neutral-100"
            >
              {mobileOpen ? (
                <PiXBold className="size-5" aria-hidden="true" />
              ) : (
                <PiListBold className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="animate-fade-in fixed inset-x-0 top-18 bottom-0 z-40 overflow-x-hidden overflow-y-auto overscroll-contain border-t border-neutral-200 bg-surface xl:hidden"
        >
          <div className="shell relative flex min-h-full flex-col gap-8 py-8">
            <ArcMark
              className="pointer-events-none absolute -right-24 -bottom-16 size-72 opacity-[0.06]"
              topClassName="stroke-navy-900"
              bottomClassName="stroke-brand-500"
            />

            <nav aria-label="Mobile" className="relative">
              <ul className="flex flex-col">
                {NAV.map((item) => (
                  <li key={item.href} className="border-b border-neutral-200">
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 font-ui text-h5 font-semibold transition-colors",
                        isActive(item.href)
                          ? "text-brand-700"
                          : "text-navy-900 hover:text-brand-700",
                      )}
                    >
                      {item.label}
                      <PiArrowUpRightBold
                        aria-hidden="true"
                        className="size-4 text-ink-subtle"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="relative">
              <p className="eyebrow mb-3">Our Companies</p>
              <ul className="flex flex-col gap-2">
                {COMPANIES.map((company) => (
                  <li key={company.slug}>
                    <Link
                      href={company.href}
                      className="flex items-center gap-3 rounded-[18px] border border-neutral-200 p-4 transition-colors hover:border-brand-300 hover:bg-brand-50"
                    >
                      <span
                        className={cn(
                          "size-2.5 shrink-0 rounded-full",
                          ACCENT_DOT[company.accent],
                        )}
                      />
                      <span className="min-w-0">
                        <span className="block font-ui text-small font-bold text-navy-900">
                          {company.shortName}
                        </span>
                        <span className="block truncate text-caption text-ink-muted">
                          {company.industry}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-auto flex flex-col gap-3 pb-4">
              <Button href="/contact" size="lg" className="w-full">
                Contact Us
              </Button>
              <Button
                href="/companies"
                variant="secondary"
                size="lg"
                className="w-full"
              >
                Explore Our Companies
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
