import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS, SAFE_AREA } from "../theme";

export interface EditorialBeat {
  id: string;
  startFrame: number;
  endFrame: number;
  eyebrow: string;
  headline: string;
  highlight?: string;
  subline?: string;
  accent: "green" | "teal" | "gold";
}

interface EditorialCaptionCardProps {
  beats: EditorialBeat[];
}

export const EditorialCaptionCard: React.FC<EditorialCaptionCardProps> = ({
  beats,
}) => {
  const frame = useCurrentFrame();
  const active = beats.find(
    (b) => frame >= b.startFrame && frame <= b.endFrame
  );
  if (!active) return null;

  const accentColor =
    active.accent === "gold"
      ? COLORS.goldBright
      : active.accent === "teal"
        ? COLORS.tealFixed
        : COLORS.neonGreen;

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

  // Split headline around highlight keyword for crisp luminous emphasis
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
            textShadow: `0 0 22px ${accentColor}88`,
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
          backgroundColor: "rgba(7, 11, 20, 0.88)",
          border: `1.5px solid ${accentColor}55`,
          borderRadius: 24,
          padding: "18px 28px 20px 28px",
          boxSizing: "border-box",
          boxShadow: `0 14px 40px rgba(0, 0, 0, 0.7), 0 0 24px ${accentColor}1A`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 8,
        }}
      >
        {/* Eyebrow Pill */}
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 2,
            color: accentColor,
            opacity: 0.92,
          }}
        >
          {active.eyebrow}
        </div>

        {/* Punchy 1-line Headline */}
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 42,
            fontWeight: 900,
            color: COLORS.white,
            lineHeight: 1.28,
            letterSpacing: 1,
          }}
        >
          {renderHeadline()}
        </div>

        {/* Optional concise subline */}
        {active.subline && (
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 24,
              fontWeight: 500,
              color: COLORS.slateLight,
              opacity: 0.86,
              letterSpacing: 0.5,
            }}
          >
            {active.subline}
          </div>
        )}
      </div>
    </div>
  );
};
