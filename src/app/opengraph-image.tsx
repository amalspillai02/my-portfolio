import { ImageResponse } from "next/og";

export const dynamic = "force-static";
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
          backgroundColor: "#050507",
          color: "#f4f4f5",
          padding: "64px",
          fontFamily: "monospace",
          border: "2px solid rgba(52, 211, 153, 0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "24px",
              color: "#34d399",
            }}
          >
            <span>&gt; a._</span>
            <span style={{ color: "#a1a1aa" }}>amal@cloud:~</span>
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#a1a1aa",
              border: "1px solid rgba(255,255,255,0.15)",
              padding: "8px 18px",
              borderRadius: "6px",
            }}
          >
            KERALA, INDIA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "26px", color: "#34d399" }}>
            $ whoami --role
          </div>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#ffffff",
            }}
          >
            Amal S Pillai
          </div>
          <div style={{ fontSize: "34px", color: "#d4d4d8" }}>
            Junior Cloud Engineer · CI/CD · Containers · Observability
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>AWS</span>
          <span>·</span>
          <span>Azure</span>
          <span>·</span>
          <span>Docker</span>
          <span>·</span>
          <span>Kubernetes</span>
          <span>·</span>
          <span>Terraform</span>
          <span>·</span>
          <span>SonarQube</span>
        </div>
      </div>
    ),
    size,
  );
}
