import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PolarBearIcon } from "../components/CuteVectors";
import { SAFE_AREA, WB_COLORS, WB_FONTS } from "../theme";

/**
 * Act 3: Visual Shock Comparison — "随便你想" vs "拼命别想" (f=512..847, 11.2s)
 * Strictly follows AGENTS.md:
 * - Compact staggered reveal (~0.8s breath from f=568 to f=592, zero dead empty screen!)
 * - 100% continuous floating-point CSS widths (zero integer-rounding micro-stutter!)
 * - Pure Chinese, zero tiny clutter, single focal flow.
 */
export const Scene3ReboundMeter: React.FC = () => {
  const frame = useCurrentFrame();

  // Top Panel: "随便你想" (calm low baseline)
  const topEnter = interpolate(frame, [512, 526], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const topBarFloat = interpolate(frame, [520, 566], [0, 32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Bottom Panel: "拼命别想" enters right on beat f=592 (only ~0.85s breath!)
  const bottomEnter = interpolate(frame, [592, 608], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const bottomBarFloat = interpolate(frame, [602, 650], [0, 92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const reboundMultiplier = interpolate(frame, [602, 650], [1.0, 2.4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Center Golden Punchline on beat f=719
  const punchStamp = interpolate(frame, [717, 733], [0, 1], {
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
          justifyContent: "center",
          gap: 32,
        }}
      >
        {/* TOP PANEL: Allow Yourself to Think (Calm Glacier Cyan) */}
        <div
          style={{
            opacity: topEnter,
            translate: `0px ${interpolate(topEnter, [0, 1], [-22, 0])}px`,
            width: "100%",
            padding: "30px 32px 28px 32px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(42, 82, 126, 0.90) 0%, rgba(33, 66, 106, 0.92) 100%)",
            border: `2px solid ${WB_COLORS.iceBright}88`,
            boxShadow: "0 14px 36px rgba(14, 30, 56, 0.34)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  fontFamily: WB_FONTS.sans,
                  fontSize: 25,
                  fontWeight: 800,
                  color: WB_COLORS.iceBright,
                  letterSpacing: 1.5,
                }}
              >
                第一组 · 允许随便想
              </div>
              <div
                style={{
                  fontFamily: WB_FONTS.sans,
                  fontSize: 38,
                  fontWeight: 900,
                  color: WB_COLORS.white,
                }}
              >
                顺其自然，反而很快忘掉
              </div>
            </div>

            <div
              style={{
                padding: "10px 22px",
                borderRadius: 16,
                backgroundColor: WB_COLORS.iceSoft,
                border: `1.5px solid ${WB_COLORS.iceBright}`,
                fontFamily: WB_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: WB_COLORS.iceBright,
                whiteSpace: "nowrap",
              }}
            >
              低频闪过
            </div>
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
                width: `${topBarFloat.toFixed(3)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${WB_COLORS.ice} 0%, ${WB_COLORS.iceBright} 100%)`,
                boxShadow: `0 0 16px ${WB_COLORS.ice}`,
              }}
            />
          </div>

          {/* Visual Bear Count Row: Only 2 calm bears */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              height: 82,
            }}
          >
            {[0, 1].map((idx) => {
              const show = interpolate(
                frame,
                [528 + idx * 14, 540 + idx * 14],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              return (
                <div
                  key={`calm-b-${idx}`}
                  style={{
                    opacity: show,
                    scale: `${interpolate(show, [0, 1], [0.6, 1])}`,
                  }}
                >
                  <PolarBearIcon size={76} highlight={false} />
                </div>
              );
            })}
            <span
              style={{
                marginLeft: 8,
                fontFamily: WB_FONTS.sans,
                fontSize: 24,
                fontWeight: 700,
                color: WB_COLORS.snowMuted,
              }}
            >
              偶尔想起，很快翻篇
            </span>
          </div>
        </div>

        {/* Center Contrast Divider -> Golden Punchline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 68,
            opacity: bottomEnter,
          }}
        >
          {frame < 715 ? (
            <div
              style={{
                padding: "10px 34px",
                borderRadius: 999,
                backgroundColor: WB_COLORS.cardBgStrong,
                border: `1.5px solid ${WB_COLORS.cardBorder}`,
                color: WB_COLORS.goldBright,
                fontFamily: WB_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              真实实验对比
            </div>
          ) : (
            <div
              style={{
                opacity: punchStamp,
                scale: `${interpolate(punchStamp, [0, 1], [1.28, 1])}`,
                padding: "16px 42px",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${WB_COLORS.gold} 0%, ${WB_COLORS.goldBright} 100%)`,
                color: WB_COLORS.inkDark,
                fontFamily: WB_FONTS.sans,
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 0 36px rgba(255, 209, 102, 0.55)",
              }}
            >
              强行压抑，反而让念头翻倍反弹！
            </div>
          )}
        </div>

        {/* BOTTOM PANEL: Forced Suppression (Coral-Pink Rebound!) */}
        <div
          style={{
            opacity: bottomEnter,
            translate: `0px ${interpolate(bottomEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            padding: "30px 32px 28px 32px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(84, 52, 92, 0.90) 0%, rgba(56, 54, 96, 0.92) 100%)",
            border: `2px solid ${WB_COLORS.pinkBright}99`,
            boxShadow: "0 14px 40px rgba(255, 107, 147, 0.24)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  fontFamily: WB_FONTS.sans,
                  fontSize: 25,
                  fontWeight: 800,
                  color: WB_COLORS.pinkBright,
                  letterSpacing: 1.5,
                }}
              >
                第二组 · 拼命压抑别想
              </div>
              <div
                style={{
                  fontFamily: WB_FONTS.sans,
                  fontSize: 38,
                  fontWeight: 900,
                  color: WB_COLORS.white,
                }}
              >
                越硬憋着，反弹越凶猛
              </div>
            </div>

            <div
              style={{
                fontFamily: WB_FONTS.mono,
                fontSize: 66,
                fontWeight: 900,
                color: WB_COLORS.pinkBright,
                lineHeight: 1,
                textShadow: "0 0 28px rgba(255, 107, 147, 0.72)",
                whiteSpace: "nowrap",
              }}
            >
              {reboundMultiplier.toFixed(1)}×
            </div>
          </div>

          {/* Continuous Float Progress Bar (zero quantization stutter!) */}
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
                width: `${bottomBarFloat.toFixed(3)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${WB_COLORS.pink} 0%, ${WB_COLORS.goldBright} 100%)`,
                boxShadow: `0 0 18px ${WB_COLORS.pink}`,
              }}
            />
          </div>

          {/* 7 Energetic Bouncing White Bears flooding the mind! */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              height: 82,
            }}
          >
            {Array.from({ length: 7 }).map((_, idx) => {
              const pop = interpolate(
                frame,
                [606 + idx * 6, 616 + idx * 6],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.back(1.6)),
                }
              );
              const bounce = Math.sin(frame * 0.22 + idx * 1.1) * 5;
              return (
                <div
                  key={`reb-b-${idx}`}
                  style={{
                    opacity: pop,
                    scale: `${interpolate(pop, [0, 1], [0.4, 1])}`,
                    translate: `0px ${bounce}px`,
                  }}
                >
                  <PolarBearIcon size={82} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
