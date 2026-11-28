import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS, SAFE_AREA, VoiceBeat } from "../theme";

interface KineticSubtitlesProps {
  beats: VoiceBeat[];
}

function isWordHighlighted(wordText: string, highlights: string[]): boolean {
  if (!wordText.trim()) return false;
  return highlights.some((h) => h.includes(wordText) || wordText.includes(h));
}

export const KineticSubtitles: React.FC<KineticSubtitlesProps> = ({ beats }) => {
  const frame = useCurrentFrame();

  const activeBeat = beats.find(
    (b) => frame >= b.startFrame - 3 && frame <= b.endFrame + 10
  );

  if (!activeBeat) return null;

  const entryProgress = interpolate(
    frame,
    [activeBeat.startFrame - 3, activeBeat.startFrame + 6],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }
  );

  const exitProgress = interpolate(
    frame,
    [activeBeat.endFrame + 2, activeBeat.endFrame + 10],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = Math.min(entryProgress, exitProgress);
  const translateY = interpolate(entryProgress, [0, 1], [16, 0]);

  const highlightColor =
    activeBeat.scene === "variable" || activeBeat.scene === "outro" || activeBeat.scene === "hook"
      ? COLORS.goldBright
      : activeBeat.scene === "fixed"
        ? COLORS.tealFixed
        : COLORS.neonGreen;

  return (
    <div
      style={{
        position: "absolute",
        left: SAFE_AREA.left,
        width: SAFE_AREA.width,
        // Strictly above Douyin's 280px bottom UI exclusion zone!
        bottom: SAFE_AREA.bottom + 24,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 50,
        opacity,
        translate: `0px ${translateY}px`,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(6, 10, 18, 0.84)",
          border: `1px solid rgba(255, 255, 255, 0.12)`,
          borderRadius: 20,
          padding: "18px 28px",
          boxShadow: "0 12px 36px rgba(0, 0, 0, 0.65)",
          maxWidth: SAFE_AREA.width,
          textAlign: "center",
          lineHeight: 1.42,
          fontFamily: FONTS.sans,
          fontSize: 44,
          fontWeight: 700,
          letterSpacing: 1,
        }}
      >
        {activeBeat.words.map((w, idx) => {
          const isSpoken = frame >= w.startFrame;
          const isCurrent = frame >= w.startFrame && frame <= w.endFrame + 2;
          const highlighted = isWordHighlighted(w.text, activeBeat.highlights);
          const nextWord = activeBeat.words[idx + 1];
          const hasClausePause =
            nextWord && nextWord.startFrame - w.endFrame >= 4;

          const color = !isSpoken
            ? "rgba(226, 232, 240, 0.42)"
            : highlighted
              ? highlightColor
              : COLORS.white;

          const textShadow =
            isSpoken && highlighted
              ? `0 0 18px ${highlightColor}88`
              : isCurrent
                ? "0 0 12px rgba(255,255,255,0.4)"
                : "none";

          return (
            <span
              key={`${activeBeat.id}-w-${idx}`}
              style={{
                color,
                textShadow,
                display: "inline-block",
                scale: isCurrent && highlighted ? "1.07" : "1",
                marginRight: hasClausePause ? 18 : 0,
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
