import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

/** Social preview card, generated at build time. */
export const dynamic = "force-static";
export const alt = `${site.name} - Summer 2028 internship`;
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
          background: "#000000",
          padding: 80,
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -60,
            width: 520,
            height: 720,
            background:
              "radial-gradient(circle at 30% 40%, #ff69d688 0%, #a468ff55 35%, #5941fc33 60%, transparent 75%)",
          }}
        />

        <div style={{ display: "flex", fontSize: 22, color: "#888888", letterSpacing: 1 }}>
          {site.url.replace(/^https?:\/\//, "")}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 780 }}>
          <div style={{ fontSize: 52, color: "#ffffff", lineHeight: 1.2, fontWeight: 400 }}>
            Computer Engineering at Michigan. Looking for Summer 2028.
          </div>
          <div style={{ fontSize: 28, color: "#aaaaaa" }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#666666" }}>
          Embedded · Firmware · Automotive
        </div>
      </div>
    ),
    size,
  );
}
