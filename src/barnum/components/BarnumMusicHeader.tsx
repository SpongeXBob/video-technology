import React from "react";
import { useCurrentFrame } from "remotion";
import bgmData from "../../data/bgm_beats.json";
import { BN_COLORS, BnAccent, SAFE_AREA } from "../theme";

interface BarnumMusicHeaderProps {
  accent: BnAccent;
}

const energies = bgmData.frameEnergy as number[];

export const BarnumMusicHeader: React.FC<BarnumMusicHeaderProps> = ({
  accent,
}) => {
  const frame = useCurrentFrame();
  const energy = energies[Math.min(frame, energies.length - 1)] ?? 0.25;
  const barColor =
    accent === "gold"
      ? BN_COLORS.goldBright
      : accent === "coral"
        ? BN_COLORS.coralBright
        : accent === "sky"
          ? BN_COLORS.skyBright
          : accent === "mint"
            ? BN_COLORS.mintBright
            : BN_COLORS.lilacBright;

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
        const dist = Math.abs(idx - mid) / mid;
        const shape = 1 - dist * 0.65;
        const ripple = 0.55 + 0.45 * Math.sin(frame * 0.28 + idx * 0.75);
        const h = Math.max(4, 4 + energy * 18 * shape * ripple);
        return (
          <div
            key={`bneq-${idx}`}
            style={{
              width: 3.5,
              height: h,
              borderRadius: 99,
              backgroundColor: barColor,
              opacity: 0.44 + 0.50 * shape * energy,
              boxShadow: energy > 0.45 ? `0 0 10px ${barColor}99` : "none",
            }}
          />
        );
      })}
    </div>
  );
};
