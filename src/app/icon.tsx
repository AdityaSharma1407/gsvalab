import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#090A0C",
          borderRadius: 108,
          border: "8px solid rgba(255,255,255,0.1)",
        }}
      >
        <svg
          width="320"
          height="320"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="6"
            y="6"
            width="52"
            height="52"
            rx="14"
            stroke="#262A33"
            strokeWidth="3"
          />
          <path
            d="M20 22H44V29H27V35H38V29H44V42H20V22Z"
            fill="#F5F5F7"
          />
          <rect x="38" y="29" width="6" height="13" fill="#CCFF00" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
