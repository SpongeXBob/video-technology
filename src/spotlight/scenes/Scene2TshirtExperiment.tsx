import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

/**
 * Act 2: Cornell University Classic Experiment — "Embarrassing T-Shirt" (f=300..512)
 * Beat-locked to 《若如初见》:
 * - f=300: Lab dossier header slides in (Cornell University · Gilovich 2000)
 * - f=320: Hilariously awkward "社死印花 T 恤" card pops in
 * - f=368: Classroom seating grid (12 classmates) + volunteer enters front
 * - f=404: Question radar ripples radiate across the classroom
 * - f=478..512: Tension builds into the Act 3 data comparison drop
 */
export const Scene2TshirtExperiment: React.FC = () => {
  const frame = useCurrentFrame();

  const headerEnter = interpolate(frame, [300, 316], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const shirtEnter = interpolate(frame, [318, 336], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.45)),
  });

  const classroomEnter = interpolate(frame, [366, 388], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const radarActive = interpolate(frame, [403, 418], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const questionPop = interpolate(frame, [430, 448], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const radarCycle = ((frame - 403) % 36) / 36;
  const radarCycle2 = ((frame - 403 + 18) % 36) / 36;

  // 12 classmates in 3 rows x 4 columns (generous clearance above volunteer)
  const seats: { x: number; y: number }[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      seats.push({
        x: 135 + col * 176,
        y: 74 + row * 86,
      });
    }
  }

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 18,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 220,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Top Lab Dossier Pill */}
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [-18, 0])}px`,
            padding: "10px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(56, 189, 248, 0.18)",
            border: `1.5px solid ${SPOTLIGHT_COLORS.skyBright}88`,
            color: SPOTLIGHT_COLORS.skyBright,
            fontFamily: SPOTLIGHT_FONTS.mono,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 2,
          }}
        >
          CORNELL UNIV. · 康奈尔大学经典实验 (2000)
        </div>

        {/* Upper Card: The Embarrassing T-Shirt */}
        <div
          style={{
            opacity: shirtEnter,
            scale: `${interpolate(shirtEnter, [0, 1], [0.86, 1])}`,
            width: "100%",
            padding: "24px 32px",
            borderRadius: 28,
            backgroundColor: SPOTLIGHT_COLORS.cardBg,
            border: `2px solid ${SPOTLIGHT_COLORS.cardBorder}`,
            boxShadow: "0 14px 36px rgba(10, 20, 40, 0.35)",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 28,
          }}
        >
          {/* Cute Awkward T-Shirt Vector */}
          <svg width={210} height={210} viewBox="0 0 210 210">
            {/* Shirt Silhouette */}
            <path
              d="M66 28 L86 24 Q105 42 124 24 L144 28 L194 64 L172 102 L150 88 L150 186 L60 186 L60 88 L38 102 L16 64 Z"
              fill={SPOTLIGHT_COLORS.coral}
              stroke="#FFE4EC"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            {/* Collar */}
            <path
              d="M84 24 Q105 48 126 24"
              fill="none"
              stroke="#FFE4EC"
              strokeWidth={4}
            />
            {/* Goofy Retro Portrait Print in Center */}
            <rect
              x={76}
              y={66}
              width={58}
              height={72}
              rx={10}
              fill="#FFF3C4"
              stroke="#1B2E4E"
              strokeWidth={3}
            />
            {/* Goofy face icon */}
            <circle cx={105} cy={95} r={16} fill="#FFD166" stroke="#1B2E4E" strokeWidth={2.5} />
            <circle cx={99} cy={92} r={2.5} fill="#1B2E4E" />
            <circle cx={111} cy={92} r={2.5} fill="#1B2E4E" />
            <path
              d="M97 101 Q105 109 113 101"
              fill="none"
              stroke="#1B2E4E"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            <text
              x={105}
              y={131}
              textAnchor="middle"
              fill="#1B2E4E"
              fontFamily={SPOTLIGHT_FONTS.mono}
              fontSize={12}
              fontWeight={900}
            >
              AWKWARD
            </text>
          </svg>

          {/* Experiment Setup Copy */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                padding: "6px 16px",
                borderRadius: 10,
                backgroundColor: SPOTLIGHT_COLORS.coralSoft,
                border: `1.5px solid ${SPOTLIGHT_COLORS.coralBright}`,
                color: SPOTLIGHT_COLORS.coralBright,
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              实验道具 · 超尴尬印花 T 恤
            </div>
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.white,
                lineHeight: 1.3,
              }}
            >
              让大学生穿上它
              <br />
              <span style={{ color: SPOTLIGHT_COLORS.goldBright }}>
                独自走进满员教室
              </span>
            </div>
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 22,
                color: SPOTLIGHT_COLORS.iceMuted,
                fontWeight: 500,
              }}
            >
              吉洛维奇团队 · 社交关注度实测
            </div>
          </div>
        </div>

        {/* Lower Card: Full Classroom + Radar Question */}
        <div
          style={{
            opacity: classroomEnter,
            translate: `0px ${interpolate(classroomEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            flex: 1,
            borderRadius: 28,
            backgroundColor: SPOTLIGHT_COLORS.cardBg,
            border: `2px solid ${SPOTLIGHT_COLORS.sky}66`,
            boxShadow: "0 16px 40px rgba(10, 20, 40, 0.36)",
            padding: "20px 20px 16px 20px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 14px",
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 20,
                fontWeight: 800,
                color: SPOTLIGHT_COLORS.skyBright,
                letterSpacing: 1.5,
              }}
            >
              CLASSROOM · 满员教室俯视图
            </span>
            <span
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 20,
                fontWeight: 700,
                color: SPOTLIGHT_COLORS.goldBright,
              }}
            >
              受试者入场 →
            </span>
          </div>

          <svg width={760} height={415} viewBox="0 0 760 415">
            {/* Classroom Floor Grid */}
            <rect
              x={28}
              y={14}
              width={704}
              height={386}
              rx={22}
              fill="rgba(22, 37, 64, 0.56)"
              stroke="rgba(165, 208, 255, 0.22)"
              strokeWidth={2}
            />

            {/* Radar Ripples emanating from Volunteer at bottom center (380, 352) */}
            {radarActive > 0.05 && (
              <g opacity={radarActive}>
                <circle
                  cx={380}
                  cy={352}
                  r={30 + radarCycle * 310}
                  fill="none"
                  stroke={SPOTLIGHT_COLORS.goldBright}
                  strokeWidth={3}
                  opacity={(1 - radarCycle) * 0.7}
                />
                <circle
                  cx={380}
                  cy={352}
                  r={30 + radarCycle2 * 310}
                  fill="none"
                  stroke={SPOTLIGHT_COLORS.skyBright}
                  strokeWidth={2.5}
                  opacity={(1 - radarCycle2) * 0.55}
                />
              </g>
            )}

            {/* 12 Seated Classmates */}
            {seats.map((seat, idx) => {
              const seatPop = interpolate(
                frame,
                [370 + idx * 2, 384 + idx * 2],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              return (
                <g
                  key={`seat-${idx}`}
                  opacity={seatPop}
                  transform={`translate(${seat.x}, ${seat.y})`}
                >
                  {/* Desk */}
                  <rect
                    x={-48}
                    y={-28}
                    width={96}
                    height={18}
                    rx={6}
                    fill="rgba(148, 197, 255, 0.20)"
                  />
                  {/* Student Avatar */}
                  <circle
                    cx={0}
                    cy={10}
                    r={22}
                    fill="#345385"
                    stroke="#8AB8F0"
                    strokeWidth={2.5}
                  />
                  <circle cx={0} cy={4} r={8} fill="#D5E8FF" />
                  <path
                    d="M-12 24 C-12 16 12 16 12 24"
                    fill="#D5E8FF"
                  />
                </g>
              );
            })}

            {/* Volunteer Entering in Awkward Coral Shirt */}
            <g transform="translate(380, 352)">
              <circle
                cx={0}
                cy={0}
                r={38}
                fill={SPOTLIGHT_COLORS.coralSoft}
                stroke={SPOTLIGHT_COLORS.coralBright}
                strokeWidth={3}
              />
              <circle cx={0} cy={-9} r={12} fill="#FFFFFF" />
              <path
                d="M-18 22 C-18 6 18 6 18 22 Z"
                fill={SPOTLIGHT_COLORS.coral}
              />
              <text
                x={0}
                y={-48}
                textAnchor="middle"
                fill={SPOTLIGHT_COLORS.goldBright}
                fontFamily={SPOTLIGHT_FONTS.sans}
                fontSize={22}
                fontWeight={900}
              >
                穿丑 T 恤的你
              </text>
            </g>
          </svg>

          {/* Floating Question Banner */}
          <div
            style={{
              opacity: questionPop,
              scale: `${interpolate(questionPop, [0, 1], [0.88, 1])}`,
              padding: "12px 32px",
              borderRadius: 18,
              backgroundColor: "rgba(255, 209, 102, 0.22)",
              border: `2px solid ${SPOTLIGHT_COLORS.goldBright}`,
              color: SPOTLIGHT_COLORS.white,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: 1,
            }}
          >
            ❓ 到底有多少同学，注意到了这件丑衣服？
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
