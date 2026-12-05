import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SC_COLORS, SC_FONTS } from "../theme";

/**
 * Act 2: Classic Psychology Experiment — The Two Ski Tickets (f=300..512)
 * Arkes & Blumer (1985): You bought two non-refundable ski trips for the exact same weekend:
 * - Ticket 1: 1000元 (average slopes, less fun)
 * - Ticket 2: 500元  (gorgeous slopes, way more fun)
 * Question: Money is already gone — which one will you go to?
 */
export const Scene2SkiExperiment: React.FC = () => {
  const frame = useCurrentFrame();

  const headerEnter = interpolate(frame, [300, 314], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const setupEnter = interpolate(frame, [312, 330], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const leftTicketEnter = interpolate(frame, [354, 374], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  const rightTicketEnter = interpolate(frame, [388, 408], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  const questionEnter = interpolate(frame, [436, 456], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const pulse = 1 + 0.025 * Math.sin(frame * 0.16);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 24,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 48,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        {/* Top Experiment Tag */}
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [-18, 0]).toFixed(2)}px`,
            padding: "12px 32px",
            borderRadius: 999,
            backgroundColor: SC_COLORS.goldSoft,
            border: `1.5px solid ${SC_COLORS.goldBright}`,
            color: SC_COLORS.goldBright,
            fontFamily: SC_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 3,
          }}
        >
          经典心理实验 · 两张滑雪票
        </div>

        {/* Setup Card */}
        <div
          style={{
            width: "100%",
            opacity: setupEnter,
            translate: `0px ${interpolate(setupEnter, [0, 1], [24, 0]).toFixed(2)}px`,
            padding: "28px 34px",
            borderRadius: 28,
            backgroundColor: SC_COLORS.cardBgStrong,
            border: `2px solid ${SC_COLORS.cardBorder}`,
            boxShadow: "0 16px 40px rgba(20, 8, 16, 0.34)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: SC_FONTS.sans,
              fontSize: 38,
              fontWeight: 900,
              color: SC_COLORS.white,
              lineHeight: 1.35,
            }}
          >
            你同时买了两张同一天的滑雪票
          </div>
          <div
            style={{
              padding: "8px 24px",
              borderRadius: 999,
              backgroundColor: SC_COLORS.coralSoft,
              border: `1.5px solid ${SC_COLORS.coralBright}`,
              fontFamily: SC_FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
              color: SC_COLORS.coralBright,
              letterSpacing: 1.5,
            }}
          >
            时间撞车 · 两张都退不了款！
          </div>
        </div>

        {/* Side-by-Side Two Ski Tickets */}
        <div
          style={{
            width: "100%",
            display: "flex",
            gap: 24,
            alignItems: "stretch",
          }}
        >
          {/* Left Card: 1000元 Expensive, Less Fun */}
          <div
            style={{
              flex: 1,
              opacity: leftTicketEnter,
              translate: `${interpolate(leftTicketEnter, [0, 1], [-36, 0]).toFixed(2)}px 0px`,
              padding: "30px 24px 28px 24px",
              borderRadius: 30,
              background:
                "linear-gradient(180deg, rgba(114, 48, 72, 0.94) 0%, rgba(84, 34, 54, 0.96) 100%)",
              border: `2.5px solid ${SC_COLORS.coralBright}`,
              boxShadow: "0 16px 40px rgba(255, 107, 122, 0.22)",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: SC_COLORS.coralSoft,
                color: SC_COLORS.coralBright,
                fontFamily: SC_FONTS.sans,
                fontSize: 25,
                fontWeight: 900,
              }}
            >
              高价滑雪场
            </div>

            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 60,
                fontWeight: 900,
                color: SC_COLORS.goldBright,
                lineHeight: 1.05,
              }}
            >
              1000 元
            </div>

            {/* Flat Meh Mountain Icon */}
            <svg width={240} height={128} viewBox="0 0 240 128">
              <rect
                x={8}
                y={8}
                width={224}
                height={112}
                rx={18}
                fill="rgba(255, 255, 255, 0.08)"
              />
              {/* Overcast Cloud */}
              <ellipse cx={166} cy={38} rx={28} ry={13} fill="rgba(232, 200, 212, 0.45)" />
              <ellipse cx={148} cy={42} rx={18} ry={10} fill="rgba(232, 200, 212, 0.45)" />
              {/* Small Flat Hill */}
              <path
                d="M 24 108 L 86 64 L 138 82 L 182 70 L 216 108 Z"
                fill="rgba(255, 168, 178, 0.34)"
                stroke={SC_COLORS.coralBright}
                strokeWidth={3}
                strokeLinejoin="round"
              />
            </svg>

            <div
              style={{
                width: "100%",
                padding: "14px 12px",
                borderRadius: 16,
                backgroundColor: "rgba(255, 107, 122, 0.18)",
                border: `1.5px solid ${SC_COLORS.coralBright}66`,
                fontFamily: SC_FONTS.sans,
                fontSize: 26,
                fontWeight: 800,
                color: SC_COLORS.creamLight,
                textAlign: "center",
              }}
            >
              雪道普通 · 不太好玩
            </div>
          </div>

          {/* Right Card: 500元 Cheaper, Super Fun */}
          <div
            style={{
              flex: 1,
              opacity: rightTicketEnter,
              translate: `${interpolate(rightTicketEnter, [0, 1], [36, 0]).toFixed(2)}px 0px`,
              padding: "30px 24px 28px 24px",
              borderRadius: 30,
              background:
                "linear-gradient(180deg, rgba(40, 100, 88, 0.90) 0%, rgba(28, 76, 70, 0.94) 100%)",
              border: `2.5px solid ${SC_COLORS.mintBright}`,
              boxShadow: "0 16px 40px rgba(52, 211, 153, 0.24)",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: SC_COLORS.mintSoft,
                color: SC_COLORS.mintBright,
                fontFamily: SC_FONTS.sans,
                fontSize: 25,
                fontWeight: 900,
              }}
            >
              宝藏滑雪场
            </div>

            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 60,
                fontWeight: 900,
                color: SC_COLORS.white,
                lineHeight: 1.05,
              }}
            >
              500 元
            </div>

            {/* Sunny Epic Snow Peak Icon */}
            <svg width={240} height={128} viewBox="0 0 240 128">
              <rect
                x={8}
                y={8}
                width={224}
                height={112}
                rx={18}
                fill="rgba(255, 255, 255, 0.08)"
              />
              {/* Bright Golden Sun */}
              <circle cx={184} cy={36} r={16} fill={SC_COLORS.goldBright} />
              {/* Epic Snow Mountain */}
              <path
                d="M 22 108 L 96 28 L 154 78 L 182 54 L 218 108 Z"
                fill="rgba(52, 211, 153, 0.36)"
                stroke={SC_COLORS.mintBright}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              {/* Snow Cap */}
              <path
                d="M 96 28 L 74 52 L 88 47 L 98 56 L 116 46 Z"
                fill={SC_COLORS.white}
              />
            </svg>

            <div
              style={{
                width: "100%",
                padding: "14px 12px",
                borderRadius: 16,
                backgroundColor: "rgba(52, 211, 153, 0.20)",
                border: `1.5px solid ${SC_COLORS.mintBright}88`,
                fontFamily: SC_FONTS.sans,
                fontSize: 26,
                fontWeight: 800,
                color: SC_COLORS.white,
                textAlign: "center",
              }}
            >
              风景绝美 · 爽到起飞
            </div>
          </div>
        </div>

        {/* Bottom Suspense Question */}
        <div
          style={{
            width: "100%",
            opacity: questionEnter,
            scale: `${(
              interpolate(questionEnter, [0, 1], [0.9, 1]) * pulse
            ).toFixed(3)}`,
            padding: "24px 32px",
            borderRadius: 24,
            background: `linear-gradient(90deg, ${SC_COLORS.gold} 0%, ${SC_COLORS.goldBright} 100%)`,
            color: SC_COLORS.inkDark,
            fontFamily: SC_FONTS.sans,
            fontSize: 38,
            fontWeight: 900,
            textAlign: "center",
            boxShadow: "0 14px 40px rgba(255, 209, 102, 0.42)",
            boxSizing: "border-box",
          }}
        >
          钱都已经花出去了，你会去哪一家？
        </div>
      </div>
    </AbsoluteFill>
  );
};
