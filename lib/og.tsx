import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const ACCENTS: Record<string, { glow: string; accent: string }> = {
  brand: { glow: "rgba(43,196,139,0.22)", accent: "#2bc48b" },
  lime: { glow: "rgba(153,204,102,0.22)", accent: "#99cc66" },
  navy: { glow: "rgba(104,157,207,0.20)", accent: "#88b7e4" },
};

type OgOptions = {
  eyebrow: string;
  title: string;
  meta?: string[];
  accent?: keyof typeof ACCENTS;
};

export function renderOgImage({
  eyebrow,
  title,
  meta = [],
  accent = "brand",
}: OgOptions) {
  const scheme = ACCENTS[accent] ?? ACCENTS.brand;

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
          backgroundImage: `radial-gradient(circle at 80% 15%, ${scheme.glow} 0%, rgba(0,15,33,0) 55%)`,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "48px",
              borderRadius: "999px",
              backgroundColor: scheme.accent,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: "30px",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            Chebez&nbsp;
            <span style={{ color: scheme.accent }}>Group</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: scheme.accent,
            }}
          >
            {eyebrow}
          </div>

          <div
            style={{
              display: "flex",
              fontSize: title.length > 68 ? "52px" : "62px",
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              maxWidth: "980px",
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: "21px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          {meta.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "11px 20px",
                borderRadius: "999px",
                border: "1px solid rgba(255,255,255,0.18)",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
