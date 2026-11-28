import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

interface TechBackgroundProps {
  mode: "neutral" | "skinner" | "fixed" | "variable" | "outro";
}

export const TechBackground: React.FC<TechBackgroundProps> = ({ mode }) => {
  const frame = useCurrentFrame();

  // Seamless ambient grid drift (matches majorGrid 120px period)
  const driftY = (frame * 0.35) % 120;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg, overflow: "hidden" }}>
      {/* Ambient radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            mode === "variable"
              ? `radial-gradient(circle at 50% 34%, rgba(255, 184, 0, 0.12) 0%, rgba(0, 245, 160, 0.06) 38%, rgba(5, 8, 15, 0) 72%)`
              : mode === "fixed"
                ? `radial-gradient(circle at 50% 34%, rgba(56, 189, 248, 0.10) 0%, rgba(5, 8, 15, 0) 68%)`
                : `radial-gradient(circle at 50% 40%, rgba(0, 245, 160, 0.09) 0%, rgba(5, 8, 15, 0) 68%)`,
        }}
      />

      {/* Clean CSS Oscilloscope technical grid (no nested SVG pattern compositing bugs) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to bottom, ${COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to right, ${COLORS.gridMajor} 1px, transparent 1px),
            linear-gradient(to bottom, ${COLORS.gridMajor} 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
          backgroundPosition: `0px ${driftY}px`,
        }}
      />

      {/* Subtle vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(2, 4, 8, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
