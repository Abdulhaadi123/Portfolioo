import { ImageResponse } from "next/og";

export const alt = "Abdul Hadi, full-stack & AI developer for hire";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f3f6f4", color: "#191716" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 780 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, color: "#5f6770" }}>ABDUL HADI · FULL-STACK & AI DEVELOPER</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 700, letterSpacing: -3, lineHeight: 0.98 }}>
            <span>I build web apps</span>
            <span>and AI features for</span>
            <span>startups that need</span>
            <span style={{ display: "flex" }}>
              to&nbsp;<span style={{ background: "#73c94a", padding: "0 8px" }}>ship.</span>
            </span>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#3a3d42" }}>React · Next.js · Node.js · OpenAI — Multan, Pakistan</div>
        </div>
        <div style={{ display: "flex", flex: 1, background: "#22425f", alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[["esc", "A", "H"], ["{ }", "AI", "</>"], ["git", "hire ↵"]].map((row, r) => (
              <div key={r} style={{ display: "flex", gap: 14 }}>
                {row.map((k) => (
                  <div
                    key={k}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: k === "hire ↵" ? 202 : 94,
                      height: 94,
                      borderRadius: 14,
                      fontSize: k.length > 2 ? 24 : 34,
                      fontWeight: 700,
                      background: k === "esc" || k === "hire ↵" ? "#73c94a" : k === "A" || k === "H" ? "#1d3a54" : "#ebe8e1",
                      color: k === "A" || k === "H" ? "#f1efe9" : "#191716",
                      boxShadow: "0 8px 0 rgba(0,0,0,0.25)",
                    }}
                  >
                    {k}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size
  );
}
