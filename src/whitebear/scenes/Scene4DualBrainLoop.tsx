import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PolarBearIcon } from "../components/CuteVectors";
import { SAFE_AREA, WB_COLORS, WB_FONTS } from "../theme";

const RADAR_PINGS = [958, 1022, 1094, 1150, 1173];

/**
 * Act 4: Core Brain Mechanism — "压抑开关 × 检查雷达" Ironic Loop + Relatable Echoes (f=847..1349)
 * Single-focus pure-Chinese design:
 * - f=847..1210: Dual-system circular feedback loop where every radar check re-summons the White Bear!
 * - f=1212..1349: Relatable everyday life echoes (insomnia / cringe memory / midnight craving) + golden climax banner!
 */
export const Scene4DualBrainLoop: React.FC = () => {
  const frame = useCurrentFrame();

  const stageEnter = interpolate(frame, [847, 864], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Switch cleanly from Brain Loop -> Everyday Relatable Echoes at f=1212
  const loopOpacity = interpolate(frame, [1204, 1218], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const echoesOpacity = interpolate(frame, [1210, 1226], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pingCount = RADAR_PINGS.filter((f) => frame >= f).length;

  // Radar sweep continuous rotation angle
  const radarAngle = ((frame - 847) * 5.2) % 360;

  // Compute summon pulse whenever a radar ping triggers
  let bearPulse = 0;
  let pingWave = 0;
  for (const pf of RADAR_PINGS) {
    if (frame >= pf && frame <= pf + 22) {
      const dt = frame - pf;
      bearPulse = interpolate(dt, [0, 5, 20], [0, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      pingWave = interpolate(dt, [0, 22], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
    }
  }

  const climaxBanner = interpolate(frame, [1292, 1310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const lifeCards = [
    {
      emoji: "🌙",
      trigger: "睡前逼自己「快点睡」",
      result: "结果越躺越清醒",
      start: 1218,
      accent: WB_COLORS.iceBright,
    },
    {
      emoji: "😳",
      trigger: "逼自己「忘掉那次出糗」",
      result: "脑内高清循环播放",
      start: 1250,
      accent: WB_COLORS.pinkBright,
    },
    {
      emoji: "🍔",
      trigger: "减肥逼自己「别想宵夜」",
      result: "满脑子全是炸鸡烧烤",
      start: 1282,
      accent: WB_COLORS.goldBright,
    },
  ];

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
          gap: 28,
          opacity: stageEnter,
        }}
      >
        {/* Clean Pure-Chinese Perspective Pill */}
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor:
              frame < 1212 ? WB_COLORS.iceSoft : WB_COLORS.pinkSoft,
            border: `1.5px solid ${
              frame < 1212 ? WB_COLORS.iceBright : WB_COLORS.pinkBright
            }`,
            color: frame < 1212 ? WB_COLORS.iceBright : WB_COLORS.pinkBright,
            fontFamily: WB_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          {frame < 1212 ? "大脑里的死循环" : "生活中的真实写照"}
        </div>

        {/* Main Center Stage Box */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 880,
            borderRadius: 34,
            backgroundColor: "rgba(32, 60, 96, 0.80)",
            border: `2px solid ${
              frame >= 1295 ? WB_COLORS.goldBright : WB_COLORS.cardBorder
            }`,
            boxShadow:
              frame >= 1295
                ? "0 0 48px rgba(255, 209, 102, 0.32), inset 0 0 32px rgba(255, 209, 102, 0.10)"
                : "0 16px 40px rgba(14, 30, 56, 0.36)",
            overflow: "hidden",
            boxSizing: "border-box",
          }}
        >
          {/* PHASE 4A: Brain Control Loop (f=847..1218) */}
          {loopOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: loopOpacity,
                padding: "36px 36px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {/* Curving Loop Connecting Arrows SVG behind cards */}
              <svg
                width={800}
                height={880}
                viewBox="0 0 800 880"
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                }}
              >
                {/* Right downward flow: Suppress -> Radar */}
                <path
                  d="M652 215 C735 330 735 550 652 665"
                  fill="none"
                  stroke={WB_COLORS.pinkBright}
                  strokeWidth={5}
                  strokeDasharray="12 10"
                  opacity={0.78}
                />
                <polygon
                  points="642,672 672,664 654,642"
                  fill={WB_COLORS.pinkBright}
                />
                {/* Left upward flow: Radar -> Summons Bear -> Suppress */}
                <path
                  d="M148 665 C65 550 65 330 148 215"
                  fill="none"
                  stroke={WB_COLORS.iceBright}
                  strokeWidth={5}
                  strokeDasharray="12 10"
                  opacity={0.82}
                />
                <polygon
                  points="158,208 128,216 146,238"
                  fill={WB_COLORS.iceBright}
                />

                {/* Expanding Ping Ring around Center Bear */}
                {pingWave > 0.01 && (
                  <circle
                    cx={400}
                    cy={440}
                    r={90 + pingWave * 115}
                    fill="none"
                    stroke={WB_COLORS.pinkBright}
                    strokeWidth={4}
                    opacity={1 - pingWave}
                  />
                )}
              </svg>

              {/* TOP NODE: 压抑开关 */}
              <div
                style={{
                  width: 540,
                  padding: "22px 30px",
                  borderRadius: 24,
                  backgroundColor: "rgba(86, 52, 92, 0.92)",
                  border: `2.5px solid ${WB_COLORS.pinkBright}`,
                  boxShadow: "0 10px 28px rgba(255, 107, 147, 0.24)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  zIndex: 5,
                }}
              >
                <div
                  style={{
                    fontFamily: WB_FONTS.sans,
                    fontSize: 24,
                    fontWeight: 800,
                    color: WB_COLORS.pinkBright,
                    letterSpacing: 2,
                  }}
                >
                  系统一 · 压抑开关
                </div>
                <div
                  style={{
                    fontFamily: WB_FONTS.sans,
                    fontSize: 38,
                    fontWeight: 900,
                    color: WB_COLORS.white,
                  }}
                >
                  “快把白熊赶出大脑！”
                </div>
              </div>

              {/* CENTER: Accidentally Re-Summoned White Bear + Counter */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  zIndex: 5,
                }}
              >
                <div
                  style={{
                    scale: `${1 + bearPulse * 0.18}`,
                    filter:
                      bearPulse > 0.2
                        ? "drop-shadow(0 0 32px rgba(255, 107, 147, 0.85))"
                        : "drop-shadow(0 12px 24px rgba(14, 30, 56, 0.4))",
                  }}
                >
                  <PolarBearIcon size={208} />
                </div>

                <div
                  style={{
                    padding: "10px 28px",
                    borderRadius: 999,
                    backgroundColor:
                      pingCount > 0 ? WB_COLORS.pink : "rgba(26, 50, 82, 0.86)",
                    border: `2px solid ${
                      pingCount > 0 ? "#FFE4EE" : WB_COLORS.cardBorder
                    }`,
                    color: WB_COLORS.white,
                    fontFamily: WB_FONTS.sans,
                    fontSize: 28,
                    fontWeight: 900,
                    letterSpacing: 1.5,
                    boxShadow:
                      pingCount > 0
                        ? "0 0 28px rgba(255, 107, 147, 0.55)"
                        : "none",
                  }}
                >
                  {pingCount > 0
                    ? `白熊又被唤醒：第 ${pingCount} 次！`
                    : "白熊正藏在角落里…"}
                </div>
              </div>

              {/* BOTTOM NODE: 后台检查雷达 */}
              <div
                style={{
                  width: 540,
                  padding: "20px 28px",
                  borderRadius: 24,
                  backgroundColor: "rgba(38, 76, 118, 0.94)",
                  border: `2.5px solid ${WB_COLORS.iceBright}`,
                  boxShadow: "0 10px 28px rgba(56, 189, 248, 0.24)",
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  zIndex: 5,
                }}
              >
                {/* Rotating Cyan Radar Disc */}
                <svg width={96} height={96} viewBox="0 0 96 96" style={{ flexShrink: 0 }}>
                  <circle
                    cx={48}
                    cy={48}
                    r={42}
                    fill="rgba(22, 46, 78, 0.9)"
                    stroke={WB_COLORS.iceBright}
                    strokeWidth={3}
                  />
                  <circle
                    cx={48}
                    cy={48}
                    r={26}
                    fill="none"
                    stroke="rgba(125, 211, 252, 0.35)"
                    strokeWidth={2}
                  />
                  <line
                    x1={48}
                    y1={6}
                    x2={48}
                    y2={90}
                    stroke="rgba(125, 211, 252, 0.25)"
                    strokeWidth={1.5}
                  />
                  <line
                    x1={6}
                    y1={48}
                    x2={90}
                    y2={48}
                    stroke="rgba(125, 211, 252, 0.25)"
                    strokeWidth={1.5}
                  />
                  {/* Sweeping Radar Beam */}
                  <g transform={`rotate(${radarAngle}, 48, 48)`}>
                    <path
                      d="M48 48 L48 8 A40 40 0 0 1 82 28 Z"
                      fill={WB_COLORS.iceBright}
                      opacity={0.45}
                    />
                    <line
                      x1={48}
                      y1={48}
                      x2={48}
                      y2={8}
                      stroke="#FFFFFF"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                  </g>
                  <circle cx={48} cy={48} r={5} fill="#FFFFFF" />
                </svg>

                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div
                    style={{
                      fontFamily: WB_FONTS.sans,
                      fontSize: 24,
                      fontWeight: 800,
                      color: WB_COLORS.iceBright,
                      letterSpacing: 1.5,
                    }}
                  >
                    系统二 · 后台检查雷达
                  </div>
                  <div
                    style={{
                      fontFamily: WB_FONTS.sans,
                      fontSize: 32,
                      fontWeight: 900,
                      color: WB_COLORS.white,
                    }}
                  >
                    “我有没有在想白熊？”
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PHASE 4B: Everyday Relatable Life Echoes (f=1210..1349) */}
          {echoesOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: echoesOpacity,
                padding: "46px 36px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 36,
              }}
            >
              {lifeCards.map((card, idx) => {
                const enter = interpolate(
                  frame,
                  [card.start, card.start + 16],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.back(1.3)),
                  }
                );
                return (
                  <div
                    key={`life-${idx}`}
                    style={{
                      opacity: enter,
                      translate: `0px ${interpolate(enter, [0, 1], [30, 0])}px`,
                      padding: "30px 34px",
                      borderRadius: 28,
                      backgroundColor: WB_COLORS.cardBgStrong,
                      border: `2.5px solid ${card.accent}`,
                      boxShadow: `0 12px 34px rgba(14, 30, 56, 0.36)`,
                      display: "flex",
                      alignItems: "center",
                      gap: 26,
                    }}
                  >
                    <div
                      style={{
                        width: 88,
                        height: 88,
                        borderRadius: 24,
                        backgroundColor: "rgba(255, 255, 255, 0.10)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 52,
                        flexShrink: 0,
                      }}
                    >
                      {card.emoji}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <div
                        style={{
                          fontFamily: WB_FONTS.sans,
                          fontSize: 34,
                          fontWeight: 900,
                          color: WB_COLORS.white,
                        }}
                      >
                        {card.trigger}
                      </div>
                      <div
                        style={{
                          fontFamily: WB_FONTS.sans,
                          fontSize: 30,
                          fontWeight: 800,
                          color: card.accent,
                        }}
                      >
                        → {card.result}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Single Calm Takeaway Slot Below the Stage */}
        <div
          style={{
            width: "100%",
            minHeight: 82,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {frame < 1020 ? (
            <div
              style={{
                fontFamily: WB_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: WB_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.5,
              }}
            >
              大脑里藏着两套
              <span style={{ color: WB_COLORS.iceBright }}>互相打架的系统</span>
            </div>
          ) : frame < 1292 ? (
            <div
              style={{
                fontFamily: WB_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                color: WB_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.2,
              }}
            >
              每检查一次「别想」，等于
              <span style={{ color: WB_COLORS.pinkBright }}>再提醒一遍</span>
            </div>
          ) : (
            <div
              style={{
                width: "100%",
                textAlign: "center",
                padding: "18px 28px",
                borderRadius: 22,
                background: `linear-gradient(90deg, ${WB_COLORS.gold} 0%, ${WB_COLORS.goldBright} 100%)`,
                color: WB_COLORS.inkDark,
                fontFamily: WB_FONTS.sans,
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 10px 36px rgba(255, 209, 102, 0.55)",
                boxSizing: "border-box",
                opacity: climaxBanner,
                scale: `${interpolate(climaxBanner, [0, 1], [0.9, 1])}`,
              }}
            >
              ✨ 越对抗的念头，越会被大脑置顶
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
