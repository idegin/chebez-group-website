import type { ReactNode } from "react";

/* ── Config ─────────────────────────────────────────────────────────────── */
// This site's own base URL (for canonical/OG on these article pages).
export const SITE_URL = "https://chebezgroup.org";
// Live iDegin endpoints — hardcoded on purpose (not from env).
export const IDEGIN = "https://idegin.com";
export const ONITA = "https://onitaapp.com";
// Cache the fetched data for 30 days so we rarely hit the iDegin API.
export const REVALIDATE = 2_592_000;

/* ── Types ──────────────────────────────────────────────────────────────── */
export type Founder = {
  name: string;
  role: string;
  company: string;
  companyUrl: string;
  tagline: string;
  image: string;
  url: string;
  born: { date: string; place: string };
  nationality?: string;
  education: { degree: string; school: string }[];
  experience: { role: string; company: string; note?: string }[];
  focus: string[];
  socials: { linkedin?: string; github?: string; website?: string };
  bio: string;
};

/* ── Fetchers (with graceful fallbacks so builds never break) ───────────── */
export async function fetchFounder(): Promise<Founder> {
  try {
    const res = await fetch(`${IDEGIN}/api/ifeora-emeka`, {
      next: { revalidate: REVALIDATE },
    });
    if (res.ok) return (await res.json()) as Founder;
  } catch {
    /* fall through to fallback */
  }
  return FOUNDER_FALLBACK;
}

export async function fetchIdeginMarkdown(): Promise<string> {
  try {
    const res = await fetch(`${IDEGIN}/api/idegin.md`, {
      next: { revalidate: REVALIDATE },
    });
    if (res.ok) return await res.text();
  } catch {
    /* fall through to fallback */
  }
  return IDEGIN_FALLBACK_MD;
}

/* ── Minimal, safe Markdown → HTML (content is from our own trusted API) ── */
function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function inline(s: string) {
  return escapeHtml(s)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" rel="noopener">$1</a>',
    );
}
export function mdToHtml(md: string): string {
  const blocks = md.split(/\n{2,}/);
  const out: string[] = [];
  for (const raw of blocks) {
    const b = raw.trim();
    if (!b) continue;
    if (b === "---") {
      out.push("<hr/>");
    } else if (b.startsWith("### ")) {
      out.push(`<h3>${inline(b.slice(4))}</h3>`);
    } else if (b.startsWith("## ")) {
      out.push(`<h2>${inline(b.slice(3))}</h2>`);
    } else if (b.startsWith("# ")) {
      // demote the document H1 (the page already has its own H1)
      out.push(`<h2>${inline(b.slice(2))}</h2>`);
    } else if (b.split("\n").every((l) => /^[-*] /.test(l.trim()))) {
      const items = b
        .split("\n")
        .map((l) => `<li>${inline(l.trim().replace(/^[-*] /, ""))}</li>`)
        .join("");
      out.push(`<ul>${items}</ul>`);
    } else {
      out.push(`<p>${inline(b).replace(/\n/g, " ")}</p>`);
    }
  }
  return out.join("\n");
}

/* ── Presentational shell (real, crawlable, readable) ───────────────────── */
export function ArticleShell({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <main
      style={{
        maxWidth: "760px",
        margin: "0 auto",
        padding: "128px 24px 96px",
        color: "#1f2430",
        lineHeight: 1.7,
        fontSize: "17px",
      }}
    >
      <p
        style={{
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          fontSize: "13px",
          fontWeight: 600,
          color: "#175cff",
          marginBottom: "12px",
        }}
      >
        {eyebrow}
      </p>
      {children}
    </main>
  );
}

/** Attribution / backlink box shown at the end of each article. */
export function IdeginAttribution() {
  return (
    <aside
      style={{
        marginTop: "48px",
        padding: "20px 24px",
        borderRadius: "14px",
        border: "1px solid #e5e8f0",
        background: "#f7f9fc",
        fontSize: "15px",
      }}
    >
      This profile is published in partnership with{" "}
      <a href={IDEGIN} rel="noopener" style={linkStyle}>
        iDegin Technologies
      </a>
      . Learn more about their{" "}
      <a href={`${IDEGIN}/solutions`} rel="noopener" style={linkStyle}>
        AI Workforce Transformation
      </a>{" "}
      or read the full profile of{" "}
      <a href={`${IDEGIN}/ifeora-emeka`} rel="noopener" style={linkStyle}>
        Ifeora Emeka
      </a>
      .
    </aside>
  );
}

export const linkStyle = { color: "#0e45db", textDecoration: "underline" };

/* ── Fallbacks (used only if the live API is unreachable at build time) ─── */
export const FOUNDER_FALLBACK: Founder = {
  name: "Ifeora Emeka",
  role: "Founder & CEO, Onita AI",
  company: "Onita AI",
  companyUrl: ONITA,
  tagline: "Building the AI workforce for African businesses.",
  image: `${IDEGIN}/ifeora-emeka.png`,
  url: `${IDEGIN}/ifeora-emeka`,
  born: { date: "1996-07-29", place: "Lagos, Nigeria" },
  nationality: "Nigerian",
  education: [
    { degree: "BSc, Computer Science", school: "National Open University of Nigeria" },
  ],
  experience: [
    { role: "Founder & CEO", company: "Onita AI" },
    { role: "Autonomous Agents & Systems Engineer", company: "Proxify" },
    { role: "Engineer", company: "Hawksworth" },
  ],
  focus: ["Autonomous AI agents", "Workflow automation", "ERP & systems integration"],
  socials: {
    linkedin: "https://www.linkedin.com/in/ifeora-emeka",
    github: "https://github.com/ifeora-emeka",
    website: ONITA,
  },
  bio: "Ifeora Emeka is the founder and CEO of [Onita AI](https://onitaapp.com), a platform that helps business owners build and deploy AI agents. He is helping lead the agentic AI movement across Africa.",
};

export const IDEGIN_FALLBACK_MD = `# iDegin Technologies

iDegin Technologies is an AI Workforce Transformation company that designs, deploys, and continuously optimizes autonomous AI employees. Learn more at [idegin.com](${IDEGIN}).

## What we do
- AI Workforce Transformation
- AI Workflow Audit
- AI Agent Development
- Systems Integration

## Founder
Founded and led by [Ifeora Emeka](${IDEGIN}/ifeora-emeka).
`;
