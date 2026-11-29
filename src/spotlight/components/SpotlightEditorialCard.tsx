import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

export type SpotlightAccent = "gold" | "sky" | "coral" | "mint";

export interface SpotlightEditorialBeat {
  id: string;
  startFrame: number;
  endFrame: number;
  eyebrow: string;
  headline: string;
  highlight?: string;
  subline?: string;
  accent: SpotlightAccent;
}

interface SpotlightEditorialCardProps {
  beats: SpotlightEditorialBeat[];
}

export const SpotlightEditorialCard: React.FC<SpotlightEditorialCardProps> = ({
  beats,
}) => {
  const frame = useCurrentFrame();
  const active = beats.find(
    (b) => frame >= b.startFrame && frame <= b.endFrame
  );
  if (!active) return null;

  const accentColor =
    active.accent === "gold"
      ? SPOTLIGHT_COLORS.goldBright
      : active.accent === "coral"
        ? SPOTLIGHT_COLORS.coralBright
        : active.accent === "mint"
          ? SPOTLIGHT_COLORS.mintBright
          : SPOTLIGHT_COLORS.skyBright;

  const enter = interpolate(
    frame,
    [active.startFrame, active.startFrame + 9],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }
  );

  const exit = interpolate(
    frame,
    [active.endFrame - 7, active.endFrame],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = Math.min(enter, exit);
  const translateY = interpolate(enter, [0, 1], [18, 0]);
  const scale = interpolate(enter, [0, 1], [0.96, 1]);

  const renderHeadline = () => {
    if (!active.highlight || !active.headline.includes(active.highlight)) {
      return active.headline;
    }
    const parts = active.headline.split(active.highlight);
    return (
      <>
        {parts[0]}
        <span
          style={{
            color: accentColor,
            textShadow: `0 0 22px ${accentColor}77`,
          }}
        >
          {active.highlight}
        </span>
        {parts.slice(1).join(active.highlight)}
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_AREA.left,
        width: SAFE_AREA.width,
        bottom: SAFE_AREA.bottom + 20,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
        opacity,
        translate: `0px ${translateY}px`,
        scale: `${scale}`,
      }}
    >
      <div
        style={{
          width: "100%",
          background:
            "linear-gradient(180deg, rgba(40, 64, 106, 0.92) 0%, rgba(27, 45, 78, 0.94) 100%)",
          border: `1.5px solid ${accentColor}66`,
          borderRadius: 24,
          padding: "18px 28px 20px 28px",
          boxSizing: "border-box",
          boxShadow: `0 14px 36px rgba(10, 20, 40, 0.42), 0 0 28px ${accentColor}24, inset 0 1px 0 rgba(255, 255, 255, 0.16)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            fontFamily: SPOTLIGHT_FONTS.mono,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 2,
            color: accentColor,
          }}
        >
          {active.eyebrow}
        </div>

        <div
          style={{
            fontFamily: SPOTLIGHT_FONTS.sans,
            fontSize: 40,
            fontWeight: 900,
            color: SPOTLIGHT_COLORS.white,
            lineHeight: 1.28,
            letterSpacing: 0.8,
          }}
        >
          {renderHeadline()}
        </div>

        {active.subline && (
          <div
            style={{
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 23,
              fontWeight: 500,
              color: SPOTLIGHT_COLORS.iceLight,
              opacity: 0.92,
              letterSpacing: 0.4,
            }}
          >
            {active.subline}
          </div>
        )}
      </div>
    </div>
  );
};
