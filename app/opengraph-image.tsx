import { ImageResponse } from "next/og";
import { siteProfile, seo } from "@/data/resume";

export const runtime = "edge";

export const alt = `${siteProfile.fullName} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0d0d14 0%, #14141f 45%, #1a1530 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: "linear-gradient(135deg, #6C63FF, #00D9C0)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            {siteProfile.shortName}
          </div>
          <span style={{ color: "#00D9C0", fontSize: 22, letterSpacing: 4 }}>
            PORTFOLIO
          </span>
        </div>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#f4f4f8",
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          {siteProfile.fullName}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 32,
            color: "#a8a8bc",
            maxWidth: 800,
            lineHeight: 1.4,
          }}
        >
          {seo.description.slice(0, 140)}…
        </div>
      </div>
    ),
    { ...size },
  );
}
