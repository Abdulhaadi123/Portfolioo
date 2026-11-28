import { ImageResponse } from "next/og";

export const alt = "Abdul Hadi — MERN Stack Developer & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const bars = ["#1f86c3", "#5fb33a", "#4d5a8f", "#d9482b", "#19a39c", "#22425f"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", color: "#191716" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 72px", width: 720 }}>
          <div style={{ display: "flex", width: 64, height: 6, borderRadius: 6, background: "#73c94a" }} />
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -3, marginTop: 36 }}>Abdul Hadi</div>
          <div style={{ display: "flex", fontSize: 36, color: "#3b3f45", marginTop: 12 }}>
            MERN Stack Developer · AI Engineer
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#5d6670", marginTop: 28 }}>
            Web apps · Mobile backends · RAG pipelines · AI agents
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 14,
            flex: 1,
            padding: "0 64px",
            background: "#22425f",
          }}
        >
          {bars.map((c, i) => (
            <div
              key={c}
              style={{
                display: "flex",
                height: 52,
                borderRadius: 10,
                border: "2px solid rgba(255,255,255,0.25)",
                background: "rgba(255,255,255,0.06)",
                alignItems: "center",
                paddingLeft: 18,
                marginLeft: i * 10,
              }}
            >
              <div style={{ display: "flex", width: 120 - i * 8, height: 14, borderRadius: 7, background: c }} />
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
