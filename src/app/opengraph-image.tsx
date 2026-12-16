import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/site";
import { getTitleParts } from "@/lib/headline";

const { role, focus, availability } = getTitleParts();

export const alt = `${profile.name} — ${siteConfig.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f5f4f2";
const INK = "#1a1917";
const MUTED = "#7b766d";
const ACCENT = "#8c4555";
const LINE = "#e3e0da";

/** Social preview card (LinkedIn, X, Slack…), rendered at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          backgroundColor: PAPER,
          color: INK,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 60,
                height: 60,
                borderRadius: 16,
                border: `2px solid ${ACCENT}`,
                fontSize: 24,
                color: ACCENT,
              }}
            >
              MB
            </div>
            <div style={{ display: "flex", fontSize: 24, color: MUTED }}>Portfolio</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              color: MUTED,
              padding: "10px 20px",
              borderRadius: 999,
              border: `1px solid ${LINE}`,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 6, background: ACCENT }} />
            {availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, letterSpacing: -4, lineHeight: 1 }}>{profile.name}</div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 38, color: INK }}>
            {`${role} — ${focus}`}
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 28, lineHeight: 1.4, color: MUTED, maxWidth: 1000 }}>
            {profile.headline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26 }}>
          <span style={{ color: MUTED }}>Capgemini Engineering · AnalyseImpacte</span>
          <span style={{ color: LINE }}>|</span>
          <span style={{ color: MUTED, textDecoration: "line-through" }}>3–5 days</span>
          <span style={{ color: ACCENT }}>→</span>
          <span style={{ color: ACCENT }}>&lt; 10 min</span>
        </div>
      </div>
    ),
    size,
  );
}
