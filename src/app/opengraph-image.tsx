import { ImageResponse } from "next/og";

export const alt = "GSVA Lab — Fast browser utilities. Zero server uploads.";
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
          backgroundColor: "#090A0C",
          padding: "64px 72px",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: "#121418",
                border: "1px solid rgba(255,255,255,0.14)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#CCFF00",
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              G
            </div>
            <span
              style={{
                color: "#F5F5F7",
                fontSize: 28,
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              GSVA Lab
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#CCFF00",
              color: "#090A0C",
              fontSize: 16,
              fontWeight: 700,
              padding: "8px 18px",
              borderRadius: 9999,
              letterSpacing: "0.06em",
            }}
          >
            100% CLIENT-SIDE · 139+ TOOLS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              color: "#F5F5F7",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 960,
            }}
          >
            Fast browser utilities. Zero server uploads.
          </div>
          <div
            style={{
              color: "#8E929B",
              fontSize: 26,
              lineHeight: 1.4,
              maxWidth: 820,
            }}
          >
            Privacy-first file, media, developer, and home renovation tools across tools.gsvalab.com and home.gsvalab.com.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            color: "#8E929B",
            fontSize: 18,
          }}
        >
          <span>gsvalab.com</span>
          <span>·</span>
          <span>tools.gsvalab.com</span>
          <span>·</span>
          <span>home.gsvalab.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
