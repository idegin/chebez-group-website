import type { Metadata } from "next";
import {
  fetchFounder,
  mdToHtml,
  ArticleShell,
  IdeginAttribution,
  linkStyle,
  IDEGIN,
  ONITA,
  SITE_URL,
} from "../shared";

// Cache this page for 30 days (ISR) so we rarely call the iDegin API.
export const revalidate = 2592000;

const PATH = "/articles/ifeora-emeka";

export async function generateMetadata(): Promise<Metadata> {
  const f = await fetchFounder();
  const title = `${f.name} — ${f.role}`;
  const description =
    "Ifeora Emeka is the founder & CEO of Onita AI and iDegin Technologies, building the AI workforce for African businesses—autonomous AI agents, complex workflows, and ERP systems.";
  const canonical = `${SITE_URL}${PATH}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "profile",
      title,
      description,
      url: canonical,
      images: [f.image],
    },
    twitter: { card: "summary_large_image", title, description, images: [f.image] },
  };
}

export default async function IfeoraEmekaArticle() {
  const f = await fetchFounder();

  const personLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: f.name,
    jobTitle: f.role,
    description: f.tagline,
    image: f.image,
    url: f.url,
    birthDate: f.born?.date,
    birthPlace: { "@type": "Place", name: f.born?.place },
    worksFor: { "@type": "Organization", name: f.company, url: f.companyUrl },
    alumniOf: (f.education ?? []).map((e) => ({
      "@type": "EducationalOrganization",
      name: e.school,
    })),
    knowsAbout: f.focus,
    sameAs: [f.url, f.socials?.linkedin, f.socials?.github, ONITA].filter(Boolean),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
      />
      <ArticleShell eyebrow="Profile">
        <article>
          <h1 style={{ fontSize: "38px", lineHeight: 1.15, margin: "0 0 8px", color: "#0a0e1a" }}>
            {f.name}
          </h1>
          <p style={{ fontSize: "20px", color: "#175cff", fontWeight: 600, margin: "0 0 20px" }}>
            {f.role}
          </p>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={f.image}
            alt={`Portrait of ${f.name}`}
            width={220}
            height={220}
            loading="lazy"
            style={{
              width: "220px",
              height: "220px",
              objectFit: "cover",
              borderRadius: "16px",
              border: "1px solid #e5e8f0",
              float: "right",
              marginLeft: "24px",
              marginBottom: "12px",
            }}
          />

          <p style={{ fontSize: "18px" }}>{f.tagline}</p>

          <div dangerouslySetInnerHTML={{ __html: mdToHtml(f.bio) }} />

          <h2 style={{ fontSize: "22px", color: "#0a0e1a", marginTop: "32px" }}>Background</h2>
          <ul>
            <li>
              <strong>Born:</strong> {f.born?.place}
            </li>
            {(f.education ?? []).map((e) => (
              <li key={e.school}>
                <strong>Education:</strong> {e.degree} — {e.school}
              </li>
            ))}
            <li>
              <strong>Company:</strong>{" "}
              <a href={f.companyUrl} rel="noopener" style={linkStyle}>
                {f.company}
              </a>
            </li>
          </ul>

          <h2 style={{ fontSize: "22px", color: "#0a0e1a", marginTop: "32px" }}>Experience</h2>
          <ul>
            {(f.experience ?? []).map((x) => (
              <li key={`${x.company}-${x.role}`}>
                <strong>{x.role}</strong> · {x.company}
                {x.note ? ` — ${x.note}` : ""}
              </li>
            ))}
          </ul>

          <p style={{ marginTop: "28px" }}>
            Read the full profile of{" "}
            <a href={f.url} rel="noopener" style={linkStyle}>
              Ifeora Emeka on iDegin Technologies
            </a>
            , explore{" "}
            <a href={ONITA} rel="noopener" style={linkStyle}>
              Onita AI
            </a>
            , or visit{" "}
            <a href={IDEGIN} rel="noopener" style={linkStyle}>
              idegin.com
            </a>
            .
          </p>

          <IdeginAttribution />
        </article>
      </ArticleShell>
    </>
  );
}
