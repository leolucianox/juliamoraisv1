import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${brand.name} — ${brand.specialty}`;

// Dynamic social card: wordmark + registration marks on warm pastel paper.
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F8EFE2",
          color: "#271D18",
          padding: "80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", gap: "12px" }}>
          <div style={{ width: 36, height: 36, background: "#BF6248" }} />
          <div style={{ width: 36, height: 36, background: "#E3A6A0" }} />
          <div style={{ width: 36, height: 36, background: "#D3A464" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 130, lineHeight: 1, letterSpacing: "-0.03em", display: "flex" }}>
            {brand.name}
            <span style={{ color: "#BF6248" }}>.</span>
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 34,
              fontFamily: "monospace",
              color: "#8D7C6C",
            }}
          >
            {`Fine line · ${brand.city}`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
