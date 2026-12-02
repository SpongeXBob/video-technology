import React from "react";
import { AbsoluteFill } from "remotion";
import { COVER_CONFIGS, CoverTopicId } from "./coverConfigs";
import { CoverHeroIcon } from "./CoverIcons";

export interface DouyinCoverProps {
  topic?: CoverTopicId;
}

const FONT_SANS =
  '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif';

/**
 * Unified Douyin Science Channel Cover Template (1080×1920).
 * All core elements sit strictly inside the centered 3:4 profile crop box (top 270..bottom 270),
 * so every episode aligns seamlessly in a 3-column Douyin homepage grid!
 */
export const DouyinCover: React.FC<DouyinCoverProps> = ({
  topic = "doorway",
}) => {
  const cfg = COVER_CONFIGS[topic];

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${cfg.bgTop} 0%, ${cfg.bgMid} 52%, ${cfg.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Radiant Centered Aura */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 48%, ${cfg.auraColor} 0%, rgba(0, 0, 0, 0) 70%)`,
        }}
      />

      {/* Signature Subtle Architectural Grid (shared channel DNA) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.048) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.048) 1px, transparent 1px),
            linear-gradient(to right, rgba(255, 255, 255, 0.105) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.105) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
        }}
      />

      {/* Subtle Framing Card inside exact 3:4 Douyin Profile Grid Crop (1080×1440 centered -> top:240..bottom:240) */}
      <div
        style={{
          position: "absolute",
          top: 276,
          bottom: 276,
          left: 74,
          right: 74,
          borderRadius: 48,
          backgroundColor: "rgba(255, 255, 255, 0.055)",
          border: `2.5px solid ${cfg.accentBorder}`,
          boxShadow: `0 24px 64px rgba(0, 0, 0, 0.34), inset 0 0 42px ${cfg.accentSoft}`,
          padding: "56px 48px 58px 48px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* 1. Uniform Series Header Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "14px 36px",
            borderRadius: 999,
            backgroundColor: cfg.accentSoft,
            border: `2px solid ${cfg.accent}`,
            color: cfg.accent,
            fontFamily: FONT_SANS,
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: 4,
          }}
        >
          <span>✦</span>
          <span>{cfg.seriesTag}</span>
          <span>✦</span>
        </div>

        {/* 2. Huge Thumbnail-Legible 2-Line Hook Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 88,
              fontWeight: 900,
              color: "#FFFFFF",
              letterSpacing: 3,
              lineHeight: 1.15,
              textShadow: "0 8px 28px rgba(0, 0, 0, 0.38)",
            }}
          >
            {cfg.titleLine1}
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 92,
              fontWeight: 900,
              color: "#FFF1A8",
              letterSpacing: 3,
              lineHeight: 1.15,
              textShadow: `0 0 40px ${cfg.auraColor}, 0 8px 24px rgba(0, 0, 0, 0.42)`,
            }}
          >
            {cfg.titleLine2}
          </div>
        </div>

        {/* 3. Large Bespoke Center Illustration Medallion */}
        <div
          style={{
            width: 440,
            height: 410,
            borderRadius: 44,
            backgroundColor: "rgba(10, 20, 38, 0.30)",
            border: "2px solid rgba(255, 255, 255, 0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 18px 46px rgba(0, 0, 0, 0.28), inset 0 0 36px ${cfg.accentSoft}`,
          }}
        >
          <CoverHeroIcon topic={topic} />
        </div>

        {/* 4. Bottom Unified Golden Topic Stamp + Crisp 1-Line Subhook */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <div
            style={{
              width: "88%",
              padding: "24px 36px",
              borderRadius: 28,
              background: "linear-gradient(90deg, #FFD166 0%, #FFF2AA 100%)",
              color: "#14233C",
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: 14,
              textAlign: "center",
              boxShadow: "0 12px 42px rgba(255, 209, 102, 0.48)",
              boxSizing: "border-box",
            }}
          >
            {cfg.stampLabel}
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 36,
              fontWeight: 800,
              color: "rgba(255, 255, 255, 0.90)",
              letterSpacing: 3,
              textAlign: "center",
            }}
          >
            {cfg.subHook}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
