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
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #172B40 0%, #112134 52%, #0D1A2B 100%)",
        overflow: "hidden",
      }}
    >
      {/* Ambient radial glow (brighter, cleaner cyber-slate atmosphere) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            mode === "variable" || mode === "outro"
              ? `radial-gradient(ellipse at 50% 34%, rgba(255, 198, 56, 0.20) 0%, rgba(0, 245, 160, 0.11) 40%, rgba(13, 26, 43, 0) 74%)`
              : mode === "fixed"
                ? `radial-gradient(ellipse at 50% 34%, rgba(56, 189, 248, 0.20) 0%, rgba(13, 26, 43, 0) 72%)`
                : `radial-gradient(ellipse at 50% 36%, rgba(0, 245, 160, 0.16) 0%, rgba(56, 189, 248, 0.10) 44%, rgba(13, 26, 43, 0) 74%)`,
        }}
      />

      {/* Clean CSS Oscilloscope technical grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(125, 211, 252, 0.055) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(125, 211, 252, 0.055) 1px, transparent 1px),
            linear-gradient(to right, rgba(125, 211, 252, 0.115) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(125, 211, 252, 0.115) 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
          backgroundPosition: `0px ${driftY}px`,
        }}
      />

      {/* Gentle framing vignette (keeps overall canvas open & bright) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 64%, rgba(8, 16, 28, 0.36) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
