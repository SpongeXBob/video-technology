import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { WB_COLORS } from "../theme";

export type ArcticBgMode = "trap" | "harvard" | "rebound" | "loop" | "outro";

interface ArcticBackgroundProps {
  mode: ArcticBgMode;
}

const SNOW_FLAKES = [
  { x: 12, y: 16, r: 5.0, speed: 0.32, phase: 0.5 },
  { x: 84, y: 20, r: 4.0, speed: 0.24, phase: 1.9 },
  { x: 24, y: 42, r: 6.0, speed: 0.20, phase: 3.2 },
  { x: 76, y: 48, r: 4.2, speed: 0.28, phase: 4.5 },
  { x: 52, y: 28, r: 3.5, speed: 0.34, phase: 2.1 },
  { x: 88, y: 74, r: 5.2, speed: 0.22, phase: 5.2 },
  { x: 16, y: 78, r: 4.4, speed: 0.26, phase: 1.2 },
  { x: 62, y: 68, r: 4.6, speed: 0.23, phase: 3.7 },
  { x: 38, y: 84, r: 3.8, speed: 0.29, phase: 0.9 },
];

export const ArcticBackground: React.FC<ArcticBackgroundProps> = ({ mode }) => {
  const frame = useCurrentFrame();
  const driftY = (frame * 0.28) % 120;

  const ambientGlow =
    mode === "trap"
      ? "radial-gradient(ellipse at 50% 34%, rgba(255, 130, 168, 0.24) 0%, rgba(125, 211, 252, 0.16) 46%, rgba(26, 50, 82, 0) 76%)"
      : mode === "harvard"
        ? "radial-gradient(ellipse at 50% 30%, rgba(125, 211, 252, 0.26) 0%, rgba(255, 255, 255, 0.10) 44%, rgba(26, 50, 82, 0) 76%)"
        : mode === "rebound"
          ? "radial-gradient(ellipse at 50% 52%, rgba(255, 107, 147, 0.20) 0%, rgba(56, 189, 248, 0.18) 46%, rgba(26, 50, 82, 0) 78%)"
          : mode === "loop"
            ? "radial-gradient(ellipse at 50% 36%, rgba(56, 189, 248, 0.26) 0%, rgba(255, 130, 168, 0.16) 44%, rgba(26, 50, 82, 0) 76%)"
            : "radial-gradient(ellipse at 50% 34%, rgba(110, 231, 183, 0.22) 0%, rgba(255, 209, 102, 0.22) 40%, rgba(26, 50, 82, 0) 76%)";

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${WB_COLORS.bgTop} 0%, ${WB_COLORS.bgMid} 52%, ${WB_COLORS.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Bright luminous aurora sky wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: ambientGlow,
        }}
      />

      {/* Crisp frost architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${WB_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to bottom, ${WB_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to right, ${WB_COLORS.gridMajor} 1px, transparent 1px),
            linear-gradient(to bottom, ${WB_COLORS.gridMajor} 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
          backgroundPosition: `0px ${driftY}px`,
        }}
      />

      {/* Gentle drifting arctic snowlight particles */}
      {SNOW_FLAKES.map((flake, idx) => {
        const yOff = Math.sin(frame * 0.03 * flake.speed + flake.phase) * 28;
        const xOff = Math.cos(frame * 0.024 * flake.speed + flake.phase) * 18;
        const opacity = 0.20 + 0.18 * Math.sin(frame * 0.05 + flake.phase);
        const col =
          idx % 3 === 0
            ? WB_COLORS.white
            : idx % 3 === 1
              ? WB_COLORS.iceBright
              : WB_COLORS.pinkBright;
        return (
          <div
            key={`snow-${idx}`}
            style={{
              position: "absolute",
              left: `${flake.x}%`,
              top: `${flake.y}%`,
              width: flake.r * 2,
              height: flake.r * 2,
              borderRadius: "50%",
              backgroundColor: col,
              opacity,
              boxShadow: `0 0 ${flake.r * 4}px ${col}`,
              translate: `${xOff}px ${yOff}px`,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* Very soft edge vignette keeping canvas bright and breathable */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 66%, rgba(16, 32, 56, 0.28) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
