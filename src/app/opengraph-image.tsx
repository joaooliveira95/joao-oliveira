import { ImageResponse } from "next/og";

export const alt = "João Oliveira — Independent Developer and Creative Engineer";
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
          justifyContent: "space-between",
          background: "#F5F3EE",
          color: "#171717",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: "0.18em", fontWeight: 700 }}>
          JOÃO OLIVEIRA
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", fontSize: 74, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.95 }}>
            Digital experiences.
          </div>
          <div style={{ display: "flex", fontSize: 74, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.95 }}>
            Built with purpose.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24 }}>
          <div style={{ width: 42, height: 14, background: "#B8753D", borderRadius: 3 }} />
          Independent developer and creative engineer · Portugal
        </div>
      </div>
    ),
    { ...size },
  );
}
