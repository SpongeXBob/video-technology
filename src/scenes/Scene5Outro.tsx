import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS, SAFE_AREA } from "../theme";

/**
 * Scene 5 (Global frames 1386..1685):
 * b10_outro_a (1390..1537): "所以，真正让你停不下来的，从来不是视频有多好看，"
 * b11_outro_b (1543..1649): "而是“下一条说不定很好看”的赌徒错觉。"
 *   - "下一条说不定很好看" (1555..1602)
 *   - "赌徒错觉" (1606..1632) -> Gold stamped badge slams in!
 */
export const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const cardEnter = interpolate(frame, [1388, 1414], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const line1Enter = interpolate(frame, [1465, 1492], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const quoteEnter = interpolate(frame, [1548, 1572], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const stampProgress = interpolate(frame, [1602, 1618], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.8)),
  });

  const ctaOpacity = interpolate(frame, [1628, 1648], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame - 1386) * 0.08) * 10;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 16,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 210,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
        }}
      >
        {/* Mysterious Floating Golden "Next Video?" Card */}
        <div
          style={{
            opacity: cardEnter,
            translate: `0px ${floatY + interpolate(cardEnter, [0, 1], [40, 0])}px`,
            width: 320,
            height: 410,
            borderRadius: 34,
            background: "linear-gradient(155deg, #271A04 0%, #3E2806 50%, #110D06 100%)",
            border: `3px solid ${COLORS.gold}`,
            boxShadow:
              "0 0 60px rgba(255, 184, 0, 0.34), inset 0 0 32px rgba(255, 184, 0, 0.14)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            position: "relative",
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
            gap: 20,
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
              lineHeight: 1.32,
            }}
          >
            “下一条说不定很好看”
          </div>

          {/* Stamped Gold Badge: 赌徒错觉 */}
          <div
            style={{
              opacity: stampProgress,
              scale: `${interpolate(stampProgress, [0, 1], [1.45, 1])}`,
              marginTop: 8,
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

        {/* Subtle Closing Engagement Callout */}
        <div
          style={{
            opacity: ctaOpacity,
            fontFamily: FONTS.sans,
            fontSize: 26,
            color: COLORS.neonGreen,
            fontWeight: 700,
            letterSpacing: 1.5,
            marginTop: 8,
          }}
        >
          点赞收藏 · 下次睡前记得关掉这台大脑老虎机
        </div>
      </div>
    </AbsoluteFill>
  );
};
