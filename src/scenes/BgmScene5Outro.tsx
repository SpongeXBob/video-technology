import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS, SAFE_AREA } from "../theme";

/**
 * BGM Edition — Act 5 Golden Outro (frames 1349..1560, 44.96s..52.00s)
 * Beat-locked to 《若如初见》 final cadence:
 * - f=1349 (44.96s): Floating Golden "? 下一条" card glides in
 * - f=1405 (46.82s): "从来不是视频有多好看" slashed out
 * - f=1436 (47.88s): “下一条说不定很好看” glows in
 * - f=1460 (48.68s): Gold badge "赌 徒 错 觉" slams in on final strong beat!
 * - f=1488 (49.61s): Closing CTA fades in as music resolves gently to 52.0s
 */
export const BgmScene5Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const cardEnter = interpolate(frame, [1349, 1372], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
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
    easing: Easing.out(Easing.back(1.8)),
  });

  const ctaOpacity = interpolate(frame, [1484, 1502], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame - 1349) * 0.08) * 10;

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
          gap: 38,
        }}
      >
        {/* Floating Golden Question Card */}
        <div
          style={{
            opacity: cardEnter,
            translate: `0px ${floatY + interpolate(cardEnter, [0, 1], [40, 0])}px`,
            width: 310,
            height: 396,
            borderRadius: 34,
            background: "linear-gradient(155deg, #271A04 0%, #3E2806 50%, #110D06 100%)",
            border: `3px solid ${COLORS.gold}`,
            boxShadow:
              "0 0 60px rgba(255, 184, 0, 0.34), inset 0 0 32px rgba(255, 184, 0, 0.14)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 20,
              color: COLORS.gold,
              letterSpacing: 3,
              fontWeight: 700,
            }}
          >
            NEXT SWIPE
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 132,
              fontWeight: 900,
              color: COLORS.goldBright,
              lineHeight: 1,
              textShadow: "0 0 36px rgba(255, 184, 0, 0.8)",
            }}
          >
            ?
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.white,
              letterSpacing: 2,
            }}
          >
            下一条会是爆款吗
          </div>
        </div>

        {/* Contrast Copy */}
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
              fontFamily: FONTS.sans,
              fontSize: 38,
              fontWeight: 600,
              color: COLORS.slate,
              textDecoration: "line-through",
              textDecorationColor: COLORS.coral,
              textDecorationThickness: "3px",
            }}
          >
            从来不是视频有多好看
          </div>

          <div
            style={{
              opacity: quoteEnter,
              translate: `0px ${interpolate(quoteEnter, [0, 1], [24, 0])}px`,
              fontFamily: FONTS.sans,
              fontSize: 54,
              fontWeight: 900,
              color: COLORS.goldBright,
              textShadow: "0 0 28px rgba(255, 184, 0, 0.55)",
              lineHeight: 1.3,
            }}
          >
            “下一条说不定很好看”
          </div>

          <div
            style={{
              opacity: stampProgress,
              scale: `${interpolate(stampProgress, [0, 1], [1.45, 1])}`,
              marginTop: 6,
              padding: "16px 48px",
              borderRadius: 20,
              backgroundColor: COLORS.gold,
              color: "#05080F",
              fontFamily: FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: 10,
              boxShadow: "0 0 48px rgba(255, 184, 0, 0.65)",
            }}
          >
            赌 徒 错 觉
          </div>
        </div>

        <div
          style={{
            opacity: ctaOpacity,
            fontFamily: FONTS.sans,
            fontSize: 25,
            color: COLORS.neonGreen,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          点赞收藏 · 睡前记得关掉这台大脑老虎机
        </div>
      </div>
    </AbsoluteFill>
  );
};
