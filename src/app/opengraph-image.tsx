import { ImageResponse } from "next/og";
import { person } from "@/content/profile";

export const dynamic = "force-static";
export const alt = `${person.fullName} — ${person.positioning}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#0a0a0a",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 24, letterSpacing: 3, color: "#6b6b6b", textTransform: "uppercase" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#2b3bff", marginRight: 16 }} />
          Apple · Google DeepMind · Google
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, letterSpacing: -9, fontWeight: 800, lineHeight: 0.9 }}>Chung-Cheng</div>
          <div style={{ display: "flex", fontSize: 150, letterSpacing: -9, fontWeight: 800, lineHeight: 0.95 }}>(Chris) Chiu</div>
        </div>
        <div style={{ display: "flex", fontSize: 34, fontWeight: 600 }}>
          Principal AI/ML Engineer ·<span style={{ color: "#2b3bff", marginLeft: 12 }}>Foundation Models & Distributed Systems</span>
        </div>
      </div>
    ),
    size,
  );
}
