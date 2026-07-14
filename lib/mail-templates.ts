import "server-only";

import { escapeHtml } from "@/lib/mail";
import { CONTACT, SITE } from "@/lib/site";

const NAVY = "#01233f";
const GREEN = "#00875c";
const MUTED = "#666666";
const LINE = "#e6e6e6";
const CANVAS = "#f8fafb";

function shell(title: string, inner: string) {
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:${CANVAS};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(title)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${CANVAS};padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border:1px solid ${LINE};border-radius:16px;overflow:hidden;">
        <tr><td style="padding:28px 32px;border-bottom:1px solid ${LINE};">
          <span style="font:800 18px/1 Helvetica,Arial,sans-serif;color:${NAVY};letter-spacing:-0.02em;">Chebez <span style="color:${GREEN};">Group</span></span>
        </td></tr>
        <tr><td style="padding:32px;">${inner}</td></tr>
        <tr><td style="padding:20px 32px;border-top:1px solid ${LINE};background:${CANVAS};">
          <p style="margin:0;font:400 12px/1.6 Helvetica,Arial,sans-serif;color:${MUTED};">
            ${escapeHtml(CONTACT.headOffice.full)}<br/>
            ${CONTACT.phones.map((p) => escapeHtml(p)).join(" &middot; ")} &middot; ${escapeHtml(CONTACT.email)}
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export type EnquiryFields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  subject: string;
  message: string;
};

const LABELS: Array<[keyof EnquiryFields, string]> = [
  ["name", "Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["company", "Company"],
  ["interest", "Company of interest"],
  ["subject", "Subject"],
];

/** Sent to the Chebez inbox. Reply-to is set to the enquirer. */
export function renderEnquiry(fields: EnquiryFields) {
  const rows = LABELS.filter(([key]) => fields[key].trim().length > 0)
    .map(
      ([key, label]) => `
      <tr>
        <td style="padding:10px 20px 10px 0;font:600 13px/1.5 Helvetica,Arial,sans-serif;color:${MUTED};vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td>
        <td style="padding:10px 0;font:400 15px/1.6 Helvetica,Arial,sans-serif;color:${NAVY};">${escapeHtml(fields[key])}</td>
      </tr>`,
    )
    .join("");

  const inner = `
    <h1 style="margin:0 0 6px;font:700 22px/1.3 Helvetica,Arial,sans-serif;color:${NAVY};">New website enquiry</h1>
    <p style="margin:0 0 24px;font:400 14px/1.6 Helvetica,Arial,sans-serif;color:${MUTED};">Reply directly to this email to reach ${escapeHtml(fields.name)}.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${rows}</table>
    <div style="margin-top:24px;padding-top:24px;border-top:1px solid ${LINE};">
      <p style="margin:0 0 8px;font:600 13px/1.5 Helvetica,Arial,sans-serif;color:${MUTED};">Message</p>
      <p style="margin:0;font:400 15px/1.7 Helvetica,Arial,sans-serif;color:${NAVY};white-space:pre-wrap;">${escapeHtml(fields.message)}</p>
    </div>`;

  return shell(`New enquiry from ${fields.name}`, inner);
}

/** Sent to the person who filled in the form, so they know it landed. */
export function renderAcknowledgement(fields: EnquiryFields) {
  const inner = `
    <h1 style="margin:0 0 16px;font:700 22px/1.3 Helvetica,Arial,sans-serif;color:${NAVY};">Thank you — we have your enquiry.</h1>
    <p style="margin:0 0 16px;font:400 15px/1.7 Helvetica,Arial,sans-serif;color:${NAVY};">Hello ${escapeHtml(fields.name)},</p>
    <p style="margin:0 0 16px;font:400 15px/1.7 Helvetica,Arial,sans-serif;color:${MUTED};">
      Your message reached ${escapeHtml(SITE.name)} and is with the right team. We reply to every enquiry, and during business hours you can usually expect to hear back the same working day.
    </p>
    <div style="margin:24px 0;padding:20px;background:${CANVAS};border:1px solid ${LINE};border-radius:12px;">
      <p style="margin:0 0 8px;font:600 12px/1.5 Helvetica,Arial,sans-serif;color:${MUTED};text-transform:uppercase;letter-spacing:0.05em;">What you sent us</p>
      <p style="margin:0;font:400 15px/1.7 Helvetica,Arial,sans-serif;color:${NAVY};white-space:pre-wrap;">${escapeHtml(fields.message)}</p>
    </div>
    <p style="margin:0 0 24px;font:400 15px/1.7 Helvetica,Arial,sans-serif;color:${MUTED};">
      If it is urgent, call us on <a href="tel:${escapeHtml(CONTACT.phones[0])}" style="color:${GREEN};font-weight:600;text-decoration:none;">${escapeHtml(CONTACT.phones[0])}</a>.
    </p>
    <p style="margin:0;font:400 15px/1.7 Helvetica,Arial,sans-serif;color:${NAVY};">— The ${escapeHtml(SITE.name)} team</p>`;

  return shell(`We have your enquiry — ${SITE.name}`, inner);
}
