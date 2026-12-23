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
          justifyContent: "center",
          background: "#faf7f2",
          color: "#0f1b2d",
          padding: 80,
          borderTop: "16px solid #0f766e",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 3, color: "#5b6678", textTransform: "uppercase" }}>
          Apple · Google DeepMind · Google
        </div>
        <div style={{ display: "flex", fontSize: 76, marginTop: 28, letterSpacing: -2, fontWeight: 700 }}>{person.fullName}</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 16, color: "#115e59" }}>{person.positioning}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 36, color: "#33415c", maxWidth: 980, lineHeight: 1.4 }}>
          I build the systems engineers use to train, evaluate and serve foundation models.
        </div>
      </div>
    ),
    size,
  );
}
