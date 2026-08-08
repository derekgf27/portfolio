import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.name} — Software Engineer`;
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
          padding: 80,
          background: "#050505",
          color: "#fafafa",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 320,
            background:
              "radial-gradient(circle at 50% 0%, rgba(34,197,94,0.22), transparent 70%)",
          }}
        />
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -1.5 }}>
          Derek Garcia
        </div>
        <div style={{ marginTop: 16, fontSize: 36, color: "#22c55e", fontWeight: 600 }}>
          Software Engineer
        </div>
        <div style={{ marginTop: 28, fontSize: 24, color: "#a1a1aa", maxWidth: 800 }}>
          Analytics platforms · Ops tools · Custom client websites
        </div>
      </div>
    ),
    { ...size }
  );
}
