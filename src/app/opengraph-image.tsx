import { ImageResponse } from "next/og";

export const alt = "Yangyang Gao — AI Product Manager Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0A0A",
          color: "#F4F4F2",
          padding: "64px 72px",
          border: "1px solid rgba(255,255,255,0.12)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 16,
            letterSpacing: "0.2em",
            color: "#66666B",
          }}
        >
          <span>YANGYANG GAO · PORTFOLIO</span>
          <span>MONOCHROME EDITORIAL</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 54,
              fontWeight: 300,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#F4F4F2",
              maxWidth: 960,
            }}
          >
            AI Product Manager &amp; Builder
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 300,
              lineHeight: 1.5,
              color: "#9A9A9E",
              maxWidth: 880,
            }}
          >
            DevFlow AI · Deep Research Agent · Vinyl Typewriter · PACT Research
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 24,
            fontSize: 16,
            letterSpacing: "0.14em",
            color: "#66666B",
          }}
        >
          <span>SUN YAT-SEN UNIVERSITY</span>
          <span>ZH / EN</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
