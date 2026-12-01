import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BN_COLORS } from "../theme";

export type StarlightBgMode = "hook" | "class" | "stack" | "decode" | "outro";

interface StarlightBackgroundProps {
  mode: StarlightBgMode;
}

const STARS = [
  { x: 14, y: 15, size: 12, speed: 0.06, phase: 0.3 },
  { x: 85, y: 19, size: 10, speed: 0.05, phase: 1.5 },
  { x: 22, y: 38, size: 14, speed: 0.07, phase: 2.7 },
  { x: 80, y: 44, size: 11, speed: 0.06, phase: 4.1 },
  { x: 48, y: 26, size: 9, speed: 0.08, phase: 1.9 },
  { x: 88, y: 71, size: 13, speed: 0.05, phase: 5.0 },
  { x: 15, y: 74, size: 11, speed: 0.06, phase: 0.8 },
  { x: 64, y: 80, size: 10, speed: 0.07, phase: 3.4 },
];

export const StarlightBackground: React.FC<StarlightBackgroundProps> = ({
  mode,
}) => {
  const frame = useCurrentFrame();
  const driftY = (frame * 0.26) % 120;

  const glow =
    mode === "hook"
      ? "radial-gradient(ellipse at 50% 34%, rgba(192, 132, 252, 0.28) 0%, rgba(255, 209, 102, 0.16) 44%, rgba(32, 34, 82, 0) 76%)"
      : mode === "class"
        ? "radial-gradient(ellipse at 50% 32%, rgba(255, 209, 102, 0.26) 0%, rgba(192, 132, 252, 0.16) 46%, rgba(32, 34, 82, 0) 76%)"
        : mode === "stack"
          ? "radial-gradient(ellipse at 50% 44%, rgba(255, 107, 147, 0.24) 0%, rgba(255, 209, 102, 0.18) 46%, rgba(32, 34, 82, 0) 78%)"
          : mode === "decode"
            ? "radial-gradient(ellipse at 50% 36%, rgba(56, 189, 248, 0.24) 0%, rgba(192, 132, 252, 0.18) 46%, rgba(32, 34, 82, 0) 76%)"
            : "radial-gradient(ellipse at 50% 34%, rgba(110, 231, 183, 0.22) 0%, rgba(255, 209, 102, 0.24) 40%, rgba(32, 34, 82, 0) 76%)";

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${BN_COLORS.bgTop} 0%, ${BN_COLORS.bgMid} 52%, ${BN_COLORS.bgBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Dreamy luminous celestial aura */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: glow,
        }}
      />

      {/* Crisp fine lavender-white grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, ${BN_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to bottom, ${BN_COLORS.gridMinor} 1px, transparent 1px),
            linear-gradient(to right, ${BN_COLORS.gridMajor} 1px, transparent 1px),
            linear-gradient(to bottom, ${BN_COLORS.gridMajor} 1px, transparent 1px)
          `,
          backgroundSize: "30px 30px, 30px 30px, 120px 120px, 120px 120px",
          backgroundPosition: `0px ${driftY}px`,
        }}
      />

      {/* Twinkling 4-point celestial sparkles */}
      {STARS.map((s, idx) => {
        const twinkle = 0.24 + 0.42 * (0.5 + 0.5 * Math.sin(frame * s.speed + s.phase));
        const scale = 0.8 + 0.35 * Math.sin(frame * s.speed + s.phase);
        const col = idx % 2 === 0 ? BN_COLORS.goldBright : BN_COLORS.lilacBright;
        return (
          <svg
            key={`star-${idx}`}
            width={s.size * 2}
            height={s.size * 2}
            viewBox="0 0 24 24"
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              opacity: twinkle,
              scale: `${scale}`,
              pointerEvents: "none",
            }}
          >
            <path
              d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
              fill={col}
            />
          </svg>
        );
      })}

      {/* Very soft edge vignette keeping canvas bright and open */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 66%, rgba(20, 20, 56, 0.28) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
