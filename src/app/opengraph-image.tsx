import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#F3F5F8",
          color: "#0F141C",
          fontFamily: "sans-serif",
          border: "12px solid #FFFFFF",
        }}
      >
        {/* Top Swiss technical header bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "40px 56px 24px 56px",
            borderBottom: "2px solid #CBD2DF",
            backgroundColor: "#FFFFFF",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "26px",
                height: "26px",
                backgroundColor: "#0047FF",
                border: "3px solid #0F141C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  backgroundColor: "#C8320F",
                }}
              />
            </div>
            <span
              style={{
                fontSize: 24,
                letterSpacing: "0.2em",
                color: "#0F141C",
                fontWeight: 700,
              }}
            >
              {profile.brand}
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              letterSpacing: "0.14em",
              color: "#46505E",
            }}
          >
            {profile.location.toUpperCase()}
          </span>
        </div>

        {/* Center Swiss Monograph statement */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            padding: "28px 56px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#C8320F",
              }}
            />
            <span
              style={{
                fontSize: 20,
                color: "#0035C5",
                letterSpacing: "0.18em",
                fontWeight: 700,
              }}
            >
              001 // {profile.name.toUpperCase()} · {profile.education.shortInstitution}
            </span>
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              maxWidth: "1000px",
              color: "#0F141C",
            }}
          >
            Engineering ideas into intelligent products.
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#46505E",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            {profile.heroSubtitle}
          </div>
        </div>

        {/* Bottom Deep Slate Graphite exhibition colophon */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#0F141C",
            color: "#F3F5F8",
            padding: "26px 56px",
            fontSize: 18,
            letterSpacing: "0.1em",
            borderTop: "3px solid #0047FF",
          }}
        >
          <span>8.20 CGPA (8.12 SEM III)</span>
          <span style={{ color: "#7AA2FF" }}>{"//"}</span>
          <span>11 PROJECTS</span>
          <span style={{ color: "#7AA2FF" }}>{"//"}</span>
          <span>VSECURE CYBERSECURITY TRAINING</span>
          <span style={{ color: "#7AA2FF" }}>{"//"}</span>
          <span>5 LABS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
