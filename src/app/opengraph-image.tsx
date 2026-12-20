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
          backgroundColor: "#F6F3EC",
          color: "#141413",
          fontFamily: "sans-serif",
          border: "12px solid #FAF8F4",
        }}
      >
        {/* Top editorial bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "44px 56px 28px 56px",
            borderBottom: "2px solid #DAD6CC",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "26px",
                height: "26px",
                backgroundColor: "#E84A27",
                display: "flex",
              }}
            />
            <span
              style={{
                fontSize: 24,
                letterSpacing: "0.2em",
                color: "#141413",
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
              color: "#5E5C57",
            }}
          >
            {profile.location.toUpperCase()}
          </span>
        </div>

        {/* Center poster headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            padding: "24px 56px",
          }}
        >
          <span
            style={{
              fontSize: 20,
              color: "#C93818",
              letterSpacing: "0.18em",
              fontWeight: 700,
            }}
          >
            001 / {profile.name.toUpperCase()} · {profile.education.shortInstitution}
          </span>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.025em",
              maxWidth: "980px",
              color: "#141413",
            }}
          >
            I turn complex ideas into working products.
          </div>
          <div
            style={{
              fontSize: 25,
              color: "#5E5C57",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            {profile.heroSubtitle}
          </div>
        </div>

        {/* Bottom dark charcoal exhibition colophon */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#141413",
            color: "#FAF8F4",
            padding: "28px 56px",
            fontSize: 20,
            letterSpacing: "0.08em",
          }}
        >
          <span>8.20 CGPA</span>
          <span style={{ color: "#E84A27" }}>/</span>
          <span>11 PROJECTS</span>
          <span style={{ color: "#E84A27" }}>/</span>
          <span>VSECURE CYBER SECURITY INTERN</span>
          <span style={{ color: "#E84A27" }}>/</span>
          <span>5 INTERACTIVE LABS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
