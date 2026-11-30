import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PolarBearIcon, RedCarIcon } from "../components/CuteVectors";
import { SAFE_AREA, WB_COLORS, WB_FONTS } from "../theme";

/**
 * Act 5: Gentle Cure — Replace With a New Thought ("Red Car") (f=1349..1560)
 * Based on Daniel Wegner's actual Harvard solution: replace suppression with a focused anchor!
 * Single-focus centered layout, 100% pure Chinese, warm & relieving.
 */
export const Scene5AnchorOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const cardEnter = interpolate(frame, [1349, 1368], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Gentle visual handoff: White Bear slides out left -> Cheerful Red Car glides into center!
  const swapProgress = interpolate(frame, [1374, 1396], [0, 1], {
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
    easing: Easing.out(Easing.back(1.7)),
  });

  const ctaOpacity = interpolate(frame, [1484, 1502], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame - 1349) * 0.08) * 7;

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
          gap: 44,
        }}
      >
        {/* Replacement-Thought Card: White Bear -> Cheerful Red Car */}
        <div
          style={{
            opacity: cardEnter,
            translate: `0px ${floatY + interpolate(cardEnter, [0, 1], [34, 0])}px`,
            width: 540,
            padding: "34px 36px 32px 36px",
            borderRadius: 36,
            background:
              swapProgress > 0.5
                ? "linear-gradient(155deg, rgba(46, 90, 128, 0.94) 0%, rgba(34, 66, 102, 0.96) 100%)"
                : "linear-gradient(155deg, rgba(66, 62, 104, 0.92) 0%, rgba(40, 62, 98, 0.96) 100%)",
            border: `3px solid ${
              swapProgress > 0.5 ? WB_COLORS.mintBright : WB_COLORS.iceBright
            }`,
            boxShadow:
              swapProgress > 0.5
                ? "0 0 54px rgba(52, 211, 153, 0.30), inset 0 0 28px rgba(110, 231, 183, 0.14)"
                : "0 16px 44px rgba(14, 30, 56, 0.40)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: WB_FONTS.sans,
              fontSize: 25,
              color:
                swapProgress > 0.5 ? WB_COLORS.mintBright : WB_COLORS.iceBright,
              letterSpacing: 3,
              fontWeight: 900,
            }}
          >
            {swapProgress > 0.5 ? "哈佛实验解法 · 换个新画面" : "别和旧念头硬碰硬"}
          </div>

          {/* Smooth Cross-Glide Viewport */}
          <div
            style={{
              position: "relative",
              width: 340,
              height: 196,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* White Bear drifting peacefully out */}
            <div
              style={{
                position: "absolute",
                opacity: 1 - swapProgress,
                translate: `${interpolate(swapProgress, [0, 1], [0, -180])}px 0px`,
                scale: `${interpolate(swapProgress, [0, 1], [1, 0.7])}`,
              }}
            >
              <PolarBearIcon size={172} />
            </div>

            {/* Cheerful Red Car gliding smoothly in */}
            <div
              style={{
                position: "absolute",
                opacity: swapProgress,
                translate: `${interpolate(swapProgress, [0, 1], [190, 0])}px 0px`,
                scale: `${interpolate(swapProgress, [0, 1], [0.8, 1])}`,
              }}
            >
              <RedCarIcon size={236} />
            </div>
          </div>

          <div
            style={{
              fontFamily: WB_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              color: WB_COLORS.white,
              letterSpacing: 1.2,
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            {swapProgress > 0.5 ? "比如去想：一辆红色小车" : "正在清空脑内警报…"}
          </div>
        </div>

        {/* Center Resolution Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            textAlign: "center",
          }}
        >
          <div
            style={{
              opacity: line1Enter,
              fontFamily: WB_FONTS.sans,
              fontSize: 38,
              fontWeight: 600,
              color: WB_COLORS.snowMuted,
              textDecoration: "line-through",
              textDecorationColor: WB_COLORS.pinkBright,
              textDecorationThickness: "3.5px",
            }}
          >
            硬逼自己“绝对不要想”
          </div>

          <div
            style={{
              opacity: quoteEnter,
              translate: `0px ${interpolate(quoteEnter, [0, 1], [22, 0])}px`,
              fontFamily: WB_FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              color: WB_COLORS.goldBright,
              textShadow: "0 0 28px rgba(255, 209, 102, 0.5)",
              lineHeight: 1.3,
            }}
          >
            “用新画面，轻轻挤走旧念头”
          </div>

          <div
            style={{
              opacity: stampProgress,
              scale: `${interpolate(stampProgress, [0, 1], [1.4, 1])}`,
              marginTop: 8,
              padding: "18px 58px",
              borderRadius: 22,
              background: `linear-gradient(90deg, ${WB_COLORS.gold} 0%, ${WB_COLORS.goldBright} 100%)`,
              color: WB_COLORS.inkDark,
              fontFamily: WB_FONTS.sans,
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: 12,
              boxShadow: "0 0 46px rgba(255, 209, 102, 0.6)",
            }}
          >
            白 熊 效 应
          </div>
        </div>

        <div
          style={{
            opacity: ctaOpacity,
            fontFamily: WB_FONTS.sans,
            fontSize: 30,
            color: WB_COLORS.mintBright,
            fontWeight: 800,
            letterSpacing: 1.5,
            textAlign: "center",
          }}
        >
          放下对抗，大脑反而会自己安静下来
        </div>
      </div>
    </AbsoluteFill>
  );
};
