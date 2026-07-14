"use server";

import { headers } from "next/headers";

import { sendMail } from "@/lib/mail";
import {
  renderAcknowledgement,
  renderEnquiry,
  type EnquiryFields,
} from "@/lib/mail-templates";
import { rateLimit } from "@/lib/rate-limit";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTHS: Record<keyof EnquiryFields, number> = {
  name: 120,
  email: 200,
  phone: 40,
  company: 160,
  interest: 80,
  subject: 200,
  message: 5000,
};

async function clientKey() {
  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    headerList.get("x-real-ip") ||
    "unknown";
  return `contact:${ip}`;
}

export async function submitEnquiry(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (key: string) =>
    ((formData.get(key) as string | null) ?? "").trim();

  // Bots fill hidden fields; humans cannot see this one. Report success so the
  // bot does not learn it was caught, but send nothing.
  if (read("website")) {
    return { status: "success", message: "Thank you — your enquiry is with us." };
  }

  const values: EnquiryFields = {
    name: read("name"),
    email: read("email"),
    phone: read("phone"),
    company: read("company"),
    interest: read("interest"),
    subject: read("subject"),
    message: read("message"),
  };

  const errors: Record<string, string> = {};

  if (!values.name) errors.name = "Tell us your name.";
  if (!values.email) {
    errors.email = "We need an email address to reply to.";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "That email address does not look right.";
  }
  if (!values.message) {
    errors.message = "Tell us what you need.";
  } else if (values.message.length < 10) {
    errors.message = "A little more detail will help us route this properly.";
  }

  for (const [key, limit] of Object.entries(MAX_LENGTHS)) {
    const field = key as keyof EnquiryFields;
    if (values[field].length > limit) {
      errors[field] = `That is longer than we can accept (${limit} characters).`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      errors,
      values,
    };
  }

  const limit = rateLimit(await clientKey());

  if (!limit.allowed) {
    const minutes = Math.max(1, Math.ceil(limit.retryAfterSeconds / 60));
    return {
      status: "error",
      message: `That is a lot of enquiries in a short time. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}, or call us directly.`,
      values,
    };
  }

  const result = await sendMail({
    subject: `Website enquiry — ${values.subject || values.interest || "General"}`,
    html: renderEnquiry(values),
    replyTo: { address: values.email, name: values.name },
  });

  if (!result.ok) {
    const message =
      result.reason === "unconfigured"
        ? "The enquiry form is not connected to email yet. Please call us or send an email directly — we will get straight back to you."
        : "We could not send that just now. Please try again, or call us directly.";

    return { status: "error", message, values };
  }

  // The acknowledgement is a courtesy. If it fails, the enquiry still landed,
  // so never fail the submission over it.
  const ack = await sendMail({
    to: { address: values.email, name: values.name },
    subject: `We have your enquiry — Chebez Group`,
    html: renderAcknowledgement(values),
  });

  if (!ack.ok) {
    console.warn(`[contact] Acknowledgement to ${values.email} failed: ${ack.reason}`);
  }

  return {
    status: "success",
    message: "Thank you — your enquiry is with us. We will reply shortly.",
  };
}
