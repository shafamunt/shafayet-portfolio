import { ImageResponse } from "next/og";

import { coaching } from "@/lib/content";

export const dynamic = "force-static";
export const alt = `${coaching.domainLabel} — ${coaching.title}`;
export const size = { width: 1200, height: 630 };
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
          background: "#050308",
          padding: 72,
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -80,
            top: -40,
            width: 640,
            height: 780,
            background:
              "radial-gradient(circle at 35% 40%, #ff8f6b88 0%, #ff69d655 32%, #5941fc44 58%, transparent 74%)",
          }}
        />

        <div style={{ display: "flex", fontSize: 28, color: "#f4f0ea", fontStyle: "italic" }}>
          {coaching.domainLabel}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 820 }}>
          <div
            style={{
              fontSize: 64,
              color: "#f4f0ea",
              lineHeight: 1.05,
              letterSpacing: -1.5,
              fontStyle: "italic",
            }}
          >
            {coaching.headline}
          </div>
          <div style={{ fontSize: 26, color: "#c8c2b8" }}>{coaching.name}</div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#8a847a", letterSpacing: 1 }}>
          {coaching.proof.join("  ·  ")}
        </div>
      </div>
    ),
    size,
  );
}
