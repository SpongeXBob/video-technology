import React from "react";
import { useCurrentFrame } from "remotion";
import bgmData from "../data/bgm_beats.json";
import { COLORS, SAFE_AREA } from "../theme";

interface MusicReactiveHeaderProps {
  accent: "green" | "teal" | "gold";
}

const energies = bgmData.frameEnergy as number[];

/**
 * Ultra-minimal centered audio-reactive hairline equalizer right below the Dynamic Island margin.
 * Pure visual rhythm — zero text, zero distracting blinking alerts.
 */
export const MusicReactiveHeader: React.FC<MusicReactiveHeaderProps> = ({
  accent,
}) => {
  const frame = useCurrentFrame();
  const energy = energies[Math.min(frame, energies.length - 1)] ?? 0.25;
  const barColor =
    accent === "gold"
      ? COLORS.goldBright
      : accent === "teal"
        ? COLORS.tealFixed
        : COLORS.neonGreen;

  const barCount = 15;
  const mid = (barCount - 1) / 2;

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_AREA.top - 22,
        left: SAFE_AREA.left,
        width: SAFE_AREA.width,
        height: 22,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {Array.from({ length: barCount }).map((_, idx) => {
        const dist = Math.abs(idx - mid) / mid; // 0 at center, 1 at edges
        const shape = 1 - dist * 0.68;
        const ripple = 0.55 + 0.45 * Math.sin(frame * 0.28 + idx * 0.75);
        const h = Math.max(4, Math.round(4 + energy * 18 * shape * ripple));
        return (
          <div
            key={`eq-${idx}`}
            style={{
              width: 3.5,
              height: h,
              borderRadius: 99,
              backgroundColor: barColor,
              opacity: 0.35 + 0.5 * shape * energy,
              boxShadow: energy > 0.5 ? `0 0 8px ${barColor}88` : "none",
            }}
          />
        );
      })}
    </div>
  );
};
