import { ImageResponse } from "next/og"

export const alt = "Ricardo Madeira, Full Stack Developer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// The preview card shown when the site is shared on LinkedIn, Slack and
// similar. Colours match the dark theme.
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
          padding: 80,
          background: "#0b0f17",
          color: "#e6e9ef",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>
            Ricardo Madeira
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              padding: "14px 26px",
              border: "2px solid #2f7fe6",
              fontSize: 40,
              alignSelf: "flex-start",
            }}
          >
            Full Stack Developer
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 30, color: "#a3acba" }}>
          <div>React, Next.js, TypeScript · Python, FastAPI, .NET</div>
          <div style={{ marginTop: 12, color: "#5c9df0" }}>ricardomadeira.dev</div>
        </div>
      </div>
    ),
    size
  )
}
