import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SC_COLORS } from "../theme";

export type SunkCostBgMode = "hook" | "exp" | "compare" | "scale" | "outro";

interface SunkCostBackgroundProps {
  mode: SunkCostBgMode;
}

const MOTES = [
  { x: 14, y: 18, r: 5, speed: 0.27, phase: 0.3 },
  { x: 84, y: 24, r: 4.2, speed: 0.22, phase: 1.8 },
  { x: 22, y: 48, r: 5.4, speed: 0.21, phase: 2.9 },
  { x: 78, y: 52, r: 4.5, speed: 0.26, phase: 4.2 },
  { x: 52, y: 28, r: 3.6, speed: 0.30, phase: 1.2 },
  { x: 86, y: 74, r: 4.8, speed: 0.20, phase: 5.1 },
  { x: 18, y: 78, r: 4.0, speed: 0.25, phase: 0.8 },
];

export const SunkCostBackground: React.FC<SunkCostBackgroundProps> = ({
  mode,
}) => {
  const frame = useCurrentFrame();
  const driftY = (frame * 0.26) % 120;

  const aura =
    mode === "hook"
      ? "radial-gradient(ellipse at 50% 34%, rgba(255, 107, 122, 0.26) 0%, rgba(255, 209, 102, 0.16) 46%, rgba(48, 23, 41, 0) 76%)"
      : mode === "exp"
        ? "radial-gradient(ellipse at 50% 32%, rgba(96, 197, 250, 0.22) 0%, rgba(255, 209, 102, 0.16) 46%, rgba(48, 23, 41, 0) 76%)"
        : mode === "compare"
          ? "radial-gradient(ellipse at 50% 52%, rgba(255, 107, 122, 0.22) 0%, rgba(52, 211, 153, 0.18) 46%, rgba(48, 23, 41, 0) 78%)"
          : mode === "scale"
            ? "radial-gradient(ellipse at 50% 36%, rgba(255, 159, 90, 0.24) 0%, rgba(255, 107, 122, 0.16) 46%, rgba(48, 23, 41, 0) 76%)"
            : "radial-gradient(ellipse at 50% 34%, rgba(52, 211, 153, 0.25) 0%, rgba(255, 209, 102, 0.22) 44%, rgba(48, 23, 41, 0) 76%)";

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${SC_COLORS.bgTop} 0%, ${SC_COLORS.bgMid} 52%, ${SC_COLORS.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: aura }} />

      {/* Crisp luminous editorial grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${SC_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to bottom, ${SC_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to right, ${SC_COLORS.gridMajor} 1px, transparent 1px),
            linear-gradient(to bottom, ${SC_COLORS.gridMajor} 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
          backgroundPosition: `0px ${driftY}px`,
        }}
      />

      {MOTES.map((m, idx) => {
        const yOff = Math.sin(frame * 0.03 * m.speed + m.phase) * 26;
        const xOff = Math.cos(frame * 0.022 * m.speed + m.phase) * 16;
        const opacity = 0.22 + 0.18 * Math.sin(frame * 0.05 + m.phase);
        const col = idx % 2 === 0 ? SC_COLORS.goldBright : SC_COLORS.coralBright;
        return (
          <div
            key={`scmote-${idx}`}
            style={{
              position: "absolute",
              left: `${m.x}%`,
              top: `${m.y}%`,
              width: m.r * 2,
              height: m.r * 2,
              borderRadius: "50%",
              backgroundColor: col,
              opacity,
              boxShadow: `0 0 ${m.r * 4}px ${col}`,
              translate: `${xOff}px ${yOff}px`,
              pointerEvents: "none",
            }}
          />
        );
      })}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 66%, rgba(30, 12, 24, 0.26) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
