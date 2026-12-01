import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BN_COLORS, BN_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 2: Classic Classroom Experiment — Everyone Rates It 4.3 / 5! (f=300..512)
 * Plainspoken, compact stagger (~0.9s between top card and star meter), continuous float widths.
 */
export const Scene2ClassRating: React.FC = () => {
  const frame = useCurrentFrame();

  const headerEnter = interpolate(frame, [300, 314], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const topEnter = interpolate(frame, [310, 328], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  // Compact stagger (~0.9s after top card settles)
  const ratingEnter = interpolate(frame, [354, 372], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Smooth continuous float score climbing 0 -> 4.3 (out of 5.0)
  const scoreFloat = interpolate(frame, [378, 456], [0, 4.3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const scorePct = (scoreFloat / 5.0) * 100;

  const starBeats = [384, 400, 416, 432, 448];

  const cheer1 = interpolate(frame, [432, 446], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });
  const cheer2 = interpolate(frame, [452, 468], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 20,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [-16, 0])}px`,
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor: BN_COLORS.goldSoft,
            border: `1.5px solid ${BN_COLORS.goldBright}`,
            color: BN_COLORS.goldBright,
            fontFamily: BN_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          心理学经典实验
        </div>

        {/* Upper Card: Professor Hands Out "Personalized" Reports */}
        <div
          style={{
            opacity: topEnter,
            scale: `${interpolate(topEnter, [0, 1], [0.9, 1])}`,
            width: "100%",
            padding: "30px 34px",
            borderRadius: 30,
            backgroundColor: BN_COLORS.cardBg,
            border: `2px solid ${BN_COLORS.cardBorder}`,
            boxShadow: "0 16px 40px rgba(16, 16, 52, 0.36)",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          {/* Crisp Report Card Vector */}
          <svg width={170} height={184} viewBox="0 0 170 184" style={{ flexShrink: 0 }}>
            <rect
              x={16}
              y={10}
              width={138}
              height={164}
              rx={20}
              fill="#F8F5FF"
              stroke={BN_COLORS.goldBright}
              strokeWidth={4}
            />
            <rect x={40} y={34} width={90} height={14} rx={7} fill={BN_COLORS.lilac} />
            <rect x={36} y={66} width={98} height={10} rx={5} fill="#B8B0DA" />
            <rect x={36} y={88} width={82} height={10} rx={5} fill="#B8B0DA" />
            <rect x={36} y={110} width={94} height={10} rx={5} fill="#B8B0DA" />
            <circle cx={126} cy={144} r={18} fill={BN_COLORS.gold} />
            <path
              d="M118 144 L124 150 L135 138"
              fill="none"
              stroke={BN_COLORS.inkDark}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                fontFamily: BN_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: BN_COLORS.white,
                lineHeight: 1.35,
              }}
            >
              给全班发了一份
              <br />
              <span style={{ color: BN_COLORS.goldBright }}>「专属」性格报告</span>
            </div>
            <div
              style={{
                fontFamily: BN_FONTS.sans,
                fontSize: 26,
                color: BN_COLORS.lavenderMuted,
                fontWeight: 700,
              }}
            >
              然后请大家给准确度打分（满分 5 分）
            </div>
          </div>
        </div>

        {/* Lower Card: 4.3 / 5.0 Star Rating Explosion */}
        <div
          style={{
            opacity: ratingEnter,
            translate: `0px ${interpolate(ratingEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            padding: "36px 34px 34px 34px",
            borderRadius: 32,
            backgroundColor: BN_COLORS.cardBgStrong,
            border: `2px solid ${BN_COLORS.goldBright}88`,
            boxShadow: "0 16px 44px rgba(255, 209, 102, 0.20)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: BN_FONTS.sans,
              fontSize: 28,
              fontWeight: 800,
              color: BN_COLORS.lavenderLight,
              letterSpacing: 2,
            }}
          >
            全班平均打出超高分
          </div>

          {/* Big Numeric Score */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
            <span
              style={{
                fontFamily: BN_FONTS.mono,
                fontSize: 120,
                fontWeight: 900,
                color: BN_COLORS.goldBright,
                lineHeight: 1,
                textShadow: "0 0 36px rgba(255, 209, 102, 0.65)",
              }}
            >
              {scoreFloat.toFixed(1)}
            </span>
            <span
              style={{
                fontFamily: BN_FONTS.sans,
                fontSize: 40,
                fontWeight: 800,
                color: BN_COLORS.lavenderMuted,
              }}
            >
              / 5.0 分
            </span>
          </div>

          {/* 5 Glowing Rating Stars */}
          <div style={{ display: "flex", gap: 20 }}>
            {starBeats.map((bf, idx) => {
              const pop = interpolate(frame, [bf, bf + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.back(1.6)),
              });
              const isHalf = idx === 4;
              return (
                <svg
                  key={`rstar-${idx}`}
                  width={76}
                  height={76}
                  viewBox="0 0 64 64"
                  style={{ scale: `${0.75 + 0.25 * pop}` }}
                >
                  <path
                    d="M32 4 L40 22 L60 24 L45 38 L49 58 L32 48 L15 58 L19 38 L4 24 L24 22 Z"
                    fill={
                      pop > 0.1
                        ? isHalf
                          ? "rgba(255, 209, 102, 0.45)"
                          : BN_COLORS.gold
                        : "rgba(255, 255, 255, 0.14)"
                    }
                    stroke={BN_COLORS.goldBright}
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                  />
                </svg>
              );
            })}
          </div>

          {/* Continuous Float Accuracy Meter */}
          <div
            style={{
              width: "100%",
              height: 20,
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${scorePct.toFixed(3)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${BN_COLORS.lilac} 0%, ${BN_COLORS.gold} 60%, ${BN_COLORS.goldBright} 100%)`,
                boxShadow: "0 0 18px rgba(255, 209, 102, 0.65)",
              }}
            />
          </div>

          {/* Student Reaction Bubbles */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                opacity: cheer1,
                scale: `${interpolate(cheer1, [0, 1], [0.8, 1])}`,
                padding: "14px 28px",
                borderRadius: 999,
                backgroundColor: BN_COLORS.lilacSoft,
                border: `1.5px solid ${BN_COLORS.lilacBright}`,
                fontFamily: BN_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: BN_COLORS.white,
              }}
            >
              “太准了吧！”
            </div>
            <div
              style={{
                opacity: cheer2,
                scale: `${interpolate(cheer2, [0, 1], [0.8, 1])}`,
                padding: "14px 28px",
                borderRadius: 999,
                backgroundColor: BN_COLORS.coralSoft,
                border: `1.5px solid ${BN_COLORS.coralBright}`,
                fontFamily: BN_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: BN_COLORS.white,
              }}
            >
              “简直在偷窥我！”
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
