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
          padding: "64px",
          backgroundColor: "#080D18",
          color: "#F8FAFC",
          border: "2px solid #263449",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 24,
              letterSpacing: "0.18em",
              color: "#67E8F9",
              fontWeight: 700,
            }}
          >
            {profile.brand}
          </span>
          <span
            style={{
              fontSize: 20,
              color: "#9AA9BD",
            }}
          >
            {profile.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: 24,
              color: "#A78BFA",
              letterSpacing: "0.12em",
            }}
          >
            {profile.name.toUpperCase()} · {profile.education.shortInstitution}
          </span>
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.12,
              maxWidth: "980px",
            }}
          >
            Building intelligent systems. Engineering meaningful products.
          </div>
          <div style={{ fontSize: 24, color: "#9AA9BD", maxWidth: "900px" }}>
            {profile.heroSubtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "36px",
            fontSize: 22,
            color: "#67E8F9",
            borderTop: "1px solid #263449",
            paddingTop: "24px",
          }}
        >
          <span>8.20 CGPA</span>
          <span>11 Engineering Projects</span>
          <span>VSecure Cyber Security Intern</span>
          <span>5 Interactive Engineering Labs</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
