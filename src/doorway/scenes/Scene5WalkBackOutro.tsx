import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DW_COLORS, DW_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 5: Super Practical Hack — Step Back Into the Original Room! (f=1349..1560)
 * Person walks BACK across the doorway from Kitchen -> Living Room -> "💡 想起来了！拿剪刀！"
 */
export const Scene5WalkBackOutro: React.FC = () => {
  const frame = useCurrentFrame();

  const cardEnter = interpolate(frame, [1349, 1368], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Person steps BACK from Kitchen (x=370) -> across Door (x=250) -> Living Room (x=135)!
  const walkBackProgress = interpolate(frame, [1372, 1398], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const avatarX = interpolate(walkBackProgress, [0, 1], [375, 135]);
  const remembered = walkBackProgress > 0.58;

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
        {/* Interactive Hack Card: Walk Back -> Memory Restored! */}
        <div
          style={{
            opacity: cardEnter,
            translate: `0px ${floatY + interpolate(cardEnter, [0, 1], [34, 0])}px`,
            width: 580,
            padding: "32px 32px 30px 32px",
            borderRadius: 36,
            background: remembered
              ? "linear-gradient(155deg, rgba(36, 94, 114, 0.94) 0%, rgba(24, 68, 86, 0.96) 100%)"
              : "linear-gradient(155deg, rgba(72, 62, 84, 0.92) 0%, rgba(36, 62, 78, 0.96) 100%)",
            border: `3px solid ${
              remembered ? DW_COLORS.mintBright : DW_COLORS.amberBright
            }`,
            boxShadow: remembered
              ? "0 0 54px rgba(45, 212, 191, 0.30), inset 0 0 28px rgba(110, 231, 216, 0.14)"
              : "0 16px 44px rgba(12, 34, 46, 0.40)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              fontFamily: DW_FONTS.sans,
              fontSize: 26,
              color: remembered ? DW_COLORS.mintBright : DW_COLORS.amberBright,
              letterSpacing: 3,
              fontWeight: 900,
            }}
          >
            {remembered ? "实用妙招 · 退回原房间！" : "忘了要干嘛？别急！"}
          </div>

          <svg width={510} height={222} viewBox="0 0 510 222">
            {/* Left Room: Living Room */}
            <rect
              x={14}
              y={12}
              width={236}
              height={196}
              rx={18}
              fill="rgba(45, 212, 191, 0.14)"
              stroke={DW_COLORS.mintBright}
              strokeWidth={2.5}
            />
            <text
              x={132}
              y={44}
              textAnchor="middle"
              fill={DW_COLORS.mintBright}
              fontFamily={DW_FONTS.sans}
              fontSize={22}
              fontWeight={900}
            >
              原房间
            </text>

            {/* Right Room: Kitchen */}
            <rect
              x={260}
              y={12}
              width={236}
              height={196}
              rx={18}
              fill="rgba(255, 159, 67, 0.10)"
              stroke="rgba(255, 200, 133, 0.45)"
              strokeWidth={2.5}
            />
            <text
              x={378}
              y={44}
              textAnchor="middle"
              fill={DW_COLORS.amberBright}
              fontFamily={DW_FONTS.sans}
              fontSize={22}
              fontWeight={900}
            >
              厨房
            </text>

            {/* Doorway */}
            <line
              x1={255}
              y1={66}
              x2={255}
              y2={176}
              stroke={DW_COLORS.goldBright}
              strokeWidth={6}
              strokeLinecap="round"
            />

            {/* Back Arrow */}
            <path
              d="M350 154 L170 154"
              stroke="rgba(255, 255, 255, 0.35)"
              strokeWidth={4}
              strokeDasharray="8 8"
            />

            {/* Stepping-Back Character */}
            <g transform={`translate(${avatarX}, 152)`}>
              <rect
                x={remembered ? -98 : -66}
                y={-90}
                width={remembered ? 196 : 132}
                height={42}
                rx={16}
                fill={remembered ? DW_COLORS.gold : DW_COLORS.coral}
                stroke="#FFFFFF"
                strokeWidth={2.5}
              />
              <text
                x={0}
                y={-61}
                textAnchor="middle"
                fill={remembered ? DW_COLORS.inkDark : "#FFFFFF"}
                fontFamily={DW_FONTS.sans}
                fontSize={21}
                fontWeight={900}
              >
                {remembered ? "💡 想起来了！" : "？？？"}
              </text>
              <circle
                cx={0}
                cy={-8}
                r={21}
                fill="#FFFFFF"
                stroke={remembered ? DW_COLORS.mintBright : DW_COLORS.coralBright}
                strokeWidth={3.5}
              />
              <circle cx={-7} cy={-10} r={3} fill={DW_COLORS.inkDark} />
              <circle cx={7} cy={-10} r={3} fill={DW_COLORS.inkDark} />
              <path
                d="M-23 38 C-23 14 23 14 23 38 Z"
                fill={remembered ? DW_COLORS.mint : DW_COLORS.coral}
              />
            </g>
          </svg>

          <div
            style={{
              fontFamily: DW_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              color: DW_COLORS.white,
              letterSpacing: 1.2,
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            {remembered ? "往回退两步，记忆秒恢复！" : "正在退回原来的房间…"}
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
              fontFamily: DW_FONTS.sans,
              fontSize: 38,
              fontWeight: 600,
              color: DW_COLORS.mistMuted,
              textDecoration: "line-through",
              textDecorationColor: DW_COLORS.coralBright,
              textDecorationThickness: "3.5px",
            }}
          >
            “完了，我年纪轻轻就健忘”
          </div>

          <div
            style={{
              opacity: quoteEnter,
              translate: `0px ${interpolate(quoteEnter, [0, 1], [22, 0])}px`,
              fontFamily: DW_FONTS.sans,
              fontSize: 50,
              fontWeight: 900,
              color: DW_COLORS.goldBright,
              textShadow: "0 0 28px rgba(255, 209, 102, 0.5)",
              lineHeight: 1.3,
            }}
          >
            “退回原场景，大脑瞬间读回存档”
          </div>

          <div
            style={{
              opacity: stampProgress,
              scale: `${interpolate(stampProgress, [0, 1], [1.4, 1])}`,
              marginTop: 8,
              padding: "18px 58px",
              borderRadius: 22,
              background: `linear-gradient(90deg, ${DW_COLORS.gold} 0%, ${DW_COLORS.goldBright} 100%)`,
              color: DW_COLORS.inkDark,
              fontFamily: DW_FONTS.sans,
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: 12,
              boxShadow: "0 0 46px rgba(255, 209, 102, 0.6)",
            }}
          >
            门 口 效 应
          </div>
        </div>

        <div
          style={{
            opacity: ctaOpacity,
            fontFamily: DW_FONTS.sans,
            fontSize: 30,
            color: DW_COLORS.mintBright,
            fontWeight: 800,
            letterSpacing: 1.5,
            textAlign: "center",
          }}
        >
          记性没变差，只是大脑太爱帮你整理啦
        </div>
      </div>
    </AbsoluteFill>
  );
};
