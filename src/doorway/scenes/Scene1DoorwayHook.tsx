import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DW_COLORS, DW_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 1: Hilarious Everyday Hook — Walk Into a Room, Mind Goes Blank! (f=0..300)
 * - f=2..70:   Centered hook: "离谱日常 / 兴冲冲走进房间，突然忘了要干嘛？"
 * - f=72..176: Animated mini floorplan: person carries "去拿剪刀！" -> crosses glowing amber doorway at f=124 -> bubble wipes to "我是谁？我在哪？"!
 * - f=177..300: Glowing Doorway Medallion + "不是你变傻了，是「那扇门」按了清屏键" + golden stamp "门 口 效 应"
 */
export const Scene1DoorwayHook: React.FC = () => {
  const frame = useCurrentFrame();

  const line1Enter = interpolate(frame, [1, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const line2Enter = interpolate(frame, [24, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });

  const morphProgress = interpolate(frame, [62, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const heroOpacity = interpolate(frame, [65, 73], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillOpacity = interpolate(frame, [71, 79], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2: Animated Floorplan Gag (f=76..182)
  const gagEnter = interpolate(frame, [76, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const gagFadeOut = interpolate(frame, [170, 182], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Person walks smoothly from Living Room (x=175) -> across Doorway (x=400 at f=124) -> Kitchen (x=615)
  const walkX = interpolate(frame, [88, 152], [175, 615], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });
  const crossedDoor = walkX >= 400;
  const doorFlash = interpolate(frame, [118, 126, 140], [0, 1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 3: Glowing Doorway Reveal + "门 口 效 应" Stamp (f=177..300)
  const doorReveal = interpolate(frame, [177, 196], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const doorOpenAngle = interpolate(frame, [201, 245], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const badgeStamp = interpolate(frame, [255, 272], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  return (
    <AbsoluteFill>
      {/* Top Reminder Pill */}
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 22,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          display: "flex",
          justifyContent: "center",
          opacity: pillOpacity,
          scale: `${interpolate(morphProgress, [0, 1], [1.2, 1])}`,
          translate: `0px ${interpolate(morphProgress, [0, 1], [56, 0])}px`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: DW_COLORS.amberSoft,
            border: `1.5px solid ${DW_COLORS.amberBright}`,
            color: DW_COLORS.amberBright,
            fontFamily: DW_FONTS.sans,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 1.5,
          }}
        >
          一进房间就断片 · 我进来干嘛来着？
        </div>
      </div>

      {/* Phase 1: Opening Hero Hook */}
      {frame < 75 && (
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
            textAlign: "center",
            gap: 30,
            opacity: heroOpacity,
            scale: `${interpolate(morphProgress, [0, 1], [1, 0.52])}`,
            translate: `0px ${interpolate(morphProgress, [0, 1], [0, -320])}px`,
          }}
        >
          <div
            style={{
              opacity: line1Enter,
              padding: "10px 28px",
              borderRadius: 999,
              backgroundColor: DW_COLORS.amberSoft,
              border: `1.5px solid ${DW_COLORS.amberBright}`,
              color: DW_COLORS.amberBright,
              fontFamily: DW_FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            离谱日常
          </div>

          <div
            style={{
              opacity: line1Enter,
              translate: `0px ${interpolate(line1Enter, [0, 1], [30, 0])}px`,
              fontFamily: DW_FONTS.sans,
              fontSize: 66,
              fontWeight: 900,
              color: DW_COLORS.white,
              letterSpacing: 2,
            }}
          >
            兴冲冲走进房间，
          </div>

          <div
            style={{
              opacity: line2Enter,
              scale: `${interpolate(line2Enter, [0, 1], [0.85, 1])}`,
              fontFamily: DW_FONTS.sans,
              fontSize: 68,
              fontWeight: 900,
              color: DW_COLORS.goldBright,
              letterSpacing: 2,
              textShadow: "0 0 36px rgba(255, 209, 102, 0.55)",
            }}
          >
            突然忘了要干嘛？
          </div>
        </div>
      )}

      {/* Phase 2: Animated Floorplan Walk Across Glowing Doorway (f=76..184) */}
      {frame >= 76 && frame < 184 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 90,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 130,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            opacity: gagEnter * gagFadeOut,
          }}
        >
          <div
            style={{
              width: "100%",
              borderRadius: 34,
              backgroundColor: DW_COLORS.cardBg,
              border: `2px solid ${DW_COLORS.cardBorder}`,
              boxShadow: "0 18px 46px rgba(12, 34, 46, 0.42)",
              padding: "28px 20px",
              boxSizing: "border-box",
            }}
          >
            <svg width={760} height={470} viewBox="0 0 760 470">
              {/* Left Room: Living Room */}
              <rect
                x={24}
                y={40}
                width={356}
                height={390}
                rx={24}
                fill="rgba(45, 212, 191, 0.10)"
                stroke="rgba(188, 224, 234, 0.35)"
                strokeWidth={3}
              />
              <text
                x={202}
                y={92}
                textAnchor="middle"
                fill={DW_COLORS.mintBright}
                fontFamily={DW_FONTS.sans}
                fontSize={30}
                fontWeight={900}
              >
                客厅
              </text>

              {/* Right Room: Kitchen */}
              <rect
                x={380}
                y={40}
                width={356}
                height={390}
                rx={24}
                fill="rgba(255, 159, 67, 0.10)"
                stroke="rgba(255, 200, 133, 0.35)"
                strokeWidth={3}
              />
              <text
                x={558}
                y={92}
                textAnchor="middle"
                fill={DW_COLORS.amberBright}
                fontFamily={DW_FONTS.sans}
                fontSize={30}
                fontWeight={900}
              >
                厨房
              </text>

              {/* Glowing Threshold Doorway Beam in Center (x=380) */}
              <rect
                x={368}
                y={150}
                width={24}
                height={190}
                rx={12}
                fill={DW_COLORS.amber}
                opacity={0.45 + 0.55 * doorFlash}
              />
              <line
                x1={380}
                y1={140}
                x2={380}
                y2={350}
                stroke={DW_COLORS.goldBright}
                strokeWidth={6}
                strokeLinecap="round"
              />
              <text
                x={380}
                y={392}
                textAnchor="middle"
                fill={DW_COLORS.goldBright}
                fontFamily={DW_FONTS.sans}
                fontSize={24}
                fontWeight={900}
              >
                🚪 房门
              </text>

              {/* Dotted Walk Path */}
              <line
                x1={155}
                y1={270}
                x2={600}
                y2={270}
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth={4}
                strokeDasharray="10 10"
              />

              {/* Walking Character + Thought Bubble */}
              <g transform={`translate(${walkX}, 270)`}>
                {/* Thought Bubble above Head */}
                <g transform="translate(0, -104)">
                  <rect
                    x={crossedDoor ? -128 : -106}
                    y={-32}
                    width={crossedDoor ? 256 : 212}
                    height={56}
                    rx={20}
                    fill={
                      crossedDoor
                        ? "rgba(255, 107, 139, 0.94)"
                        : "rgba(255, 209, 102, 0.96)"
                    }
                    stroke="#FFFFFF"
                    strokeWidth={3}
                  />
                  <text
                    x={0}
                    y={5}
                    textAnchor="middle"
                    fill={crossedDoor ? "#FFFFFF" : DW_COLORS.inkDark}
                    fontFamily={DW_FONTS.sans}
                    fontSize={26}
                    fontWeight={900}
                  >
                    {crossedDoor ? "我是谁？我在哪？" : "✂️ 去拿剪刀！"}
                  </text>
                </g>

                {/* Cute Character Avatar */}
                <circle
                  cx={0}
                  cy={-16}
                  r={28}
                  fill="#FFFFFF"
                  stroke={crossedDoor ? DW_COLORS.coralBright : DW_COLORS.goldBright}
                  strokeWidth={4}
                />
                <circle cx={-9} cy={-18} r={4} fill={DW_COLORS.inkDark} />
                <circle cx={9} cy={-18} r={4} fill={DW_COLORS.inkDark} />
                <path
                  d={crossedDoor ? "M-9 -4 Q0 -10 9 -4" : "M-9 -6 Q0 2 9 -6"}
                  fill="none"
                  stroke={DW_COLORS.inkDark}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
                <path
                  d="M-32 48 C-32 14 32 14 32 48 Z"
                  fill={crossedDoor ? DW_COLORS.coral : DW_COLORS.mint}
                  stroke="#FFFFFF"
                  strokeWidth={3}
                />
              </g>
            </svg>
          </div>

          <div
            style={{
              padding: "18px 40px",
              borderRadius: 22,
              backgroundColor: crossedDoor ? DW_COLORS.coralSoft : DW_COLORS.cardBgStrong,
              border: `2px solid ${
                crossedDoor ? DW_COLORS.coralBright : DW_COLORS.cardBorder
              }`,
              fontFamily: DW_FONTS.sans,
              fontSize: 40,
              fontWeight: 900,
              color: DW_COLORS.white,
              letterSpacing: 1.5,
              textAlign: "center",
            }}
          >
            {crossedDoor ? (
              <>
                刚跨过门框，<span style={{ color: DW_COLORS.coralBright }}>脑子瞬间清屏！</span>
              </>
            ) : (
              <>
                明明在客厅还记得<span style={{ color: DW_COLORS.goldBright }}>清清楚楚</span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Phase 3: Glowing Doorway Medallion + "门 口 效 应" Stamp (f=177..300) */}
      {frame >= 177 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 96,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            opacity: doorReveal,
          }}
        >
          <div
            style={{
              fontFamily: DW_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              color: DW_COLORS.white,
              textAlign: "center",
              lineHeight: 1.38,
              letterSpacing: 1.5,
            }}
          >
            不是你变傻了，
            <br />
            是<span style={{ color: DW_COLORS.goldBright }}>「那扇门」</span>顺手按了清屏键
          </div>

          {/* Iconic Radiant Opening Doorway Vector */}
          <svg width={360} height={380} viewBox="0 0 360 380">
            <defs>
              <radialGradient id="doorWarmGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF2AA" stopOpacity={0.95} />
                <stop offset="55%" stopColor="#FF9F43" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#FF9F43" stopOpacity={0} />
              </radialGradient>
            </defs>
            {/* Warm Golden Aura Behind Door */}
            <circle cx={180} cy={190} r={168} fill="url(#doorWarmGlow)" />
            {/* Door Frame */}
            <rect
              x={84}
              y={36}
              width={192}
              height={304}
              rx={18}
              fill="#FFF2AA"
              stroke={DW_COLORS.amberBright}
              strokeWidth={10}
            />
            {/* Opening Door Leaf (swings gently open!) */}
            <polygon
              points={`92,44 ${268 - 90 * doorOpenAngle},${44 + 26 * doorOpenAngle} ${268 - 90 * doorOpenAngle},${332 - 26 * doorOpenAngle} 92,332`}
              fill="#275B72"
              stroke="#EAF8FB"
              strokeWidth={4}
            />
            {/* Door Handle */}
            <circle
              cx={244 - 84 * doorOpenAngle}
              cy={192}
              r={9}
              fill={DW_COLORS.goldBright}
            />
            {/* Floor Line */}
            <line
              x1={44}
              y1={340}
              x2={316}
              y2={340}
              stroke={DW_COLORS.goldBright}
              strokeWidth={5}
              strokeLinecap="round"
            />
          </svg>

          {/* Golden Stamp: 门 口 效 应 */}
          <div
            style={{
              opacity: badgeStamp,
              scale: `${interpolate(badgeStamp, [0, 1], [1.35, 1])}`,
              padding: "20px 58px",
              borderRadius: 24,
              background: `linear-gradient(90deg, ${DW_COLORS.gold} 0%, ${DW_COLORS.goldBright} 100%)`,
              color: DW_COLORS.inkDark,
              fontFamily: DW_FONTS.sans,
              fontSize: 54,
              fontWeight: 900,
              letterSpacing: 12,
              boxShadow: "0 12px 42px rgba(255, 209, 102, 0.52)",
            }}
          >
            门 口 效 应
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
