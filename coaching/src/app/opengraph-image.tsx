import { ImageResponse } from "next/og";

import { coaching } from "@/lib/content";

export const dynamic = "force-static";
export const alt = `${coaching.brand} — ${coaching.title}`;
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
          background: "#050c17",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -20,
            top: 40,
            width: 700,
            height: 520,
            background:
              "radial-gradient(circle at 40% 40%, rgba(224,122,69,0.35) 0%, rgba(34,211,238,0.18) 45%, transparent 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#e07a45",
            fontWeight: 700,
          }}
        >
          {coaching.brand}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 820 }}>
          <div
            style={{
              fontSize: 72,
              color: "#e8f1fa",
              lineHeight: 0.98,
              letterSpacing: -2,
              fontWeight: 800,
            }}
          >
            {coaching.headline}
          </div>
          <div style={{ fontSize: 26, color: "#b7cce0" }}>{coaching.name}</div>
        </div>

        <div style={{ display: "flex", fontSize: 20, color: "#8aa3bb", letterSpacing: 1 }}>
          {coaching.proof.join("  ·  ")}
        </div>
      </div>
    ),
    size,
  );
}
