import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SC_COLORS, SC_FONTS } from "../theme";

/**
 * Act 4: Brain Truth — Loss Aversion Scale (f=847..1190) + Everyday Traps (f=1192..1349)
 */
export const Scene4LossAversionScale: React.FC = () => {
  const frame = useCurrentFrame();

  // Part 1: Loss Aversion Balance Scale (f=847..1192)
  const p1Enter = interpolate(frame, [847, 864], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const p1FadeOut = interpolate(frame, [1182, 1192], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Weight drops on left pan at f=958 -> scale tilts continuously from 0 to -17 deg!
  const weightDrop = interpolate(frame, [956, 978], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });
  const tiltDeg = interpolate(frame, [962, 1020], [0, -16.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const alarmReveal = interpolate(frame, [1046, 1064], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });

  // Scale beam endpoints in SVG coords (pivot at cx=374, cy=188, half-arm=200)
  const rad = (tiltDeg * Math.PI) / 180;
  const pivotX = 374;
  const pivotY = 188;
  const armLen = 198;
  const leftX = pivotX - Math.cos(rad) * armLen;
  const leftY = pivotY - Math.sin(rad) * armLen;
  const rightX = pivotX + Math.cos(rad) * armLen;
  const rightY = pivotY + Math.sin(rad) * armLen;

  // Part 2: 3 Everyday "来都来了" Traps (f=1192..1349)
  const p2Enter = interpolate(frame, [1192, 1206], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const card1 = interpolate(frame, [1206, 1222], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const card2 = interpolate(frame, [1240, 1256], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const card3 = interpolate(frame, [1272, 1288], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const finaleBar = interpolate(frame, [1296, 1314], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.45)),
  });

  const traps = [
    {
      anim: card1,
      title: "难喝的 30 元奶茶",
      action: "捏着鼻子硬喝完",
      tag: "怕浪费",
      color: SC_COLORS.amberBright,
      icon: "cup",
    },
    {
      anim: card2,
      title: "排了 40 分钟网红队",
      action: "明知难吃不肯撤",
      tag: "都排了",
      color: SC_COLORS.coralBright,
      icon: "clock",
    },
    {
      anim: card3,
      title: "消耗自己的烂关系",
      action: "舍不得几年青春",
      tag: "不甘心",
      color: SC_COLORS.goldBright,
      icon: "heart",
    },
  ] as const;

  return (
    <AbsoluteFill>
      {/* PART 1: Loss Aversion Scale (f=847..1192) */}
      {frame < 1194 && (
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
            opacity: p1Enter * p1FadeOut,
          }}
        >
          <div
            style={{
              padding: "11px 32px",
              borderRadius: 999,
              backgroundColor: SC_COLORS.amberSoft,
              border: `1.5px solid ${SC_COLORS.amberBright}`,
              color: SC_COLORS.amberBright,
              fontFamily: SC_FONTS.sans,
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: 3,
            }}
          >
            大脑底层真相 · 损失厌恶
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 42,
                fontWeight: 900,
                color: SC_COLORS.white,
              }}
            >
              大脑对「认亏」的痛感
            </div>
            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 48,
                fontWeight: 900,
                color: SC_COLORS.coralBright,
                textShadow: "0 0 24px rgba(255, 107, 122, 0.45)",
              }}
            >
              直接放大 2 倍！
            </div>
          </div>

          {/* Animated Balance Scale Card */}
          <div
            style={{
              width: "100%",
              borderRadius: 32,
              backgroundColor: SC_COLORS.cardBgStrong,
              border: `2px solid ${
                frame >= 962 ? SC_COLORS.coralBright : SC_COLORS.cardBorder
              }`,
              boxShadow: "0 18px 46px rgba(20, 8, 16, 0.36)",
              padding: "22px 24px 26px 24px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <svg width={748} height={440} viewBox="0 0 748 440">
              {/* Scale Base & Pillar */}
              <rect x={284} y={396} width={180} height={24} rx={12} fill="#7B4562" />
              <rect x={360} y={188} width={28} height={212} rx={10} fill="#965678" />
              {/* Center Fulcrum */}
              <circle
                cx={pivotX}
                cy={pivotY}
                r={22}
                fill={SC_COLORS.gold}
                stroke={SC_COLORS.white}
                strokeWidth={4}
              />

              {/* Tilting Balance Beam */}
              <line
                x1={leftX.toFixed(2)}
                y1={leftY.toFixed(2)}
                x2={rightX.toFixed(2)}
                y2={rightY.toFixed(2)}
                stroke={SC_COLORS.goldBright}
                strokeWidth={12}
                strokeLinecap="round"
              />

              {/* LEFT PAN: Sunk Cost Old Debt (Heavy Coral Drop) */}
              <g transform={`translate(${leftX.toFixed(2)}, ${leftY.toFixed(2)})`}>
                <line x1={0} y1={0} x2={-48} y2={92} stroke={SC_COLORS.creamMuted} strokeWidth={3.5} />
                <line x1={0} y1={0} x2={48} y2={92} stroke={SC_COLORS.creamMuted} strokeWidth={3.5} />
                <path
                  d="M -78 92 L 78 92 Q 66 116 0 116 Q -66 116 -78 92 Z"
                  fill={SC_COLORS.coral}
                  stroke={SC_COLORS.white}
                  strokeWidth={3}
                />
                {/* Heavy 2x Pain Block Dropping In */}
                <g
                  transform={`translate(0, ${(
                    interpolate(weightDrop, [0, 1], [-120, 0])
                  ).toFixed(2)})`}
                  opacity={Math.max(0.25, weightDrop)}
                >
                  <rect
                    x={-80}
                    y={0}
                    width={160}
                    height={90}
                    rx={20}
                    fill="#FF4F64"
                    stroke={SC_COLORS.goldBright}
                    strokeWidth={3.5}
                  />
                  <text
                    x={0}
                    y={40}
                    textAnchor="middle"
                    fill={SC_COLORS.white}
                    fontSize={24}
                    fontWeight={900}
                    fontFamily={SC_FONTS.sans}
                  >
                    已沉底旧账
                  </text>
                  <text
                    x={0}
                    y={74}
                    textAnchor="middle"
                    fill={SC_COLORS.goldBright}
                    fontSize={26}
                    fontWeight={900}
                    fontFamily={SC_FONTS.sans}
                  >
                    痛感 × 2 倍
                  </text>
                </g>
              </g>

              {/* RIGHT PAN: Future Happiness (Lifted & Shrunk) */}
              <g transform={`translate(${rightX.toFixed(2)}, ${rightY.toFixed(2)})`}>
                <line x1={0} y1={0} x2={-44} y2={88} stroke={SC_COLORS.creamMuted} strokeWidth={3.5} />
                <line x1={0} y1={0} x2={44} y2={88} stroke={SC_COLORS.creamMuted} strokeWidth={3.5} />
                <path
                  d="M -70 88 L 70 88 Q 58 110 0 110 Q -58 110 -70 88 Z"
                  fill={SC_COLORS.mint}
                  stroke={SC_COLORS.white}
                  strokeWidth={3}
                />
                <rect
                  x={-64}
                  y={24}
                  width={128}
                  height={62}
                  rx={16}
                  fill="rgba(52, 211, 153, 0.28)"
                  stroke={SC_COLORS.mintBright}
                  strokeWidth={3}
                />
                <text
                  x={0}
                  y={64}
                  textAnchor="middle"
                  fill={SC_COLORS.white}
                  fontSize={24}
                  fontWeight={900}
                  fontFamily={SC_FONTS.sans}
                >
                  未来好时光
                </text>
              </g>
            </svg>
          </div>

          {/* Brain Inner Voice Banner */}
          <div
            style={{
              width: "100%",
              padding: "24px 30px",
              borderRadius: 24,
              backgroundColor:
                frame >= 1046
                  ? "rgba(255, 107, 122, 0.24)"
                  : "rgba(255, 255, 255, 0.08)",
              border: `2px solid ${
                frame >= 1046 ? SC_COLORS.coralBright : SC_COLORS.cardBorder
              }`,
              textAlign: "center",
              boxSizing: "border-box",
              opacity: frame >= 1046 ? alarmReveal : 0.92,
              scale: `${
                frame >= 1046
                  ? interpolate(alarmReveal, [0, 1], [0.92, 1]).toFixed(3)
                  : "1"
              }`,
            }}
          >
            <div
              style={{
                fontFamily: SC_FONTS.sans,
                fontSize: 33,
                fontWeight: 900,
                color: frame >= 1046 ? SC_COLORS.goldBright : SC_COLORS.creamLight,
                lineHeight: 1.45,
              }}
            >
              {frame >= 1046 ? (
                <>
                  <div>「现在放弃 = 亲口承认我亏了！」</div>
                  <div style={{ color: SC_COLORS.white }}>于是硬拉着你继续往里赔</div>
                </>
              ) : (
                "哪怕理智知道该走，天平还是死死倒向过去…"
              )}
            </div>
          </div>
        </div>
      )}

      {/* PART 2: 3 High-Relatability Daily Traps (f=1192..1349) */}
      {frame >= 1192 && (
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
            gap: 26,
            opacity: p2Enter,
          }}
        >
          <div
            style={{
              padding: "12px 34px",
              borderRadius: 999,
              backgroundColor: SC_COLORS.goldSoft,
              border: `1.5px solid ${SC_COLORS.goldBright}`,
              color: SC_COLORS.goldBright,
              fontFamily: SC_FONTS.sans,
              fontSize: 30,
              fontWeight: 900,
              letterSpacing: 3,
            }}
          >
            生活中处处都是「来都来了」
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            {traps.map((item, idx) => (
              <div
                key={`trap-${idx}`}
                style={{
                  width: "100%",
                  opacity: item.anim,
                  translate: `${interpolate(item.anim, [0, 1], [-44, 0]).toFixed(2)}px 0px`,
                  padding: "24px 28px",
                  borderRadius: 26,
                  backgroundColor: SC_COLORS.cardBgStrong,
                  border: `2px solid ${item.color}99`,
                  boxShadow: "0 14px 36px rgba(20, 8, 16, 0.34)",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                }}
              >
                {/* Clean Bespoke Mini Icon */}
                <div
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: 22,
                    backgroundColor: "rgba(255, 255, 255, 0.10)",
                    border: `2px solid ${item.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {item.icon === "cup" && (
                    <svg width={52} height={52} viewBox="0 0 52 52">
                      <line x1={30} y1={6} x2={26} y2={16} stroke={SC_COLORS.goldBright} strokeWidth={4} strokeLinecap="round" />
                      <path d="M 14 16 L 38 16 L 34 44 L 18 44 Z" fill="rgba(255, 159, 90, 0.35)" stroke={SC_COLORS.amberBright} strokeWidth={3} strokeLinejoin="round" />
                      <circle cx={23} cy={36} r={3} fill={SC_COLORS.inkDark} />
                      <circle cx={30} cy={38} r={3} fill={SC_COLORS.inkDark} />
                      <circle cx={27} cy={31} r={3} fill={SC_COLORS.inkDark} />
                    </svg>
                  )}
                  {item.icon === "clock" && (
                    <svg width={52} height={52} viewBox="0 0 52 52">
                      <circle cx={26} cy={26} r={19} fill="rgba(255, 107, 122, 0.25)" stroke={SC_COLORS.coralBright} strokeWidth={3.5} />
                      <line x1={26} y1={26} x2={26} y2={14} stroke={SC_COLORS.white} strokeWidth={3.5} strokeLinecap="round" />
                      <line x1={26} y1={26} x2={36} y2={30} stroke={SC_COLORS.goldBright} strokeWidth={3.5} strokeLinecap="round" />
                    </svg>
                  )}
                  {item.icon === "heart" && (
                    <svg width={52} height={52} viewBox="0 0 52 52">
                      <path
                        d="M 26 42 C 12 32 8 24 8 18 C 8 12 13 8 19 8 C 22 8 25 10 26 13 C 27 10 30 8 33 8 C 39 8 44 12 44 18 C 44 24 40 32 26 42 Z"
                        fill="rgba(255, 209, 102, 0.28)"
                        stroke={SC_COLORS.goldBright}
                        strokeWidth={3}
                      />
                      <path d="M 26 14 L 22 23 L 29 27 L 24 37" fill="none" stroke={SC_COLORS.coral} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>

                {/* Text Block */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div
                    style={{
                      fontFamily: SC_FONTS.sans,
                      fontSize: 32,
                      fontWeight: 900,
                      color: SC_COLORS.white,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontFamily: SC_FONTS.sans,
                      fontSize: 28,
                      fontWeight: 800,
                      color: item.color,
                    }}
                  >
                    → {item.action}
                  </div>
                </div>

                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 14,
                    backgroundColor: "rgba(255, 255, 255, 0.12)",
                    border: `1.5px solid ${item.color}88`,
                    fontFamily: SC_FONTS.sans,
                    fontSize: 24,
                    fontWeight: 900,
                    color: item.color,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.tag}
                </div>
              </div>
            ))}
          </div>

          {/* Golden Climax Bar */}
          <div
            style={{
              width: "100%",
              opacity: finaleBar,
              scale: `${interpolate(finaleBar, [0, 1], [1.2, 1]).toFixed(3)}`,
              padding: "22px 26px",
              borderRadius: 24,
              background: `linear-gradient(90deg, ${SC_COLORS.gold} 0%, ${SC_COLORS.goldBright} 100%)`,
              color: SC_COLORS.inkDark,
              fontFamily: SC_FONTS.sans,
              fontSize: 36,
              fontWeight: 900,
              textAlign: "center",
              boxShadow: "0 14px 42px rgba(255, 209, 102, 0.48)",
              boxSizing: "border-box",
            }}
          >
            过去已经买单，别再用未来继续陪葬
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
