import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Share image shown when a link to the site is posted on LinkedIn, X, Slack, etc.
// Colours are literal because this renders outside the page's CSS; they mirror
// --color-primary, --brand-cyan and --color-on-dark in globals.css.
export const alt = `${site.name} — Microsoft Azure AI Partner`;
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0A1A2F 0%, #01239d 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#0991df" }}>
          Microsoft Azure AI Partner
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>
          {site.name}
        </div>
        <div style={{ display: "flex", marginTop: 32, fontSize: 34, lineHeight: 1.35, color: "#d1d5dc", maxWidth: 940 }}>
          Modern IT solutions for secure, regulated, and mission-critical environments
        </div>
      </div>
    ),
    size,
  );
}
