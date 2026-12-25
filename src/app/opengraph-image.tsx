import { ImageResponse } from "next/og";

export const alt = "Lumora Dental, thoughtful dental care";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// shortcut: a text card in brand colours, swap for the reception photograph once supplied.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 96, background: "#F8F6F1", color: "#35483B" }}>
        <div style={{ fontSize: 88 }}>Lumora Dental</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#30352F" }}>A brighter smile begins with a little care.</div>
        <div style={{ width: 160, height: 4, marginTop: 48, background: "#C5A46D" }} />
      </div>
    ),
    size,
  );
}
