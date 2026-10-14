import { ImageResponse } from "next/og";
export const alt = "Math Learning Map — Math is a network, not a list.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        background: "#f5f3ee",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 80,
        color: "#171817",
      }}
    >
      <div style={{ fontSize: 22, color: "#963b32" }}>
        OPEN LAB 001 / POLYU EDUCATION DESIGN LAB
      </div>
      <div style={{ fontSize: 84, marginTop: 90, letterSpacing: -4 }}>
        Math is a network,
      </div>
      <div style={{ fontSize: 84, color: "#b76d36" }}>not a list.</div>
      <div style={{ fontSize: 24, marginTop: 65 }}>
        MATH LEARNING MAP · AN OPEN EXPLORATION
      </div>
    </div>,
    size,
  );
}
