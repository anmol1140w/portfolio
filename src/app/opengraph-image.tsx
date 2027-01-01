import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Anmol Srivastava — Applied AI, RAG & ML Systems Engineer";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090b10",
          backgroundImage:
            "radial-gradient(circle at 82% 18%, rgba(56,189,248,0.18), transparent 45%), radial-gradient(circle at 18% 85%, rgba(52,211,153,0.12), transparent 42%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#f4f4f6",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 22,
              color: "#38bdf8",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#34d399",
              }}
            />
            anmolsrivastava.cv
          </div>
          <div style={{ fontSize: 20, color: "#98a2b3" }}>IIIT Nagpur · B.Tech AI &amp; ML</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            Anmol Srivastava
          </div>
          <div style={{ fontSize: 32, color: "#cbd5e1", maxWidth: 920, lineHeight: 1.35 }}>
            Applied AI, Evidence-Grounded RAG Verification, Cross-Hardware Inference &amp; Self-Supervised Vision.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "28px",
            fontSize: 22,
            color: "#98a2b3",
          }}
        >
          <span>4,975 img/s · Arc INT8</span>
          <span>0.983 MRR · Legal RAG</span>
          <span>98.22% Val · Vim-MAE</span>
          <span>1st Runner-Up · CODEYUDH</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
