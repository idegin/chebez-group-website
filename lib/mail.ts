import "server-only";

// ZeptoMail is region-locked: a token issued in the EU datacentre will not
// authenticate against the US host. ZEPTOMAIL_REGION picks the right one.
const HOSTS = {
  com: "https://api.zeptomail.com",
  eu: "https://api.zeptomail.eu",
  in: "https://api.zeptomail.in",
  au: "https://api.zeptomail.com.au",
  cn: "https://api.zeptomail.com.cn",
  ca: "https://api.zeptomail.ca",
  sa: "https://api.zeptomail.sa",
} as const;

export type Region = keyof typeof HOSTS;

const TIMEOUT_MS = 10_000;
const MAX_ATTEMPTS = 3;

export type MailConfig = {
  token: string;
  from: string;
  fromName: string;
  to: string;
  toName: string;
  region: Region;
};

export type MailAddress = { address: string; name: string };

export type MailPayload = {
  to?: MailAddress;
  subject: string;
  html: string;
  replyTo?: MailAddress;
};

export type MailResult =
  | { ok: true }
  | { ok: false; reason: "unconfigured" | "rejected" | "unavailable"; detail?: string };

export type ConfigResult =
  | { ok: true; config: MailConfig }
  | { ok: false; missing: string[] };

export function getMailConfig(): ConfigResult {
  const token = process.env.ZEPTOMAIL_TOKEN?.trim();
  const from = process.env.ZEPTOMAIL_FROM?.trim();
  const to = process.env.CONTACT_TO?.trim();

  const missing: string[] = [];
  if (!token) missing.push("ZEPTOMAIL_TOKEN");
  if (!from) missing.push("ZEPTOMAIL_FROM");
  if (!to) missing.push("CONTACT_TO");

  if (missing.length > 0 || !token || !from || !to) {
    return { ok: false, missing };
  }

  const region = (process.env.ZEPTOMAIL_REGION?.trim() ?? "com") as Region;

  return {
    ok: true,
    config: {
      token,
      from,
      to,
      region: region in HOSTS ? region : "com",
      fromName: process.env.ZEPTOMAIL_FROM_NAME?.trim() || "Chebez Group Website",
      toName: process.env.CONTACT_TO_NAME?.trim() || "Chebez Group",
    },
  };
}

function authHeader(token: string) {
  // ZeptoMail expects "Zoho-enczapikey <key>". People paste it both ways.
  return token.startsWith("Zoho-enczapikey") ? token : `Zoho-enczapikey ${token}`;
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function sendMail(payload: MailPayload): Promise<MailResult> {
  const result = getMailConfig();

  if (!result.ok) {
    console.error(
      `[mail] Not configured. Missing: ${result.missing.join(", ")}. See .env.example.`,
    );
    return { ok: false, reason: "unconfigured" };
  }

  const { config } = result;
  const endpoint = `${HOSTS[config.region]}/v1.1/email`;

  const body = JSON.stringify({
    from: { address: config.from, name: config.fromName },
    to: [
      {
        email_address: {
          address: payload.to?.address ?? config.to,
          name: payload.to?.name ?? config.toName,
        },
      },
    ],
    subject: payload.subject,
    htmlbody: payload.html,
    ...(payload.replyTo
      ? {
          reply_to: [
            { address: payload.replyTo.address, name: payload.replyTo.name },
          ],
        }
      : {}),
  });

  let lastDetail = "";

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: authHeader(config.token),
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });

      if (response.ok) {
        return { ok: true };
      }

      const detail = (await response.text()).slice(0, 500);
      lastDetail = `${response.status} ${detail}`;

      // 4xx is our fault — a bad token, an unverified sender domain, a malformed
      // payload. Retrying will not fix it, so fail fast and log loudly.
      if (response.status < 500) {
        console.error(`[mail] ZeptoMail rejected the request: ${lastDetail}`);
        return { ok: false, reason: "rejected", detail: lastDetail };
      }

      console.warn(
        `[mail] ZeptoMail ${response.status} on attempt ${attempt}/${MAX_ATTEMPTS}`,
      );
    } catch (error) {
      lastDetail = error instanceof Error ? error.message : String(error);
      console.warn(
        `[mail] Request failed on attempt ${attempt}/${MAX_ATTEMPTS}: ${lastDetail}`,
      );
    }

    if (attempt < MAX_ATTEMPTS) {
      await new Promise((resolve) => setTimeout(resolve, 300 * 2 ** (attempt - 1)));
    }
  }

  console.error(`[mail] Giving up after ${MAX_ATTEMPTS} attempts: ${lastDetail}`);
  return { ok: false, reason: "unavailable", detail: lastDetail };
}
