import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS, SAFE_AREA } from "../theme";

/**
 * Scene 2 (Global frames 246..504):
 * b03_skinner_a (250..353): "心理学家斯金纳做过一个著名实验："
 *   - "斯金纳" (274..292)
 * b04_skinner_b (357..498): "把两只鸽子放进箱子，啄一下按钮，就会掉出食物。"
 *   - "两只鸽子" (365..385)
 *   - "啄一下按钮" (416..443) -> pigeon pecks & button lights up!
 *   - "掉出食物" (458..481) -> food pellet drops down chute into tray!
 */
export const Scene2Skinner: React.FC = () => {
  const frame = useCurrentFrame(); // Global frame via composition

  const titleEnter = interpolate(frame, [252, 274], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const boxesEnter = interpolate(frame, [345, 378], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Pecking animation peaking right around frame 425 ("啄一下按钮")
  const peckAngle = interpolate(
    frame,
    [412, 424, 434, 446],
    [0, 26, 26, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.3, 0, 0.2, 1),
    }
  );

  const buttonGlow = interpolate(frame, [422, 428, 455], [0, 1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Food pellet dropping right at frame 458..484 ("就会掉出食物")
  const pelletY = interpolate(frame, [456, 476], [0, 118], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.85, 0.4),
  });
  const pelletOpacity = interpolate(frame, [454, 458], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const renderChamber = (
    label: string,
    sub: string,
    accent: string,
    isRandom: boolean
  ) => (
    <div
      style={{
        width: "100%",
        height: 336,
        borderRadius: 26,
        backgroundColor: "#08101E",
        border: `2px solid ${accent}88`,
        boxShadow: `0 12px 34px rgba(0,0,0,0.55), inset 0 0 28px ${accent}14`,
        position: "relative",
        padding: "20px 24px",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Chamber header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 28,
            fontWeight: 800,
            color: accent,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 700,
            padding: "5px 14px",
            borderRadius: 999,
            backgroundColor: `${accent}20`,
            border: `1px solid ${accent}66`,
            color: accent,
          }}
        >
          {sub}
        </span>
      </div>

      {/* Blueprint SVG Schematic */}
      <svg width="100%" height="236" viewBox="0 0 820 250">
        {/* Floor line */}
        <line
          x1="20"
          y1="224"
          x2="800"
          y2="224"
          stroke="rgba(148,163,184,0.35)"
          strokeWidth="2"
        />

        {/* Stylized geometric Pigeon wireframe */}
        <g transform={`translate(210, 155) rotate(${peckAngle}, 40, -10)`}>
          {/* Body */}
          <ellipse
            cx="0"
            cy="20"
            rx="56"
            ry="34"
            fill="rgba(226,232,240,0.08)"
            stroke={COLORS.slateLight}
            strokeWidth="3"
          />
          {/* Head */}
          <circle
            cx="50"
            cy="-18"
            r="24"
            fill="rgba(226,232,240,0.12)"
            stroke={COLORS.slateLight}
            strokeWidth="3"
          />
          {/* Eye */}
          <circle cx="58" cy="-22" r="4" fill={accent} />
          {/* Beak */}
          <polygon points="73,-24 98,-15 73,-9" fill={accent} />
          {/* Legs */}
          <line x1="-10" y1="52" x2="-10" y2="69" stroke={COLORS.slate} strokeWidth="3" />
          <line x1="12" y1="52" x2="12" y2="69" stroke={COLORS.slate} strokeWidth="3" />
        </g>

        {/* Tactile Peck Button Panel */}
        <g transform="translate(360, 96)">
          <rect
            x="0"
            y="0"
            width="24"
            height="128"
            rx="6"
            fill="#111C30"
            stroke="rgba(148,163,184,0.4)"
            strokeWidth="2"
          />
          {/* Glowing button target */}
          <rect
            x="-10"
            y="24"
            width="16"
            height="42"
            rx="6"
            fill={accent}
            opacity={0.45 + 0.55 * buttonGlow}
          />
          {buttonGlow > 0.2 && (
            <circle
              cx="-2"
              cy="45"
              r={26 * buttonGlow}
              fill="none"
              stroke={accent}
              strokeWidth="3"
              opacity={1 - buttonGlow * 0.5}
            />
          )}
          <text
            x="40"
            y="52"
            fill={COLORS.slateLight}
            fontSize="22"
            fontFamily={FONTS.sans}
            fontWeight="700"
          >
            按钮 TRIGGER
          </text>
        </g>

        {/* Reward Dispenser Chute */}
        <g transform="translate(595, 22)">
          <rect
            x="0"
            y="0"
            width="136"
            height="62"
            rx="12"
            fill="rgba(15,23,42,0.85)"
            stroke={accent}
            strokeWidth="2"
          />
          <text
            x="68"
            y="38"
            textAnchor="middle"
            fill={accent}
            fontSize="22"
            fontFamily={FONTS.sans}
            fontWeight="700"
          >
            {isRandom ? "随机大奖 ?" : "食物仓 100%"}
          </text>

          {/* Drop tube */}
          <line
            x1="68"
            y1="62"
            x2="68"
            y2="180"
            stroke={`${accent}55`}
            strokeWidth="2"
            strokeDasharray="6 6"
          />

          {/* Falling Food Pellet */}
          <g transform={`translate(68, ${72 + pelletY})`} opacity={pelletOpacity}>
            <circle
              cx="0"
              cy="0"
              r={isRandom ? 15 : 12}
              fill={accent}
              style={{ filter: `drop-shadow(0 0 12px ${accent})` }}
            />
            {isRandom && (
              <text
                x="0"
                y="6"
                textAnchor="middle"
                fill="#05080F"
                fontSize="18"
                fontWeight="900"
              >
                ?
              </text>
            )}
          </g>

          {/* Food Tray */}
          <path
            d="M 24 196 L 112 196 L 98 202 L 38 202 Z"
            fill={accent}
            opacity="0.7"
          />
        </g>
      </svg>
    </div>
  );

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 16,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 200,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        {/* Header Title */}
        <div
          style={{
            opacity: titleEnter,
            translate: `0px ${interpolate(titleEnter, [0, 1], [24, 0])}px`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 22,
              color: COLORS.neonGreen,
              letterSpacing: 2,
              fontWeight: 700,
            }}
          >
            CLASSIC EXPERIMENT · 1938
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 64,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: 2,
            }}
          >
            斯金纳箱实验
            <span
              style={{
                fontSize: 30,
                color: COLORS.slate,
                fontWeight: 600,
                marginLeft: 18,
              }}
            >
              Skinner Box
            </span>
          </div>
        </div>

        {/* Two Experimental Chambers */}
        <div
          style={{
            opacity: boxesEnter,
            translate: `0px ${interpolate(boxesEnter, [0, 1], [40, 0])}px`,
            display: "flex",
            flexDirection: "column",
            gap: 28,
            marginTop: 12,
          }}
        >
          {renderChamber("A 组 · 固定奖赏", "每次啄都给糖", COLORS.tealFixed, false)}
          {renderChamber("B 组 · 变比率强化", "随机掉落大奖", COLORS.gold, true)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
