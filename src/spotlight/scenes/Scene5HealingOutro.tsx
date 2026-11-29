import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

/**
 * Act 5: Healing Outro — Turn Off the Spotlight (f=1349..1560)
 * Beat-locked to 《若如初见》 final resolution:
 * - f=1349 (44.96s): Luminous "STAGE SPOTLIGHT" switch card floats in (ON)
 * - f=1380..1396:    Switch glides smoothly from glaring ON -> peaceful OFF!
 * - f=1405 (46.82s): Myth "全世界都在盯着你的小失误" slashed out
 * - f=1436 (47.88s): Warm quote “世界并没有那么多观众” glows in
 * - f=1460 (48.68s): Radiant badge "聚 光 灯 效 应" stamps in on final strong beat!
 * - f=1488 (49.61s): Gentle CTA fades in as music resolves warmly to 52.0s
 */
export const Scene5HealingOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const cardEnter = interpolate(frame, [1349, 1370], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Switch flips ON (0) -> OFF (1)
  const switchOff = interpolate(frame, [1380, 1396], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const line1Enter = interpolate(frame, [1398, 1414], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const quoteEnter = interpolate(frame, [1432, 1450], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const stampProgress = interpolate(frame, [1458, 1474], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.75)),
  });

  const ctaOpacity = interpolate(frame, [1484, 1502], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame - 1349) * 0.08) * 8;
  const knobX = interpolate(switchOff, [0, 1], [108, 10]);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 16,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 230,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        {/* Tactile Spotlight Switch Card */}
        <div
          style={{
            opacity: cardEnter,
            translate: `0px ${floatY + interpolate(cardEnter, [0, 1], [36, 0])}px`,
            width: 460,
            padding: "32px 34px 30px 34px",
            borderRadius: 34,
            background:
              switchOff > 0.5
                ? "linear-gradient(155deg, rgba(44, 78, 114, 0.94) 0%, rgba(29, 54, 88, 0.96) 100%)"
                : "linear-gradient(155deg, rgba(84, 72, 46, 0.92) 0%, rgba(44, 52, 78, 0.96) 100%)",
            border: `3px solid ${
              switchOff > 0.5
                ? SPOTLIGHT_COLORS.mintBright
                : SPOTLIGHT_COLORS.gold
            }`,
            boxShadow:
              switchOff > 0.5
                ? "0 0 54px rgba(52, 211, 153, 0.32), inset 0 0 28px rgba(110, 231, 183, 0.14)"
                : "0 0 60px rgba(255, 209, 102, 0.36), inset 0 0 28px rgba(255, 209, 102, 0.16)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: SPOTLIGHT_FONTS.mono,
              fontSize: 20,
              color:
                switchOff > 0.5
                  ? SPOTLIGHT_COLORS.mintBright
                  : SPOTLIGHT_COLORS.goldBright,
              letterSpacing: 3,
              fontWeight: 800,
            }}
          >
            INNER SPOTLIGHT
          </div>

          {/* Lamp Icon whose beam dims gracefully when switched OFF */}
          <svg width={170} height={116} viewBox="0 0 170 116">
            <defs>
              <linearGradient id="outroBeam" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="#FFF4BD"
                  stopOpacity={0.85 * (1 - switchOff * 0.88)}
                />
                <stop
                  offset="100%"
                  stopColor="#FFD166"
                  stopOpacity={0.05 * (1 - switchOff)}
                />
              </linearGradient>
            </defs>
            <polygon points="62,48 108,48 156,114 14,114" fill="url(#outroBeam)" />
            <path
              d="M58 14 L112 14 L120 48 L50 48 Z"
              fill="#355586"
              stroke={
                switchOff > 0.5
                  ? SPOTLIGHT_COLORS.mintBright
                  : SPOTLIGHT_COLORS.goldBright
              }
              strokeWidth={3}
            />
            <ellipse
              cx={85}
              cy={48}
              rx={32}
              ry={7}
              fill={switchOff > 0.5 ? "#6EE7B7" : "#FFF4BD"}
              opacity={switchOff > 0.5 ? 0.5 : 0.95}
            />
          </svg>

          {/* Toggle Switch Track */}
          <div
            style={{
              position: "relative",
              width: 196,
              height: 82,
              borderRadius: 999,
              backgroundColor:
                switchOff > 0.5
                  ? "rgba(52, 211, 153, 0.25)"
                  : "rgba(255, 209, 102, 0.30)",
              border: `2.5px solid ${
                switchOff > 0.5
                  ? SPOTLIGHT_COLORS.mintBright
                  : SPOTLIGHT_COLORS.goldBright
              }`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 28px",
              boxSizing: "border-box",
            }}
          >
            {/* Left label: visible when knob is on RIGHT (ON) */}
            <span
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 24,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.goldBright,
                opacity: switchOff <= 0.5 ? 1 : 0,
              }}
            >
              ON
            </span>
            {/* Right label: visible when knob is on LEFT (OFF) */}
            <span
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 24,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.mintBright,
                opacity: switchOff > 0.5 ? 1 : 0,
              }}
            >
              OFF
            </span>
            {/* Sliding Knob */}
            <div
              style={{
                position: "absolute",
                top: 8,
                left: knobX,
                width: 62,
                height: 62,
                borderRadius: "50%",
                backgroundColor: "#FFFFFF",
                boxShadow:
                  switchOff > 0.5
                    ? "0 0 20px rgba(110, 231, 183, 0.85)"
                    : "0 0 24px rgba(255, 209, 102, 0.9)",
              }}
            />
          </div>

          <div
            style={{
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 25,
              fontWeight: 800,
              color: SPOTLIGHT_COLORS.white,
              letterSpacing: 1.2,
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            {switchOff > 0.5 ? "已关小聚光灯 · 轻松做自己" : "关闭头顶的聚光灯"}
          </div>
        </div>

        {/* Contrast Copy + Stamp */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            textAlign: "center",
          }}
        >
          <div
            style={{
              opacity: line1Enter,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 36,
              fontWeight: 600,
              color: SPOTLIGHT_COLORS.iceMuted,
              textDecoration: "line-through",
              textDecorationColor: SPOTLIGHT_COLORS.coralBright,
              textDecorationThickness: "3.5px",
            }}
          >
            全世界都在盯着你的小失误
          </div>

          <div
            style={{
              opacity: quoteEnter,
              translate: `0px ${interpolate(quoteEnter, [0, 1], [22, 0])}px`,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              color: SPOTLIGHT_COLORS.goldBright,
              textShadow: "0 0 28px rgba(255, 209, 102, 0.5)",
              lineHeight: 1.3,
            }}
          >
            “世界并没有那么多观众”
          </div>

          <div
            style={{
              opacity: stampProgress,
              scale: `${interpolate(stampProgress, [0, 1], [1.4, 1])}`,
              marginTop: 6,
              padding: "16px 48px",
              borderRadius: 20,
              background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.gold} 0%, ${SPOTLIGHT_COLORS.goldBright} 100%)`,
              color: SPOTLIGHT_COLORS.inkDark,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 50,
              fontWeight: 900,
              letterSpacing: 10,
              boxShadow: "0 0 46px rgba(255, 209, 102, 0.6)",
            }}
          >
            聚 光 灯 效 应
          </div>
        </div>

        <div
          style={{
            opacity: ctaOpacity,
            fontFamily: SPOTLIGHT_FONTS.sans,
            fontSize: 25,
            color: SPOTLIGHT_COLORS.mintBright,
            fontWeight: 800,
            letterSpacing: 1.2,
          }}
        >
          点赞收藏 · 下次紧张时，记得把头顶的灯关小一点
        </div>
      </div>
    </AbsoluteFill>
  );
};
