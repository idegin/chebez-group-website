"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  PiCheckCircleBold,
  PiPaperPlaneTiltBold,
  PiWarningCircleBold,
} from "react-icons/pi";

import { submitEnquiry, type ContactState } from "@/app/contact/actions";
import { COMPANIES } from "@/lib/site";
import { cn } from "@/lib/cn";

const INITIAL: ContactState = { status: "idle" };

const field =
  "w-full rounded-input border bg-surface px-4 py-3 font-sans text-small text-navy-900 transition-colors placeholder:text-ink-subtle focus:border-brand-600 focus:outline-none";
const label = "font-ui text-caption font-semibold text-navy-900";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-14 items-center justify-center gap-2 rounded-button bg-brand-500 px-8 font-ui text-small font-semibold tracking-button text-on-brand shadow-brand transition-all duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-brand-400 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send Enquiry"}
      <PiPaperPlaneTiltBold aria-hidden="true" className="size-4" />
    </button>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className="flex items-center gap-1.5 text-caption text-error-700">
      <PiWarningCircleBold aria-hidden="true" className="size-4 shrink-0" />
      {message}
    </p>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(submitEnquiry, INITIAL);

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex flex-col items-center rounded-section border border-brand-200 bg-brand-50 px-8 py-16 text-center"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-500 text-on-brand">
          <PiCheckCircleBold aria-hidden="true" className="size-7" />
        </span>
        <h3 className="mt-6 font-ui text-h4 font-bold text-navy-900">
          Enquiry sent.
        </h3>
        <p className="mt-3 max-w-md text-body text-ink-muted">{state.message}</p>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const values = state.values ?? {};

  return (
    <form
      action={action}
      noValidate
      className="rounded-section border border-neutral-200 bg-surface p-8 lg:p-10"
    >
      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="mb-8 flex items-start gap-2.5 rounded-card border border-error-200 bg-error-50 p-4 text-small text-error-800"
        >
          <PiWarningCircleBold
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0"
          />
          {state.message}
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={label}>
            Name <span className="text-error-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            defaultValue={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(
              field,
              errors.name ? "border-error-500" : "border-neutral-300",
            )}
            placeholder="Your full name"
          />
          <FieldError id="name-error" message={errors.name} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={label}>
            Email <span className="text-error-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(
              field,
              errors.email ? "border-error-500" : "border-neutral-300",
            )}
            placeholder="you@company.com"
          />
          <FieldError id="email-error" message={errors.email} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="phone" className={label}>
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={values.phone}
            className={cn(field, "border-neutral-300")}
            placeholder="0905 500 8884"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="company" className={label}>
            Company
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            defaultValue={values.company}
            className={cn(field, "border-neutral-300")}
            placeholder="Your organisation"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="interest" className={label}>
            Company of interest
          </label>
          <select
            id="interest"
            name="interest"
            defaultValue={values.interest ?? ""}
            className={cn(field, "border-neutral-300")}
          >
            <option value="">Not sure — point me the right way</option>
            {COMPANIES.map((company) => (
              <option key={company.slug} value={company.shortName}>
                {company.shortName}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="subject" className={label}>
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            defaultValue={values.subject}
            className={cn(field, "border-neutral-300")}
            placeholder="Bulk supply enquiry"
          />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label htmlFor="message" className={label}>
            Message <span className="text-error-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            defaultValue={values.message}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={cn(
              field,
              "resize-y",
              errors.message ? "border-error-500" : "border-neutral-300",
            )}
            placeholder="Tell us what you need — quantities, timelines, location."
          />
          <FieldError id="message-error" message={errors.message} />
        </div>
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] opacity-0">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <SubmitButton />
        <p className="text-caption text-ink-muted">
          We reply to every enquiry. No lists, no spam.
        </p>
      </div>
    </form>
  );
}
