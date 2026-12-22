import { ImageResponse } from "next/og";
import { site } from "@/config/site";

// Imagem que aparece quando o link do site é compartilhado (WhatsApp, LinkedIn etc.).
export const alt = `${site.nome} — ${site.assinatura}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Imagem() {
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
          background: "#11101c",
          backgroundImage:
            "radial-gradient(circle at 10% 0%, rgba(85,65,232,.55), transparent 45%), radial-gradient(circle at 100% 100%, rgba(240,77,173,.4), transparent 45%)",
          color: "#f1eff8",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="124" height="80" viewBox="0 0 62 40">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5541E8" />
              <stop offset=".5" stopColor="#3478FF" />
              <stop offset="1" stopColor="#F04DAD" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#g)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 4v30h16" />
            <path d="M36 34 46 4l10 30M40 23h12" />
          </g>
          <circle cx="29" cy="33" r="3" fill="#F04458" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#aaa6c3", textTransform: "uppercase" }}>
            {`${site.nome} — ${site.assinatura}`}
          </div>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>{site.titulo}</div>
        </div>
      </div>
    ),
    size,
  );
}
