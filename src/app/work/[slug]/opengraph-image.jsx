import { ImageResponse } from "next/og";
import { caseStudies } from "@/data/portfolio";

export const alt = "Case study by Abdul Hadi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.id }));

export default async function OpengraphImage({ params }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.id === slug);
  const title = c?.title ?? "Case study";
  const headline = c?.headline ?? "";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f3f6f4", color: "#191716" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 820 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, color: "#5f6770", textTransform: "uppercase" }}>
            {`Case study · ${c?.industry ?? ""}`}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: title.length > 14 ? 84 : 104, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
              <span style={{ background: "#73c94a", padding: "0 10px" }}>{title}</span>
            </div>
            <div style={{ display: "flex", marginTop: 28, fontSize: 28, lineHeight: 1.35, color: "#3a3d42" }}>
              {headline.length > 130 ? `${headline.slice(0, 127).trimEnd()}…` : headline}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#3a3d42" }}>Abdul Hadi · AI, vision & full-stack developer</div>
        </div>
        <div style={{ display: "flex", flex: 1, background: "#22425f", alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 150,
              height: 150,
              borderRadius: 30,
              background: "#73c94a",
              color: "#191716",
              fontSize: 72,
              fontWeight: 700,
              boxShadow: "0 12px 0 rgba(0,0,0,0.25)",
            }}
          >
            AH
          </div>
        </div>
      </div>
    ),
    size
  );
}
