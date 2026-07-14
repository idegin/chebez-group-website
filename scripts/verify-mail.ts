/**
 * Verifies the ZeptoMail setup end to end and sends a real test email.
 *
 *   npm run mail:verify
 *   npm run mail:verify -- someone@example.com
 *
 * Reads .env.local (then .env). Exits non-zero on failure so CI can gate on it.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnv(file: string) {
  let raw: string;
  try {
    raw = readFileSync(resolve(process.cwd(), file), "utf8");
  } catch {
    return;
  }

  for (const line of raw.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed
      .slice(eq + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (!(key in process.env) && value) process.env[key] = value;
  }
}

loadEnv(".env.local");
loadEnv(".env");

const HOSTS: Record<string, string> = {
  com: "https://api.zeptomail.com",
  eu: "https://api.zeptomail.eu",
  in: "https://api.zeptomail.in",
  au: "https://api.zeptomail.com.au",
  cn: "https://api.zeptomail.com.cn",
  ca: "https://api.zeptomail.ca",
  sa: "https://api.zeptomail.sa",
};

const token = process.env.ZEPTOMAIL_TOKEN?.trim();
const from = process.env.ZEPTOMAIL_FROM?.trim();
const to = process.env.CONTACT_TO?.trim();
const region = process.env.ZEPTOMAIL_REGION?.trim() || "com";
const recipient = process.argv[2]?.trim() || to;

const missing = [
  ["ZEPTOMAIL_TOKEN", token],
  ["ZEPTOMAIL_FROM", from],
  ["CONTACT_TO", to],
].filter(([, value]) => !value);

if (missing.length > 0) {
  console.error("✗ Missing environment variables:\n");
  for (const [key] of missing) console.error(`    ${key}`);
  console.error("\n  Copy .env.example to .env.local and fill it in.");
  process.exit(1);
}

if (!(region in HOSTS)) {
  console.error(
    `✗ ZEPTOMAIL_REGION="${region}" is not valid. Use one of: ${Object.keys(HOSTS).join(", ")}`,
  );
  process.exit(1);
}

console.log("Chebez Group — ZeptoMail check\n");
console.log(`  region     ${region} (${HOSTS[region]})`);
console.log(`  from       ${from}`);
console.log(`  to         ${recipient}`);
console.log(`  token      ${token!.slice(0, 12)}…${token!.slice(-4)}\n`);

const response = await fetch(`${HOSTS[region]}/v1.1/email`, {
  method: "POST",
  headers: {
    Authorization: token!.startsWith("Zoho-enczapikey")
      ? token!
      : `Zoho-enczapikey ${token}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  body: JSON.stringify({
    from: { address: from, name: "Chebez Group Website" },
    to: [{ email_address: { address: recipient, name: "Chebez Group" } }],
    subject: "ZeptoMail test — Chebez Group website",
    htmlbody: `<div style="font:400 15px/1.7 Helvetica,Arial,sans-serif;color:#01233f;padding:24px;">
      <p style="font:800 18px/1 Helvetica,Arial,sans-serif;">Chebez <span style="color:#00875c;">Group</span></p>
      <p>If you are reading this, the contact form is wired up correctly and enquiries will be delivered.</p>
      <p style="color:#666;">Sent by <code>npm run mail:verify</code>.</p>
    </div>`,
  }),
  signal: AbortSignal.timeout(15_000),
});

const body = await response.text();

if (!response.ok) {
  console.error(`✗ ZeptoMail rejected the request (HTTP ${response.status})\n`);
  console.error(body.slice(0, 900));
  console.error("\n  Common causes:");
  console.error("    401  Token is wrong, or issued in a different region.");
  console.error("    400  ZEPTOMAIL_FROM is not on a domain verified in ZeptoMail.");
  console.error("    404  Wrong region host for this token.");
  process.exit(1);
}

console.log(`✓ Accepted by ZeptoMail (HTTP ${response.status}).`);
console.log(`  Check ${recipient} — the test email should arrive shortly.`);
