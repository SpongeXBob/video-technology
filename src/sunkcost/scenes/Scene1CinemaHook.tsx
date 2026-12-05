import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SC_COLORS, SC_FONTS } from "../theme";

/**
 * Act 1: Everyday Cinema Hook — Bad Movie, Still Can't Leave! (f=0..300)
 * - f=2..70:   Centered hook: "扎心日常 / 花钱看了部大烂片，难受却舍不得走？"
 * - f=72..176: Animated mini cinema gag: protagonist tries to escape to "出口",
 *              gets yanked back at f=120 by a glowing "45元白花了！" chain-ticket!
 * - f=177..300: Sunken Ticket & Anchor Medallion + "不是你太抠门，是大脑最怕承认「亏了」" + golden stamp "沉 没 成 本"
 */
export const Scene1CinemaHook: React.FC = () => {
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

  // Phase 2: Cinema Escape & Chain Pull-Back Gag (f=76..182)
  const gagEnter = interpolate(frame, [76, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const gagFadeOut = interpolate(frame, [170, 182], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Protagonist tries to walk from seat (x=294) toward exit (x=520) f=90..118,
  // then gets yanked back to seat (x=296) by the 45-yuan chain f=120..136!
  const escapeProgress = interpolate(frame, [90, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const yankBackProgress = interpolate(frame, [120, 136], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  const personX = 294 + escapeProgress * 226 - yankBackProgress * 224;
  const personY = 304 - Math.sin(escapeProgress * Math.PI) * 14 + yankBackProgress * 6;
  const isYanked = frame >= 122;
  const chainFlash = interpolate(frame, [118, 124, 142], [0, 1, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 3: Sunken Anchor-Ticket Reveal + "沉 没 成 本" Stamp (f=177..300)
  const revealEnter = interpolate(frame, [177, 196], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const sinkDrop = interpolate(frame, [200, 246], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const badgeStamp = interpolate(frame, [255, 272], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  // Chain link positions between anchor ticket (x=156, y=354) and person ankle (personX-16, personY+56)
  const chainStartX = 160;
  const chainStartY = 352;
  const chainEndX = personX - 18;
  const chainEndY = personY + 54;
  const chainSag = isYanked ? 18 : 6;
  const chainMidX = (chainStartX + chainEndX) / 2;
  const chainMidY = (chainStartY + chainEndY) / 2 + chainSag;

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
          scale: `${interpolate(morphProgress, [0, 1], [1.2, 1]).toFixed(3)}`,
          translate: `0px ${interpolate(morphProgress, [0, 1], [56, 0]).toFixed(2)}px`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: SC_COLORS.coralSoft,
            border: `1.5px solid ${SC_COLORS.coralBright}`,
            color: SC_COLORS.coralBright,
            fontFamily: SC_FONTS.sans,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 1.5,
          }}
        >
          明知是烂片 · 凭啥还要硬撑看完？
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
            scale: `${interpolate(morphProgress, [0, 1], [1, 0.52]).toFixed(3)}`,
            translate: `0px ${interpolate(morphProgress, [0, 1], [0, -320]).toFixed(2)}px`,
          }}
        >
          <div
            style={{
              opacity: line1Enter,
              padding: "10px 28px",
              borderRadius: 999,
              backgroundColor: SC_COLORS.coralSoft,
              border: `1.5px solid ${SC_COLORS.coralBright}`,
              color: SC_COLORS.coralBright,
              fontFamily: SC_FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            扎心日常
          </div>

          <div
            style={{
              opacity: line1Enter,
              translate: `0px ${interpolate(line1Enter, [0, 1], [30, 0]).toFixed(2)}px`,
              fontFamily: SC_FONTS.sans,
              fontSize: 64,
              fontWeight: 900,
              color: SC_COLORS.white,
              letterSpacing: 2,
            }}
          >
            花钱看了部大烂片，
          </div>

          <div
            style={{
              opacity: line2Enter,
              scale: `${interpolate(line2Enter, [0, 1], [0.85, 1]).toFixed(3)}`,
              fontFamily: SC_FONTS.sans,
              fontSize: 66,
              fontWeight: 900,
              color: SC_COLORS.goldBright,
              letterSpacing: 2,
              textShadow: "0 0 36px rgba(255, 209, 102, 0.55)",
            }}
          >
            难受却舍不得走？
          </div>
        </div>
      )}

      {/* Phase 2: Cinema Seat & Chain Pull-Back Gag */}
      {frame >= 74 && frame < 184 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 130,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            opacity: gagEnter * gagFadeOut,
            translate: `0px ${interpolate(gagEnter, [0, 1], [36, 0]).toFixed(2)}px`,
          }}
        >
          <div
            style={{
              width: "100%",
              borderRadius: 34,
              backgroundColor: SC_COLORS.cardBgStrong,
              border: `2px solid ${
                isYanked ? SC_COLORS.coralBright : SC_COLORS.cardBorder
              }`,
              boxShadow: isYanked
                ? "0 20px 54px rgba(255, 107, 122, 0.30)"
                : "0 18px 46px rgba(20, 8, 16, 0.36)",
              padding: "28px 26px 26px 26px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <svg width={748} height={470} viewBox="0 0 748 470">
              {/* Top Cinema Screen */}
              <rect
                x={84}
                y={18}
                width={580}
                height={102}
                rx={20}
                fill="rgba(34, 14, 28, 0.88)"
                stroke={SC_COLORS.coralBright}
                strokeWidth={3}
              />
              <text
                x={374}
                y={62}
                textAnchor="middle"
                fill={SC_COLORS.coralBright}
                fontSize={34}
                fontWeight={900}
                fontFamily={SC_FONTS.sans}
              >
                烂片预警 · 评分 2.1 分
              </text>
              <text
                x={374}
                y={100}
                textAnchor="middle"
                fill={SC_COLORS.creamMuted}
                fontSize={22}
                fontWeight={700}
                fontFamily={SC_FONTS.sans}
              >
                才演了二十分钟，已经如坐针毡…
              </text>

              {/* Floor Line */}
              <line
                x1={32}
                y1={414}
                x2={716}
                y2={414}
                stroke="rgba(255, 224, 214, 0.25)"
                strokeWidth={3}
                strokeLinecap="round"
              />

              {/* Green Exit Sign on the Right */}
              <g transform="translate(576, 178)">
                <rect
                  x={0}
                  y={0}
                  width={134}
                  height={56}
                  rx={14}
                  fill="rgba(52, 211, 153, 0.22)"
                  stroke={SC_COLORS.mintBright}
                  strokeWidth={2.5}
                />
                <text
                  x={67}
                  y={37}
                  textAnchor="middle"
                  fill={SC_COLORS.mintBright}
                  fontSize={26}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  出口 →
                </text>
                {/* Open Exit Door Frame */}
                <rect
                  x={16}
                  y={74}
                  width={102}
                  height={162}
                  rx={10}
                  fill="rgba(52, 211, 153, 0.14)"
                  stroke={SC_COLORS.mint}
                  strokeWidth={3}
                  strokeDasharray="8 6"
                />
              </g>

              {/* Velvet Cinema Seat */}
              <g transform="translate(248, 286)">
                <rect
                  x={0}
                  y={16}
                  width={92}
                  height={98}
                  rx={18}
                  fill="#7A314F"
                  stroke={SC_COLORS.coralBright}
                  strokeWidth={3}
                />
                <rect
                  x={-12}
                  y={64}
                  width={116}
                  height={44}
                  rx={14}
                  fill="#943B5E"
                  stroke={SC_COLORS.goldBright}
                  strokeWidth={2.5}
                />
                <rect x={16} y={108} width={14} height={20} rx={4} fill="#5C223B" />
                <rect x={62} y={108} width={14} height={20} rx={4} fill="#5C223B" />
              </g>

              {/* Glowing Coral Chain Linking Ticket to Protagonist */}
              <path
                d={`M ${chainStartX} ${chainStartY} Q ${chainMidX} ${chainMidY} ${chainEndX} ${chainEndY}`}
                fill="none"
                stroke={isYanked ? SC_COLORS.coral : SC_COLORS.gold}
                strokeWidth={9 + chainFlash * 4}
                strokeDasharray="16 10"
                strokeLinecap="round"
                opacity={0.96}
              />

              {/* Heavy Anchor Movie Ticket on the Left */}
              <g transform="translate(38, 294)">
                <rect
                  x={0}
                  y={0}
                  width={136}
                  height={114}
                  rx={18}
                  fill="linear-gradient(180deg, #FFD166, #F59E0B)"
                  stroke={SC_COLORS.goldBright}
                  strokeWidth={4}
                  style={{ fill: "#FFBE42" }}
                />
                {/* Ticket Side Notches */}
                <circle cx={0} cy={57} r={11} fill="#3E1E34" />
                <circle cx={136} cy={57} r={11} fill="#3E1E34" />
                <text
                  x={68}
                  y={48}
                  textAnchor="middle"
                  fill={SC_COLORS.inkDark}
                  fontSize={34}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  45 元
                </text>
                <rect
                  x={18}
                  y={64}
                  width={100}
                  height={32}
                  rx={10}
                  fill={SC_COLORS.inkDark}
                />
                <text
                  x={68}
                  y={87}
                  textAnchor="middle"
                  fill={SC_COLORS.goldBright}
                  fontSize={20}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  已核销
                </text>
              </g>

              {/* Impact Burst Ring when Yanked */}
              {chainFlash > 0.1 && (
                <circle
                  cx={chainEndX}
                  cy={chainEndY}
                  r={18 + (1 - chainFlash) * 42}
                  fill="none"
                  stroke={SC_COLORS.coralBright}
                  strokeWidth={5}
                  opacity={chainFlash}
                />
              )}

              {/* Cute Protagonist */}
              <g transform={`translate(${personX.toFixed(2)}, ${personY.toFixed(2)})`}>
                {/* Body */}
                <rect
                  x={-26}
                  y={10}
                  width={52}
                  height={58}
                  rx={20}
                  fill={isYanked ? "#FFD7DD" : "#E5FBF3"}
                  stroke={SC_COLORS.white}
                  strokeWidth={3.5}
                />
                {/* Head */}
                <circle
                  cx={0}
                  cy={-18}
                  r={27}
                  fill={SC_COLORS.white}
                  stroke={isYanked ? SC_COLORS.coralBright : SC_COLORS.mintBright}
                  strokeWidth={4}
                />
                {/* Eyes */}
                <circle cx={-9} cy={-21} r={3.8} fill={SC_COLORS.inkDark} />
                <circle cx={9} cy={-21} r={3.8} fill={SC_COLORS.inkDark} />
                {/* Mouth */}
                {isYanked ? (
                  <path
                    d="M -10 -7 Q 0 -13 10 -7"
                    fill="none"
                    stroke={SC_COLORS.coral}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                ) : (
                  <ellipse cx={0} cy={-8} rx={6} ry={4.5} fill={SC_COLORS.inkDark} />
                )}
                {/* Sweat Drop */}
                <path
                  d="M 24 -32 C 28 -25 29 -20 24 -18 C 19 -20 20 -25 24 -32 Z"
                  fill={SC_COLORS.skyBright}
                />
              </g>

              {/* Dynamic Thought Bubble Above Protagonist */}
              <g
                transform={`translate(${Math.min(
                  Math.max(personX, 235),
                  500
                ).toFixed(2)}, 182)`}
              >
                <rect
                  x={-168}
                  y={-36}
                  width={336}
                  height={68}
                  rx={24}
                  fill={isYanked ? SC_COLORS.coral : SC_COLORS.mint}
                  stroke={SC_COLORS.white}
                  strokeWidth={3.5}
                />
                <text
                  x={0}
                  y={9}
                  textAnchor="middle"
                  fill={isYanked ? SC_COLORS.white : SC_COLORS.inkDark}
                  fontSize={29}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  {isYanked ? "45块白花了！忍忍看完！" : "太难看了，溜了溜了！"}
                </text>
              </g>
            </svg>

            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                color: isYanked ? SC_COLORS.goldBright : SC_COLORS.creamLight,
                textAlign: "center",
                letterSpacing: 1,
                whiteSpace: "nowrap",
              }}
            >
              {isYanked
                ? "刚要起身，就被「花掉的票钱」死死拽回座位！"
                : "明明已经坐立难安，决定起身离场…"}
            </div>
          </div>
        </div>
      )}

      {/* Phase 3: Concept Medallion + Golden Stamp "沉 没 成 本" */}
      {frame >= 177 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 140,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 210,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 38,
            opacity: revealEnter,
            scale: `${interpolate(revealEnter, [0, 1], [0.88, 1]).toFixed(3)}`,
          }}
        >
          {/* Bespoke Sunken Coin-Ticket & Anchor Medallion */}
          <div
            style={{
              width: 340,
              height: 340,
              borderRadius: 54,
              backgroundColor: SC_COLORS.cardBgStrong,
              border: `3px solid ${SC_COLORS.goldBright}`,
              boxShadow:
                "0 22px 60px rgba(255, 209, 102, 0.26), inset 0 0 42px rgba(255, 107, 122, 0.20)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width={290} height={290} viewBox="0 0 290 290">
              {/* Waterline */}
              <path
                d="M 24 148 Q 70 132 116 148 T 208 148 T 266 148"
                fill="none"
                stroke={SC_COLORS.skyBright}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.85}
              />
              {/* Underwater Shaded Zone */}
              <rect
                x={24}
                y={152}
                width={242}
                height={112}
                rx={22}
                fill="rgba(96, 197, 250, 0.14)"
              />
              {/* Sinking Ticket + Chain */}
              <g
                transform={`translate(0, ${(sinkDrop * 26).toFixed(2)})`}
              >
                {/* Floating Top Ring */}
                <circle
                  cx={145}
                  cy={58}
                  r={18}
                  fill="none"
                  stroke={SC_COLORS.goldBright}
                  strokeWidth={6}
                />
                {/* Vertical Chain */}
                <line
                  x1={145}
                  y1={76}
                  x2={145}
                  y2={176}
                  stroke={SC_COLORS.coralBright}
                  strokeWidth={8}
                  strokeDasharray="14 9"
                  strokeLinecap="round"
                />
                {/* Sunken Coin Weight */}
                <circle
                  cx={145}
                  cy={206}
                  r={40}
                  fill={SC_COLORS.gold}
                  stroke={SC_COLORS.white}
                  strokeWidth={4}
                />
                <text
                  x={145}
                  y={220}
                  textAnchor="middle"
                  fill={SC_COLORS.inkDark}
                  fontSize={42}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  ￥
                </text>
              </g>
              {/* Tiny Bubbles */}
              <circle cx={96} cy={184} r={6} fill={SC_COLORS.skyBright} opacity={0.65} />
              <circle cx={196} cy={172} r={8} fill={SC_COLORS.skyBright} opacity={0.55} />
              <circle cx={182} cy={214} r={5} fill={SC_COLORS.skyBright} opacity={0.65} />
            </svg>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 44,
                fontWeight: 900,
                color: SC_COLORS.creamLight,
                letterSpacing: 1.5,
              }}
            >
              不是你太抠门，
            </div>
            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 48,
                fontWeight: 900,
                color: SC_COLORS.goldBright,
                letterSpacing: 1.5,
                textShadow: "0 0 28px rgba(255, 209, 102, 0.45)",
              }}
            >
              是大脑最怕承认「亏了」
            </div>
          </div>

          {/* Golden Beat-Drop Stamp */}
          <div
            style={{
              opacity: badgeStamp,
              scale: `${interpolate(badgeStamp, [0, 1], [1.45, 1]).toFixed(3)}`,
              padding: "22px 68px",
              borderRadius: 28,
              background: `linear-gradient(90deg, ${SC_COLORS.gold} 0%, ${SC_COLORS.goldBright} 100%)`,
              color: SC_COLORS.inkDark,
              fontFamily: SC_FONTS.sans,
              fontSize: 62,
              fontWeight: 900,
              letterSpacing: 14,
              boxShadow: "0 14px 48px rgba(255, 209, 102, 0.52)",
            }}
          >
            沉 没 成 本
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
