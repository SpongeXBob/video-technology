import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DW_COLORS, DW_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 2: University of Notre Dame Classic Experiment — "Walking Through Doorways" (f=300..512)
 * Equal walking distance (10m) in ONE room vs crossing ONE doorway!
 */
export const Scene2DoorExperiment: React.FC = () => {
  const frame = useCurrentFrame();

  const headerEnter = interpolate(frame, [300, 314], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const topEnter = interpolate(frame, [310, 328], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });

  // Compact stagger (~0.9s after top card settles)
  const pathsEnter = interpolate(frame, [354, 372], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Smooth continuous walking progress across both equal 10m tracks (f=380..452)
  const walkProgress = interpolate(frame, [380, 452], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const dotX = interpolate(walkProgress, [0, 1], [110, 620]);

  const questionPop = interpolate(frame, [448, 466], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.45)),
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
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
        }}
      >
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [-16, 0])}px`,
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor: DW_COLORS.mintSoft,
            border: `1.5px solid ${DW_COLORS.mintBright}`,
            color: DW_COLORS.mintBright,
            fontFamily: DW_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          圣母大学经典实验
        </div>

        {/* Upper Card: Task Setup */}
        <div
          style={{
            opacity: topEnter,
            scale: `${interpolate(topEnter, [0, 1], [0.9, 1])}`,
            width: "100%",
            padding: "28px 34px",
            borderRadius: 30,
            backgroundColor: DW_COLORS.cardBg,
            border: `2px solid ${DW_COLORS.cardBorder}`,
            boxShadow: "0 16px 40px rgba(12, 34, 46, 0.36)",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: 28,
          }}
        >
          {/* Cute Colored Block Vector */}
          <svg width={156} height={156} viewBox="0 0 156 156" style={{ flexShrink: 0 }}>
            <polygon
              points="78,20 134,50 78,80 22,50"
              fill={DW_COLORS.coralBright}
              stroke="#FFF2AA"
              strokeWidth={3}
            />
            <polygon
              points="22,50 78,80 78,136 22,106"
              fill={DW_COLORS.coral}
              stroke="#FFF2AA"
              strokeWidth={3}
            />
            <polygon
              points="134,50 78,80 78,136 134,106"
              fill="#D94B6A"
              stroke="#FFF2AA"
              strokeWidth={3}
            />
          </svg>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
            <div
              style={{
                fontFamily: DW_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: DW_COLORS.white,
                lineHeight: 1.35,
              }}
            >
              记住手里的红方块，
              <br />
              <span style={{ color: DW_COLORS.goldBright }}>走完同样远的路</span>
            </div>
            <div
              style={{
                fontFamily: DW_FONTS.sans,
                fontSize: 25,
                color: DW_COLORS.mistMuted,
                fontWeight: 700,
              }}
            >
              走到终点后，立刻考你刚才拿的是啥
            </div>
          </div>
        </div>

        {/* Lower Card: Two Equal-Distance Floorplan Tracks */}
        <div
          style={{
            opacity: pathsEnter,
            translate: `0px ${interpolate(pathsEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            padding: "30px 26px 28px 26px",
            borderRadius: 32,
            backgroundColor: DW_COLORS.cardBgStrong,
            border: `2px solid ${DW_COLORS.cardBorder}`,
            boxShadow: "0 16px 40px rgba(12, 34, 46, 0.36)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <svg width={748} height={416} viewBox="0 0 748 416">
            {/* TRACK 1: Same Room, 10m, NO Door */}
            <g>
              <text
                x={28}
                y={30}
                fill={DW_COLORS.mintBright}
                fontFamily={DW_FONTS.sans}
                fontSize={26}
                fontWeight={900}
              >
                路线一：同一个房间走 10 米（不穿门）
              </text>
              <rect
                x={24}
                y={46}
                width={700}
                height={132}
                rx={22}
                fill="rgba(45, 212, 191, 0.12)"
                stroke={DW_COLORS.mintBright}
                strokeWidth={2.5}
              />
              <line
                x1={110}
                y1={112}
                x2={620}
                y2={112}
                stroke="rgba(110, 231, 216, 0.35)"
                strokeWidth={6}
                strokeLinecap="round"
              />
              <line
                x1={110}
                y1={112}
                x2={dotX}
                y2={112}
                stroke={DW_COLORS.mintBright}
                strokeWidth={6}
                strokeLinecap="round"
              />
              <circle cx={dotX} cy={112} r={18} fill="#FFFFFF" stroke={DW_COLORS.mint} strokeWidth={4} />
              <circle cx={620} cy={112} r={10} fill={DW_COLORS.mintBright} />
            </g>

            {/* TRACK 2: Equal 10m, Crosses ONE Glowing Doorway */}
            <g transform="translate(0, 216)">
              <text
                x={28}
                y={30}
                fill={DW_COLORS.amberBright}
                fontFamily={DW_FONTS.sans}
                fontSize={26}
                fontWeight={900}
              >
                路线二：同样走 10 米（中间穿过一扇门）
              </text>
              <rect
                x={24}
                y={46}
                width={340}
                height={132}
                rx={22}
                fill="rgba(255, 159, 67, 0.10)"
                stroke={DW_COLORS.amberBright}
                strokeWidth={2.5}
              />
              <rect
                x={384}
                y={46}
                width={340}
                height={132}
                rx={22}
                fill="rgba(255, 107, 139, 0.12)"
                stroke={DW_COLORS.coralBright}
                strokeWidth={2.5}
              />
              {/* Glowing Doorway Threshold */}
              <rect
                x={364}
                y={70}
                width={20}
                height={84}
                rx={8}
                fill={DW_COLORS.amber}
              />
              <line
                x1={110}
                y1={112}
                x2={620}
                y2={112}
                stroke="rgba(255, 200, 133, 0.35)"
                strokeWidth={6}
                strokeLinecap="round"
              />
              <line
                x1={110}
                y1={112}
                x2={dotX}
                y2={112}
                stroke={dotX > 374 ? DW_COLORS.coralBright : DW_COLORS.amberBright}
                strokeWidth={6}
                strokeLinecap="round"
              />
              <circle
                cx={dotX}
                cy={112}
                r={18}
                fill="#FFFFFF"
                stroke={dotX > 374 ? DW_COLORS.coral : DW_COLORS.amber}
                strokeWidth={4}
              />
              <circle cx={620} cy={112} r={10} fill={DW_COLORS.coralBright} />
            </g>
          </svg>

          {/* Bottom Question Banner */}
          <div
            style={{
              opacity: questionPop,
              scale: `${interpolate(questionPop, [0, 1], [0.88, 1])}`,
              padding: "16px 38px",
              borderRadius: 20,
              background: `linear-gradient(90deg, ${DW_COLORS.gold} 0%, ${DW_COLORS.goldBright} 100%)`,
              color: DW_COLORS.inkDark,
              fontFamily: DW_FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 1.5,
              boxShadow: "0 8px 28px rgba(255, 209, 102, 0.45)",
            }}
          >
            路程一模一样，哪组更容易忘？
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
