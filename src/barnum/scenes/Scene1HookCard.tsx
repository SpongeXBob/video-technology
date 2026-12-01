import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BN_COLORS, BN_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 1: Interactive Hook — "Look at this card, is it literally YOU?" (f=0..300)
 * Super plainspoken & instant Douyin relatability:
 * - f=2..70:   Centered hook: "测测准不准 / 看一眼这句话，是不是像极了你？"
 * - f=72..176: Glowing "你的专属性格卡" rises center stage with 3 punchy universal traits
 * - f=177..300: Plot twist reveal: "觉得超准？其实 90% 的人都这么觉得！" + golden stamp "巴 纳 姆 效 应"
 */
export const Scene1HookCard: React.FC = () => {
  const frame = useCurrentFrame();

  const line1Enter = interpolate(frame, [1, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const line2Enter = interpolate(frame, [24, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });

  const morphProgress = interpolate(frame, [62, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const heroOpacity = interpolate(frame, [65, 73], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillOpacity = interpolate(frame, [71, 79], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2: "你的专属性格卡"
  const cardEnter = interpolate(frame, [75, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const cardFadeOut = interpolate(frame, [170, 182], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 3: 90% Crowd Twist + "巴 纳 姆 效 应" Stamp
  const twistEnter = interpolate(frame, [177, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const pctFloat = interpolate(frame, [186, 232], [0, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const badgeStamp = interpolate(frame, [255, 272], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  const traits = [
    { text: "表面开朗，其实内心很敏感", start: 84 },
    { text: "平时很理性，偶尔又会纠结", start: 108 },
    { text: "渴望被认可，又怕麻烦别人", start: 132 },
  ];

  return (
    <AbsoluteFill>
      {/* Top Reminder Pill */}
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 22,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          display: "flex",
          justifyContent: "center",
          opacity: pillOpacity,
          scale: `${interpolate(morphProgress, [0, 1], [1.2, 1])}`,
          translate: `0px ${interpolate(morphProgress, [0, 1], [56, 0])}px`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: BN_COLORS.lilacSoft,
            border: `1.5px solid ${BN_COLORS.lilacBright}`,
            color: BN_COLORS.lilacBright,
            fontFamily: BN_FONTS.sans,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 1.5,
          }}
        >
          为什么星座测试，总觉得准得离谱？
        </div>
      </div>

      {/* Phase 1: Opening Hero Hook */}
      {frame < 75 && (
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
            textAlign: "center",
            gap: 30,
            opacity: heroOpacity,
            scale: `${interpolate(morphProgress, [0, 1], [1, 0.52])}`,
            translate: `0px ${interpolate(morphProgress, [0, 1], [0, -320])}px`,
          }}
        >
          <div
            style={{
              opacity: line1Enter,
              padding: "10px 28px",
              borderRadius: 999,
              backgroundColor: BN_COLORS.goldSoft,
              border: `1.5px solid ${BN_COLORS.goldBright}`,
              color: BN_COLORS.goldBright,
              fontFamily: BN_FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            测测准不准
          </div>

          <div
            style={{
              opacity: line1Enter,
              translate: `0px ${interpolate(line1Enter, [0, 1], [30, 0])}px`,
              fontFamily: BN_FONTS.sans,
              fontSize: 66,
              fontWeight: 900,
              color: BN_COLORS.white,
              letterSpacing: 2,
            }}
          >
            看一眼这张性格卡，
          </div>

          <div
            style={{
              opacity: line2Enter,
              scale: `${interpolate(line2Enter, [0, 1], [0.85, 1])}`,
              fontFamily: BN_FONTS.sans,
              fontSize: 68,
              fontWeight: 900,
              color: BN_COLORS.goldBright,
              letterSpacing: 2,
              textShadow: "0 0 36px rgba(255, 209, 102, 0.55)",
            }}
          >
            是不是像极了你？
          </div>
        </div>
      )}

      {/* Phase 2: "你的专属性格卡" (f=75..182) */}
      {frame >= 75 && frame < 184 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 88,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            opacity: cardEnter * cardFadeOut,
            scale: `${interpolate(cardEnter, [0, 1], [0.9, 1])}`,
          }}
        >
          <div
            style={{
              width: "100%",
              padding: "42px 38px 46px 38px",
              borderRadius: 36,
              background:
                "linear-gradient(160deg, rgba(72, 66, 148, 0.94) 0%, rgba(44, 46, 106, 0.96) 100%)",
              border: `2.5px solid ${BN_COLORS.goldBright}99`,
              boxShadow:
                "0 20px 56px rgba(16, 16, 52, 0.48), 0 0 42px rgba(255, 209, 102, 0.20)",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 32,
            }}
          >
            {/* Glowing Constellation Medallion */}
            <svg width={96} height={96} viewBox="0 0 96 96">
              <circle
                cx={48}
                cy={48}
                r={42}
                fill="rgba(255, 209, 102, 0.16)"
                stroke={BN_COLORS.goldBright}
                strokeWidth={2.5}
              />
              <path
                d="M48 16 L54 42 L80 48 L54 54 L48 80 L42 54 L16 48 L42 42 Z"
                fill={BN_COLORS.goldBright}
              />
            </svg>

            <div
              style={{
                fontFamily: BN_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                color: BN_COLORS.goldBright,
                letterSpacing: 3,
              }}
            >
              你的专属性格分析
            </div>

            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 22,
              }}
            >
              {traits.map((t, idx) => {
                const show = interpolate(frame, [t.start, t.start + 14], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                });
                return (
                  <div
                    key={`trait-${idx}`}
                    style={{
                      opacity: show,
                      translate: `0px ${interpolate(show, [0, 1], [18, 0])}px`,
                      padding: "20px 26px",
                      borderRadius: 20,
                      backgroundColor: "rgba(255, 255, 255, 0.09)",
                      border: "1.5px solid rgba(255, 242, 170, 0.32)",
                      fontFamily: BN_FONTS.sans,
                      fontSize: 36,
                      fontWeight: 800,
                      color: BN_COLORS.white,
                      textAlign: "center",
                    }}
                  >
                    “{t.text}”
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Phase 3: Plot Twist — 90% of People Agree! + "巴 纳 姆 效 应" (f=177..300) */}
      {frame >= 177 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 96,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            opacity: twistEnter,
          }}
        >
          <div
            style={{
              fontFamily: BN_FONTS.sans,
              fontSize: 48,
              fontWeight: 900,
              color: BN_COLORS.white,
              textAlign: "center",
              lineHeight: 1.35,
              letterSpacing: 1.5,
            }}
          >
            觉得说得超准？
            <br />
            其实 <span style={{ color: BN_COLORS.coralBright }}>90% 的人</span>都觉得在说自己！
          </div>

          {/* Crowd Match Ring (10 silhouettes, 9 glowing!) */}
          <div
            style={{
              width: "100%",
              padding: "32px 34px",
              borderRadius: 30,
              backgroundColor: BN_COLORS.cardBg,
              border: `2px solid ${BN_COLORS.cardBorder}`,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <span
                style={{
                  fontFamily: BN_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 800,
                  color: BN_COLORS.lavenderLight,
                }}
              >
                套在全人类身上都成立
              </span>
              <span
                style={{
                  fontFamily: BN_FONTS.mono,
                  fontSize: 66,
                  fontWeight: 900,
                  color: BN_COLORS.coralBright,
                  lineHeight: 1,
                }}
              >
                {Math.round(pctFloat)}%
              </span>
            </div>

            {/* Continuous Float Progress Bar */}
            <div
              style={{
                width: "100%",
                height: 22,
                borderRadius: 99,
                backgroundColor: "rgba(255, 255, 255, 0.14)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${pctFloat.toFixed(3)}%`,
                  height: "100%",
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${BN_COLORS.lilac} 0%, ${BN_COLORS.coralBright} 55%, ${BN_COLORS.goldBright} 100%)`,
                  boxShadow: "0 0 18px rgba(255, 107, 147, 0.6)",
                }}
              />
            </div>

            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {Array.from({ length: 10 }).map((_, idx) => {
                const lit = idx < 9 && pctFloat >= (idx + 1) * 9.5;
                return (
                  <div
                    key={`crowd-${idx}`}
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: "50%",
                      backgroundColor: lit
                        ? BN_COLORS.goldSoft
                        : "rgba(255, 255, 255, 0.08)",
                      border: `2px solid ${
                        lit ? BN_COLORS.goldBright : "rgba(255, 255, 255, 0.22)"
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width={34} height={34} viewBox="0 0 38 38">
                      <circle
                        cx={19}
                        cy={13}
                        r={7}
                        fill={lit ? "#FFFFFF" : "#9E97C6"}
                      />
                      <path
                        d="M7 33 C7 23 31 23 31 33"
                        fill={lit ? BN_COLORS.gold : "#6B6599"}
                      />
                    </svg>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Golden Stamp: 巴 纳 姆 效 应 */}
          <div
            style={{
              opacity: badgeStamp,
              scale: `${interpolate(badgeStamp, [0, 1], [1.35, 1])}`,
              padding: "20px 56px",
              borderRadius: 24,
              background: `linear-gradient(90deg, ${BN_COLORS.gold} 0%, ${BN_COLORS.goldBright} 100%)`,
              color: BN_COLORS.inkDark,
              fontFamily: BN_FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: 10,
              boxShadow: "0 12px 42px rgba(255, 209, 102, 0.52)",
            }}
          >
            巴 纳 姆 效 应
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
