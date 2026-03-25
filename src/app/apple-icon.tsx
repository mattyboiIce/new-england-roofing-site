import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          borderRadius: "36px",
          position: "relative",
        }}
      >
        {/* Roof shape */}
        <svg
          width="120"
          height="50"
          viewBox="0 0 120 50"
          fill="none"
          style={{ position: "absolute", top: "28px" }}
        >
          <path
            d="M60 5 L115 45 L105 45 L105 48 L15 48 L15 45 L5 45 Z"
            stroke="#FA6800"
            strokeWidth="5"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
        {/* NE text */}
        <div
          style={{
            fontSize: "72px",
            fontWeight: 900,
            color: "white",
            fontFamily: "Arial,Helvetica,sans-serif",
            letterSpacing: "-3px",
            marginTop: "20px",
          }}
        >
          NE
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
