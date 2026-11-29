import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SPOTLIGHT_COLORS } from "../theme";

export type SpotlightBgMode = "hook" | "experiment" | "compare" | "godview" | "outro";

interface SpotlightBackgroundProps {
  mode: SpotlightBgMode;
}

const DUST_MOTES = [
  { x: 14, y: 18, r: 4.5, speed: 0.28, phase: 0.4 },
  { x: 82, y: 24, r: 3.5, speed: 0.22, phase: 1.8 },
  { x: 26, y: 46, r: 5.5, speed: 0.19, phase: 3.1 },
  { x: 74, y: 52, r: 4.0, speed: 0.25, phase: 4.2 },
  { x: 48, y: 31, r: 3.2, speed: 0.30, phase: 2.3 },
  { x: 88, y: 72, r: 5.0, speed: 0.20, phase: 5.0 },
  { x: 18, y: 76, r: 3.8, speed: 0.24, phase: 1.1 },
  { x: 60, y: 66, r: 4.2, speed: 0.21, phase: 3.9 },
];

export const SpotlightBackground: React.FC<SpotlightBackgroundProps> = ({
  mode,
}) => {
  const frame = useCurrentFrame();
  const driftY = (frame * 0.3) % 120;

  const ambientGradient =
    mode === "godview"
      ? "radial-gradient(ellipse at 50% 34%, rgba(255, 218, 120, 0.28) 0%, rgba(96, 165, 250, 0.16) 44%, rgba(22, 37, 64, 0) 76%)"
      : mode === "outro"
        ? "radial-gradient(ellipse at 50% 36%, rgba(110, 231, 183, 0.20) 0%, rgba(255, 218, 120, 0.18) 38%, rgba(22, 37, 64, 0) 74%)"
        : mode === "compare"
          ? "radial-gradient(ellipse at 50% 28%, rgba(255, 107, 139, 0.16) 0%, rgba(56, 189, 248, 0.18) 46%, rgba(22, 37, 64, 0) 78%)"
          : mode === "experiment"
            ? "radial-gradient(ellipse at 50% 32%, rgba(56, 189, 248, 0.22) 0%, rgba(125, 211, 252, 0.10) 42%, rgba(22, 37, 64, 0) 74%)"
            : "radial-gradient(ellipse at 50% 24%, rgba(255, 209, 102, 0.24) 0%, rgba(56, 189, 248, 0.14) 44%, rgba(22, 37, 64, 0) 76%)";

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${SPOTLIGHT_COLORS.bgTop} 0%, ${SPOTLIGHT_COLORS.bgMid} 52%, ${SPOTLIGHT_COLORS.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Bright luminous upper stage skywash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: ambientGradient,
        }}
      />

      {/* Crisp light-blue editorial architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${SPOTLIGHT_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to bottom, ${SPOTLIGHT_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to right, ${SPOTLIGHT_COLORS.gridMajor} 1px, transparent 1px),
            linear-gradient(to bottom, ${SPOTLIGHT_COLORS.gridMajor} 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
          backgroundPosition: `0px ${driftY}px`,
        }}
      />

      {/* Floating gentle golden stage dust motes */}
      {DUST_MOTES.map((mote, idx) => {
        const yOffset = Math.sin(frame * 0.03 * mote.speed + mote.phase) * 26;
        const xOffset = Math.cos(frame * 0.022 * mote.speed + mote.phase) * 16;
        const pulse = 0.22 + 0.18 * Math.sin(frame * 0.05 + mote.phase);
        return (
          <div
            key={`mote-${idx}`}
            style={{
              position: "absolute",
              left: `${mote.x}%`,
              top: `${mote.y}%`,
              width: mote.r * 2,
              height: mote.r * 2,
              borderRadius: "50%",
              backgroundColor:
                idx % 2 === 0 ? SPOTLIGHT_COLORS.goldBright : SPOTLIGHT_COLORS.skyBright,
              opacity: pulse,
              boxShadow: `0 0 ${mote.r * 4}px ${
                idx % 2 === 0 ? SPOTLIGHT_COLORS.gold : SPOTLIGHT_COLORS.sky
              }`,
              translate: `${xOffset}px ${yOffset}px`,
              pointerEvents: "none",
            }}
          />
        );
      })}

      {/* Very gentle edge framing (keeps overall scene bright & open) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 64%, rgba(14, 24, 44, 0.34) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
