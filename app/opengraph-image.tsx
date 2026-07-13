import { ImageResponse } from "next/og";

import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#000f21",
          backgroundImage:
            "radial-gradient(circle at 78% 18%, rgba(43,196,139,0.22) 0%, rgba(0,15,33,0) 55%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "16px",
              height: "56px",
              borderRadius: "999px",
              backgroundColor: "#2bc48b",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            Chebez&nbsp;
            <span style={{ color: "#2bc48b" }}>Group</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              maxWidth: "900px",
            }}
          >
            {SITE.tagline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "27px",
              lineHeight: 1.5,
              color: "rgba(255,255,255,0.66)",
              maxWidth: "860px",
            }}
          >
            {SITE.shortDescription}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "22px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          {["Chebez Global Venture", "IGA Global", "Body Plant"].map((name) => (
            <div
              key={name}
              style={{
                display: "flex",
                padding: "12px 22px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
