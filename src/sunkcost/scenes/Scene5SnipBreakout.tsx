import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SC_COLORS, SC_FONTS } from "../theme";

/**
 * Act 5: Practical Breakout Hack — The "Fresh Choice" Snip Test (f=1349..1560)
 * - f=1349..1404: Animated Golden Scissors snipping the 45-yuan chain -> "如果现在免费重选，我还会要它吗？"
 * - f=1405..1560: Strikeout "来都来了，硬撑完吧" -> "不值得的事，越早转身越赚！"
 *                 -> Beat-drop stamp "沉 没 成 本" at f=1460 -> Warm closing line.
 */
export const Scene5SnipBreakout: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1: Scissors Snip Hack (f=1349..1406)
  const p1Enter = interpolate(frame, [1349, 1362], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const p1FadeOut = interpolate(frame, [1398, 1406], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Scissors close at f=1376!
  const snipProgress = interpolate(frame, [1368, 1380], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const isSnipped = frame >= 1376;
  const freeFloat = interpolate(frame, [1376, 1398], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Phase 2: Strikeout + Final Golden Stamp (f=1405..1560)
  const p2Enter = interpolate(frame, [1405, 1418], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const slashWidth = interpolate(frame, [1408, 1424], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const truthEnter = interpolate(frame, [1426, 1442], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });
  const stampEnter = interpolate(frame, [1458, 1474], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });
  const outroFade = interpolate(frame, [1476, 1492], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const bladeAngle = interpolate(snipProgress, [0, 1], [24, 3]);

  return (
    <AbsoluteFill>
      {/* PHASE 1: Snip the Chain Breakout Hack (f=1349..1406) */}
      {frame < 1408 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 30,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 60,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 32,
            opacity: p1Enter * p1FadeOut,
          }}
        >
          <div
            style={{
              padding: "12px 34px",
              borderRadius: 999,
              backgroundColor: SC_COLORS.mintSoft,
              border: `1.5px solid ${SC_COLORS.mintBright}`,
              color: SC_COLORS.mintBright,
              fontFamily: SC_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: 3,
            }}
          >
            一招秒破局 · 重选测试
          </div>

          <div
            style={{
              width: "100%",
              borderRadius: 34,
              backgroundColor: SC_COLORS.cardBgStrong,
              border: `2.5px solid ${
                isSnipped ? SC_COLORS.mintBright : SC_COLORS.goldBright
              }`,
              boxShadow: isSnipped
                ? "0 20px 54px rgba(52, 211, 153, 0.30)"
                : "0 18px 46px rgba(20, 8, 16, 0.36)",
              padding: "28px 26px 32px 26px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <svg width={748} height={340} viewBox="0 0 748 340">
              {/* Left Side: Sunk Cost Ball Drops Away Once Cut */}
              <g
                transform={`translate(${(-freeFloat * 44).toFixed(2)}, ${(
                  freeFloat * 52
                ).toFixed(2)})`}
                opacity={(1 - freeFloat * 0.55).toFixed(3)}
              >
                <line
                  x1={230}
                  y1={170}
                  x2={358}
                  y2={170}
                  stroke={SC_COLORS.coralBright}
                  strokeWidth={10}
                  strokeDasharray="16 10"
                  strokeLinecap="round"
                />
                <rect
                  x={64}
                  y={114}
                  width={168}
                  height={112}
                  rx={24}
                  fill="#FF566B"
                  stroke={SC_COLORS.coralBright}
                  strokeWidth={4}
                />
                <text
                  x={148}
                  y={162}
                  textAnchor="middle"
                  fill={SC_COLORS.white}
                  fontSize={30}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  已花旧账
                </text>
                <text
                  x={148}
                  y={202}
                  textAnchor="middle"
                  fill={SC_COLORS.goldBright}
                  fontSize={24}
                  fontWeight={800}
                  fontFamily={SC_FONTS.sans}
                >
                  沉底清零
                </text>
              </g>

              {/* Right Side: Your Future Time Floats Free! */}
              <g
                transform={`translate(${(freeFloat * 36).toFixed(2)}, ${(
                  -freeFloat * 24
                ).toFixed(2)})`}
              >
                <line
                  x1={390}
                  y1={170}
                  x2={510}
                  y2={170}
                  stroke={isSnipped ? SC_COLORS.mintBright : SC_COLORS.coralBright}
                  strokeWidth={10}
                  strokeDasharray="16 10"
                  strokeLinecap="round"
                />
                <rect
                  x={510}
                  y={110}
                  width={176}
                  height={120}
                  rx={26}
                  fill="rgba(52, 211, 153, 0.28)"
                  stroke={SC_COLORS.mintBright}
                  strokeWidth={4}
                />
                <text
                  x={598}
                  y={162}
                  textAnchor="middle"
                  fill={SC_COLORS.white}
                  fontSize={30}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  你的未来
                </text>
                <text
                  x={598}
                  y={202}
                  textAnchor="middle"
                  fill={SC_COLORS.mintBright}
                  fontSize={24}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  {isSnipped ? "瞬间解绑 ✓" : "被拴住了"}
                </text>
              </g>

              {/* Golden Scissors Centerpiece (Vertical Snip Across Horizontal Chain!) */}
              <g transform="translate(374, 174) rotate(-90)">
                {/* Upper Blade */}
                <g transform={`rotate(${(-bladeAngle).toFixed(2)})`}>
                  <path
                    d="M -12 -6 L 68 -18 L 76 -6 L -12 4 Z"
                    fill={SC_COLORS.goldBright}
                    stroke={SC_COLORS.white}
                    strokeWidth={2}
                  />
                  <circle
                    cx={-38}
                    cy={-24}
                    r={20}
                    fill="none"
                    stroke={SC_COLORS.gold}
                    strokeWidth={7}
                  />
                </g>
                {/* Lower Blade */}
                <g transform={`rotate(${bladeAngle.toFixed(2)})`}>
                  <path
                    d="M -12 6 L 68 18 L 76 6 L -12 -4 Z"
                    fill={SC_COLORS.gold}
                    stroke={SC_COLORS.white}
                    strokeWidth={2}
                  />
                  <circle
                    cx={-38}
                    cy={24}
                    r={20}
                    fill="none"
                    stroke={SC_COLORS.goldBright}
                    strokeWidth={7}
                  />
                </g>
                <circle cx={0} cy={0} r={8} fill={SC_COLORS.white} />
              </g>

              {/* Snip Spark Burst */}
              {isSnipped && (
                <g>
                  <circle
                    cx={374}
                    cy={170}
                    r={(26 + freeFloat * 46).toFixed(2)}
                    fill="none"
                    stroke={SC_COLORS.goldBright}
                    strokeWidth={5}
                    opacity={(1 - freeFloat * 0.65).toFixed(3)}
                  />
                  <text
                    x={374}
                    y={66}
                    textAnchor="middle"
                    fill={SC_COLORS.goldBright}
                    fontSize={38}
                    fontWeight={900}
                    fontFamily={SC_FONTS.sans}
                  >
                    咔嚓！一刀剪断
                  </text>
                </g>
              )}
            </svg>

            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                color: SC_COLORS.goldBright,
                textAlign: "center",
                lineHeight: 1.38,
              }}
            >
              “如果现在免费重选，我还会要它吗？”
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2: Final Mindset Shift + Golden Stamp + Warm Closing (f=1405..1560) */}
      {frame >= 1405 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 36,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 72,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 42,
            opacity: p2Enter,
          }}
        >
          {/* Struck-out Old Trap Mindset */}
          <div
            style={{
              position: "relative",
              padding: "24px 44px",
              borderRadius: 24,
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: `2px solid ${SC_COLORS.cardBorder}`,
            }}
          >
            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 40,
                fontWeight: 800,
                color: "rgba(255, 245, 238, 0.62)",
                letterSpacing: 1.5,
              }}
            >
              “来都来了，硬撑完吧”
            </div>
            {/* Animated Coral Strikeout Line */}
            <div
              style={{
                position: "absolute",
                left: 24,
                right: 24,
                top: "50%",
                height: 7,
                marginTop: -3.5,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${slashWidth.toFixed(3)}%`,
                  height: "100%",
                  borderRadius: 99,
                  backgroundColor: SC_COLORS.coral,
                  boxShadow: `0 0 18px ${SC_COLORS.coral}`,
                }}
              />
            </div>
          </div>

          {/* Crisp Breakout Truth */}
          <div
            style={{
              opacity: truthEnter,
              scale: `${interpolate(truthEnter, [0, 1], [0.88, 1]).toFixed(3)}`,
              padding: "30px 40px",
              borderRadius: 30,
              backgroundColor: "rgba(52, 211, 153, 0.22)",
              border: `2.5px solid ${SC_COLORS.mintBright}`,
              boxShadow: "0 16px 46px rgba(52, 211, 153, 0.26)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 44,
                fontWeight: 900,
                color: SC_COLORS.white,
                letterSpacing: 1.5,
                lineHeight: 1.38,
              }}
            >
              “不值得的事，
              <span style={{ color: SC_COLORS.goldBright }}>越早转身越赚！”</span>
            </div>
          </div>

          {/* Final Beat-Drop Golden Stamp */}
          <div
            style={{
              opacity: stampEnter,
              scale: `${interpolate(stampEnter, [0, 1], [1.45, 1]).toFixed(3)}`,
              padding: "24px 72px",
              borderRadius: 30,
              background: `linear-gradient(90deg, ${SC_COLORS.gold} 0%, ${SC_COLORS.goldBright} 100%)`,
              color: SC_COLORS.inkDark,
              fontFamily: SC_FONTS.sans,
              fontSize: 64,
              fontWeight: 900,
              letterSpacing: 14,
              boxShadow: "0 16px 52px rgba(255, 209, 102, 0.56)",
            }}
          >
            沉 没 成 本
          </div>

          {/* Warm Closing Takeaway */}
          <div
            style={{
              opacity: outroFade,
              translate: `0px ${interpolate(outroFade, [0, 1], [18, 0]).toFixed(2)}px`,
              fontFamily: SC_FONTS.sans,
              fontSize: 34,
              fontWeight: 800,
              color: SC_COLORS.creamLight,
              letterSpacing: 2,
              textAlign: "center",
            }}
          >
            及时止损不是认输，是放过未来的自己
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
