import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BN_COLORS, BN_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 5: Warm Grounded Outro — Peel Away the Generic Label (f=1349..1560)
 * Single-focus pure-Chinese layout, friendly & memorable closing message.
 */
export const Scene5BeYourselfOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const cardEnter = interpolate(frame, [1349, 1368], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Generic template label gently peels away to reveal the shining unique star
  const peelProgress = interpolate(frame, [1374, 1396], [0, 1], {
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
        {/* Peel-Away Label Card -> Radiant Unique Star */}
        <div
          style={{
            opacity: cardEnter,
            translate: `0px ${floatY + interpolate(cardEnter, [0, 1], [34, 0])}px`,
            width: 520,
            padding: "36px 36px 34px 36px",
            borderRadius: 36,
            background:
              peelProgress > 0.5
                ? "linear-gradient(155deg, rgba(64, 72, 146, 0.94) 0%, rgba(44, 52, 114, 0.96) 100%)"
                : "linear-gradient(155deg, rgba(78, 62, 128, 0.92) 0%, rgba(48, 46, 102, 0.96) 100%)",
            border: `3px solid ${
              peelProgress > 0.5 ? BN_COLORS.mintBright : BN_COLORS.lilacBright
            }`,
            boxShadow:
              peelProgress > 0.5
                ? "0 0 54px rgba(52, 211, 153, 0.30), inset 0 0 28px rgba(110, 231, 183, 0.14)"
                : "0 16px 44px rgba(16, 16, 52, 0.40)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: BN_FONTS.sans,
              fontSize: 25,
              color:
                peelProgress > 0.5 ? BN_COLORS.mintBright : BN_COLORS.lilacBright,
              letterSpacing: 3,
              fontWeight: 900,
            }}
          >
            {peelProgress > 0.5 ? "撕掉万能模板" : "别让标签框住你"}
          </div>

          <div
            style={{
              position: "relative",
              width: 340,
              height: 184,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Generic Label Peeling Out Left */}
            <div
              style={{
                position: "absolute",
                opacity: 1 - peelProgress,
                translate: `${interpolate(peelProgress, [0, 1], [0, -190])}px ${interpolate(peelProgress, [0, 1], [0, -24])}px`,
                rotate: `${interpolate(peelProgress, [0, 1], [0, -14])}deg`,
                padding: "22px 34px",
                borderRadius: 20,
                backgroundColor: "rgba(255, 255, 255, 0.14)",
                border: `2px dashed ${BN_COLORS.lilacBright}`,
                fontFamily: BN_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: BN_COLORS.lavenderLight,
              }}
            >
              万能性格标签
            </div>

            {/* Unique Shining Star Appearing */}
            <div
              style={{
                position: "absolute",
                opacity: peelProgress,
                scale: `${interpolate(peelProgress, [0, 1], [0.55, 1])}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={164} height={164} viewBox="0 0 164 164">
                <circle
                  cx={82}
                  cy={82}
                  r={72}
                  fill="rgba(255, 209, 102, 0.16)"
                  stroke={BN_COLORS.goldBright}
                  strokeWidth={3}
                  strokeDasharray="10 8"
                />
                <path
                  d="M82 22 L95 66 L140 82 L95 98 L82 142 L69 98 L24 82 L69 66 Z"
                  fill={BN_COLORS.goldBright}
                />
              </svg>
            </div>
          </div>

          <div
            style={{
              fontFamily: BN_FONTS.sans,
              fontSize: 32,
              fontWeight: 900,
              color: BN_COLORS.white,
              letterSpacing: 1.5,
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            {peelProgress > 0.5 ? "你是独一无二的自己" : "正在撕掉通用模板…"}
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
              fontFamily: BN_FONTS.sans,
              fontSize: 38,
              fontWeight: 600,
              color: BN_COLORS.lavenderMuted,
              textDecoration: "line-through",
              textDecorationColor: BN_COLORS.coralBright,
              textDecorationThickness: "3.5px",
            }}
          >
            “天呐，它怎么这么懂我”
          </div>

          <div
            style={{
              opacity: quoteEnter,
              translate: `0px ${interpolate(quoteEnter, [0, 1], [22, 0])}px`,
              fontFamily: BN_FONTS.sans,
              fontSize: 50,
              fontWeight: 900,
              color: BN_COLORS.goldBright,
              textShadow: "0 0 28px rgba(255, 209, 102, 0.5)",
              lineHeight: 1.3,
            }}
          >
            “你很特别，别被模板框住”
          </div>

          <div
            style={{
              opacity: stampProgress,
              scale: `${interpolate(stampProgress, [0, 1], [1.4, 1])}`,
              marginTop: 8,
              padding: "18px 56px",
              borderRadius: 22,
              background: `linear-gradient(90deg, ${BN_COLORS.gold} 0%, ${BN_COLORS.goldBright} 100%)`,
              color: BN_COLORS.inkDark,
              fontFamily: BN_FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: 10,
              boxShadow: "0 0 46px rgba(255, 209, 102, 0.6)",
            }}
          >
            巴 纳 姆 效 应
          </div>
        </div>

        <div
          style={{
            opacity: ctaOpacity,
            fontFamily: BN_FONTS.sans,
            fontSize: 30,
            color: BN_COLORS.mintBright,
            fontWeight: 800,
            letterSpacing: 1.5,
            textAlign: "center",
          }}
        >
          星座测试图一乐，人生剧本自己写
        </div>
      </div>
    </AbsoluteFill>
  );
};
