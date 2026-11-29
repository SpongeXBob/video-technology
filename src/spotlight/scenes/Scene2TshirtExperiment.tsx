import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

/**
 * Act 2: Cornell University Classic Experiment — "显眼包 T 恤" (f=300..512)
 * Single-focus design: 100% pure Chinese, zero English, zero competing bottom card!
 * One calm, unified vertical visual flow that stays stable for a full 7.1 seconds.
 */
export const Scene2TshirtExperiment: React.FC = () => {
  const frame = useCurrentFrame();

  const headerEnter = interpolate(frame, [300, 316], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const shirtEnter = interpolate(frame, [316, 334], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const classroomEnter = interpolate(frame, [364, 386], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const radarActive = interpolate(frame, [403, 418], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const questionPop = interpolate(frame, [428, 446], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.45)),
  });

  const radarCycle = ((frame - 403) % 36) / 36;
  const radarCycle2 = ((frame - 403 + 18) % 36) / 36;

  // 12 classmates in 3 rows x 4 columns
  const seats: { x: number; y: number }[] = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      seats.push({
        x: 135 + col * 176,
        y: 78 + row * 94,
      });
    }
  }

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 22,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 44,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        {/* Clean Pure-Chinese Header Pill */}
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [-18, 0])}px`,
            padding: "12px 32px",
            borderRadius: 999,
            backgroundColor: "rgba(56, 189, 248, 0.18)",
            border: `1.5px solid ${SPOTLIGHT_COLORS.skyBright}88`,
            color: SPOTLIGHT_COLORS.skyBright,
            fontFamily: SPOTLIGHT_FONTS.sans,
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          康奈尔大学经典实验
        </div>

        {/* Upper Card: Awkward T-Shirt */}
        <div
          style={{
            opacity: shirtEnter,
            scale: `${interpolate(shirtEnter, [0, 1], [0.88, 1])}`,
            width: "100%",
            padding: "28px 34px",
            borderRadius: 30,
            backgroundColor: SPOTLIGHT_COLORS.cardBg,
            border: `2px solid ${SPOTLIGHT_COLORS.cardBorder}`,
            boxShadow: "0 16px 40px rgba(10, 20, 40, 0.35)",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 30,
          }}
        >
          <svg width={210} height={210} viewBox="0 0 210 210">
            <path
              d="M66 28 L86 24 Q105 42 124 24 L144 28 L194 64 L172 102 L150 88 L150 186 L60 186 L60 88 L38 102 L16 64 Z"
              fill={SPOTLIGHT_COLORS.coral}
              stroke="#FFE4EC"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <path
              d="M84 24 Q105 48 126 24"
              fill="none"
              stroke="#FFE4EC"
              strokeWidth={4}
            />
            <rect
              x={74}
              y={64}
              width={62}
              height={76}
              rx={10}
              fill="#FFF3C4"
              stroke="#1B2E4E"
              strokeWidth={3}
            />
            <circle cx={105} cy={93} r={16} fill="#FFD166" stroke="#1B2E4E" strokeWidth={2.5} />
            <circle cx={99} cy={90} r={2.5} fill="#1B2E4E" />
            <circle cx={111} cy={90} r={2.5} fill="#1B2E4E" />
            <path
              d="M97 99 Q105 107 113 99"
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
              fontFamily={SPOTLIGHT_FONTS.sans}
              fontSize={16}
              fontWeight={900}
            >
              显眼包
            </text>
          </svg>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 42,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.white,
                lineHeight: 1.32,
              }}
            >
              穿上这件「丑 T 恤」
              <br />
              <span style={{ color: SPOTLIGHT_COLORS.goldBright }}>
                独自走进满员教室
              </span>
            </div>
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 24,
                color: SPOTLIGHT_COLORS.iceMuted,
                fontWeight: 600,
              }}
            >
              心理学家吉洛维奇 · 真实课堂实测
            </div>
          </div>
        </div>

        {/* Lower Card: Full Classroom + One Clear Question */}
        <div
          style={{
            opacity: classroomEnter,
            translate: `0px ${interpolate(classroomEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            borderRadius: 30,
            backgroundColor: SPOTLIGHT_COLORS.cardBg,
            border: `2px solid ${SPOTLIGHT_COLORS.sky}66`,
            boxShadow: "0 16px 40px rgba(10, 20, 40, 0.36)",
            padding: "24px 20px 26px 20px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          <svg width={760} height={470} viewBox="0 0 760 470">
            <rect
              x={28}
              y={14}
              width={704}
              height={442}
              rx={22}
              fill="rgba(22, 37, 64, 0.56)"
              stroke="rgba(165, 208, 255, 0.22)"
              strokeWidth={2}
            />

            {/* Radar Ripples emanating from Volunteer at bottom center */}
            {radarActive > 0.05 && (
              <g opacity={radarActive}>
                <circle
                  cx={380}
                  cy={398}
                  r={30 + radarCycle * 340}
                  fill="none"
                  stroke={SPOTLIGHT_COLORS.goldBright}
                  strokeWidth={3}
                  opacity={(1 - radarCycle) * 0.72}
                />
                <circle
                  cx={380}
                  cy={398}
                  r={30 + radarCycle2 * 340}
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
                [368 + idx * 2, 382 + idx * 2],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              return (
                <g
                  key={`seat-${idx}`}
                  opacity={seatPop}
                  transform={`translate(${seat.x}, ${seat.y})`}
                >
                  <rect
                    x={-48}
                    y={-28}
                    width={96}
                    height={18}
                    rx={6}
                    fill="rgba(148, 197, 255, 0.20)"
                  />
                  <circle
                    cx={0}
                    cy={10}
                    r={22}
                    fill="#345385"
                    stroke="#8AB8F0"
                    strokeWidth={2.5}
                  />
                  <circle cx={0} cy={4} r={8} fill="#D5E8FF" />
                  <path d="M-12 24 C-12 16 12 16 12 24" fill="#D5E8FF" />
                </g>
              );
            })}

            {/* Volunteer Entering */}
            <g transform="translate(380, 398)">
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

          {/* Single Focused Question Banner */}
          <div
            style={{
              opacity: questionPop,
              scale: `${interpolate(questionPop, [0, 1], [0.88, 1])}`,
              padding: "16px 36px",
              borderRadius: 20,
              background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.gold} 0%, ${SPOTLIGHT_COLORS.goldBright} 100%)`,
              color: SPOTLIGHT_COLORS.inkDark,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 1.5,
              boxShadow: "0 8px 28px rgba(255, 209, 102, 0.45)",
            }}
          >
            猜猜看：有多少同学注意到了？
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
