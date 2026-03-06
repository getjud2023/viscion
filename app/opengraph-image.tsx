import { ImageResponse } from "next/og";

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
          background:
            "radial-gradient(circle at 18% 18%, rgba(120,129,255,0.35), transparent 30%), linear-gradient(135deg, #081124 0%, #0d1a3d 50%, #1a2a64 100%)",
          color: "white",
          padding: "58px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 999,
              background: "#4349C8",
              border: "4px solid #F5F5F7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="58" height="58" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M97 144C183 214 256 325 320 449C368 393 418 314 466 211" stroke="#F5F5F7" strokeWidth="58" strokeLinecap="square" strokeLinejoin="round"/>
              <circle cx="257" cy="133" r="30" fill="#F5F5F7"/>
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: "0.24em" }}>VISCION</span>
            <span style={{ fontSize: 18, letterSpacing: "0.34em", opacity: 0.78 }}>TECHNOLOGY INC.</span>
          </div>
        </div>

        <div style={{ maxWidth: 900, display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 58, lineHeight: 1.1, fontWeight: 700 }}>
            Trusted Partner for Web, App,
            and Software Development
          </div>
          <div style={{ fontSize: 28, opacity: 0.88 }}>Balanga, Bataan, Philippines</div>
        </div>
      </div>
    ),
    size,
  );
}
