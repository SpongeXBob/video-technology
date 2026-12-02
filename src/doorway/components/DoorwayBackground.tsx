import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DW_COLORS } from "../theme";

export type DoorwayBgMode = "hook" | "exp" | "compare" | "folder" | "outro";

interface DoorwayBackgroundProps {
  mode: DoorwayBgMode;
}

const MOTES = [
  { x: 14, y: 18, r: 5, speed: 0.28, phase: 0.4 },
  { x: 84, y: 22, r: 4, speed: 0.22, phase: 1.7 },
  { x: 24, y: 46, r: 5.5, speed: 0.20, phase: 2.9 },
  { x: 78, y: 50, r: 4.5, speed: 0.25, phase: 4.1 },
  { x: 50, y: 30, r: 3.5, speed: 0.30, phase: 1.3 },
  { x: 86, y: 74, r: 4.8, speed: 0.21, phase: 5.0 },
  { x: 18, y: 78, r: 4.0, speed: 0.24, phase: 0.9 },
];

export const DoorwayBackground: React.FC<DoorwayBackgroundProps> = ({
  mode,
}) => {
  const frame = useCurrentFrame();
  const driftY = (frame * 0.26) % 120;

  const aura =
    mode === "hook"
      ? "radial-gradient(ellipse at 50% 34%, rgba(255, 175, 92, 0.26) 0%, rgba(45, 212, 191, 0.14) 46%, rgba(21, 54, 70, 0) 76%)"
      : mode === "exp"
        ? "radial-gradient(ellipse at 50% 32%, rgba(56, 189, 248, 0.24) 0%, rgba(255, 175, 92, 0.14) 46%, rgba(21, 54, 70, 0) 76%)"
        : mode === "compare"
          ? "radial-gradient(ellipse at 50% 52%, rgba(255, 159, 67, 0.22) 0%, rgba(45, 212, 191, 0.18) 46%, rgba(21, 54, 70, 0) 78%)"
          : mode === "folder"
            ? "radial-gradient(ellipse at 50% 36%, rgba(255, 209, 102, 0.24) 0%, rgba(45, 212, 191, 0.16) 46%, rgba(21, 54, 70, 0) 76%)"
            : "radial-gradient(ellipse at 50% 34%, rgba(45, 212, 191, 0.24) 0%, rgba(255, 209, 102, 0.22) 42%, rgba(21, 54, 70, 0) 76%)";

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${DW_COLORS.bgTop} 0%, ${DW_COLORS.bgMid} 52%, ${DW_COLORS.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: aura }} />

      {/* Crisp warm architectural floorplan grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${DW_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to bottom, ${DW_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to right, ${DW_COLORS.gridMajor} 1px, transparent 1px),
            linear-gradient(to bottom, ${DW_COLORS.gridMajor} 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
          backgroundPosition: `0px ${driftY}px`,
        }}
      />

      {MOTES.map((m, idx) => {
        const yOff = Math.sin(frame * 0.03 * m.speed + m.phase) * 26;
        const xOff = Math.cos(frame * 0.022 * m.speed + m.phase) * 16;
        const opacity = 0.22 + 0.18 * Math.sin(frame * 0.05 + m.phase);
        const col = idx % 2 === 0 ? DW_COLORS.amberBright : DW_COLORS.mintBright;
        return (
          <div
            key={`dmote-${idx}`}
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
            "radial-gradient(ellipse at center, transparent 66%, rgba(12, 34, 46, 0.28) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
