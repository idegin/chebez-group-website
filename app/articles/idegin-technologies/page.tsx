import type { Metadata } from "next";
import {
  fetchIdeginMarkdown,
  mdToHtml,
  ArticleShell,
  IdeginAttribution,
  linkStyle,
  IDEGIN,
  SITE_URL,
} from "../shared";

// Cache this page for 30 days (ISR) so we rarely call the iDegin API.
export const revalidate = 2592000;

const PATH = "/articles/idegin-technologies";

export function generateMetadata(): Metadata {
  const title = "iDegin Technologies — AI Workforce Transformation";
  const description =
    "iDegin Technologies designs, deploys, and optimizes autonomous AI employees that help businesses eliminate repetitive work and scale without increasing headcount.";
  const canonical = `${SITE_URL}${PATH}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: "article", title, description, url: canonical },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function IdeginArticle() {
  const md = await fetchIdeginMarkdown();

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "iDegin Technologies",
    url: IDEGIN,
    logo: `${IDEGIN}/brand/logo-light.png`,
    description:
      "AI Workforce Transformation company that designs, deploys, and optimizes autonomous AI employees.",
    founder: { "@type": "Person", name: "Ifeora Emeka", url: `${IDEGIN}/ifeora-emeka` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
      />
      <ArticleShell eyebrow="Partner Spotlight">
        <article>
          <h1 style={{ fontSize: "38px", lineHeight: 1.15, margin: "0 0 20px", color: "#0a0e1a" }}>
            iDegin Technologies
          </h1>

          <div dangerouslySetInnerHTML={{ __html: mdToHtml(md) }} />

          <p style={{ marginTop: "28px" }}>
            Visit{" "}
            <a href={IDEGIN} rel="noopener" style={linkStyle}>
              iDegin Technologies
            </a>{" "}
            to book an{" "}
            <a href={`${IDEGIN}/contact`} rel="noopener" style={linkStyle}>
              AI Workflow Audit
            </a>
            .
          </p>

          <IdeginAttribution />
        </article>
      </ArticleShell>
    </>
  );
}
