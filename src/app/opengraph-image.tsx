import { ImageResponse } from "next/og";
import { person } from "@/content/profile";

export const dynamic = "force-static";
export const alt = `${person.name} — ${person.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

function wavePath() {
  let d = "";
  for (let x = 0; x <= 1200; x += 4) {
    const u = x / 1200;
    const env = Math.sin(Math.PI * u) ** 2 * (0.35 + 0.65 * Math.abs(Math.sin(u * 9)));
    const y = 520 + Math.sin(u * 140) * 46 * env + Math.sin(u * 37) * 10 * env;
    d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)} `;
  }
  return d;
}

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "radial-gradient(circle at 80% 30%, #2a1f4d 0%, #0b0d18 45%, #05060a 75%)", color: "#edf0f7", padding: 72, position: "relative" }}>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, color: "#a3abbd", textTransform: "uppercase" }}>
          Apple · Google DeepMind · Google Brain
        </div>
        <div style={{ display: "flex", fontSize: 140, marginTop: 40, letterSpacing: -6, fontWeight: 600 }}>
          Chris <span style={{ color: "#a78bfa", marginLeft: 28 }}>Chiu</span>
        </div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 8 }}>Foundation Models & Distributed Systems</div>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d={wavePath()} fill="none" stroke="#67e8f9" strokeWidth="3" />
        </svg>
      </div>
    ),
    size,
  );
}
