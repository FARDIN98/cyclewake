import { ImageResponse } from "next/og";

export const alt = "Cyclewake — Sleep-cycle smart alarm";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Branded social-share card. Rendered by Satori (next/og) — kept self-contained
 * (no external fonts/images) so it builds without any network access. Every
 * container with multiple children sets display:flex, as Satori requires.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "76px",
          background:
            "radial-gradient(120% 100% at 50% -10%, #17122a 0%, #0b0912 46%, #050507 100%)",
          color: "#F5F3FF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <svg width="62" height="62" viewBox="0 0 32 32">
            <path fill="#a78bfa" d="M22 4a12 12 0 1 0 6 22 10 10 0 0 1-6-18z" />
            <circle cx="24.5" cy="8" r="1.4" fill="#DDD6FE" />
            <circle cx="27.5" cy="12.5" r="1" fill="#DDD6FE" />
            <circle cx="21" cy="11" r="0.8" fill="#DDD6FE" />
          </svg>
          <div style={{ fontSize: "38px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Cyclewake
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "40px",
            fontSize: "78px",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
          }}
        >
          <div style={{ display: "flex" }}>Wake up refreshed,</div>
          <div style={{ display: "flex" }}>not groggy.</div>
        </div>

        <div style={{ display: "flex", fontSize: "31px", color: "#9491a3", marginTop: "30px" }}>
          Times your alarm to the end of a sleep cycle.
        </div>

        <div style={{ display: "flex", gap: "14px", marginTop: "40px" }}>
          {["No account", "No ads", "Works offline"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: "24px",
                color: "#DDD6FE",
                border: "1px solid rgba(167,139,250,0.35)",
                background: "rgba(124,58,237,0.12)",
                borderRadius: "100px",
                padding: "10px 24px",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
