import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PolarBearIcon } from "../components/CuteVectors";
import { SAFE_AREA, WB_COLORS, WB_FONTS } from "../theme";

/**
 * Act 2: Harvard Classic Experiment — The White Bear Bell Test (f=300..512)
 * Beat-locked to 《若如初见》:
 * - f=300..356: Top card: Polar Bear + Coral prohibition ring ("未来 5 分钟，绝对不准想白熊")
 * - f=356..512: Lower card: Experiment Desk Bell ("想到就按铃") rings repeatedly on beats f=404, 432, 454, 474!
 */
export const Scene2HarvardExperiment: React.FC = () => {
  const frame = useCurrentFrame();

  const headerEnter = interpolate(frame, [300, 314], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const topCardEnter = interpolate(frame, [310, 328], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });

  // Compact stagger (~0.9s after top card settles, zero dead air!)
  const bellCardEnter = interpolate(frame, [354, 374], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const bellHits = [404, 432, 454, 474];
  const hitCount = bellHits.filter((f) => frame >= f).length;

  // Compute bouncy press & soundwave pulse for the most recent bell ring
  let pressDepth = 0;
  let waveProgress = 0;
  for (const hit of bellHits) {
    if (frame >= hit && frame <= hit + 18) {
      const dt = frame - hit;
      pressDepth = interpolate(dt, [0, 3, 10], [0, 12, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      waveProgress = interpolate(dt, [0, 18], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
    }
  }

  const resultReveal = interpolate(frame, [452, 468], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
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
        {/* Pure-Chinese Header Pill */}
        <div
          style={{
            opacity: headerEnter,
            translate: `0px ${interpolate(headerEnter, [0, 1], [-16, 0])}px`,
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor: WB_COLORS.iceSoft,
            border: `1.5px solid ${WB_COLORS.iceBright}`,
            color: WB_COLORS.iceBright,
            fontFamily: WB_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          哈佛大学经典实验
        </div>

        {/* Top Card: The Forbidden White Bear Rule */}
        <div
          style={{
            opacity: topCardEnter,
            scale: `${interpolate(topCardEnter, [0, 1], [0.9, 1])}`,
            width: "100%",
            padding: "28px 34px",
            borderRadius: 30,
            backgroundColor: WB_COLORS.cardBg,
            border: `2px solid ${WB_COLORS.cardBorder}`,
            boxShadow: "0 16px 40px rgba(16, 32, 56, 0.34)",
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 28,
          }}
        >
          {/* Polar Bear with Bold Prohibition Sign */}
          <div
            style={{
              position: "relative",
              width: 204,
              height: 204,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <PolarBearIcon size={172} />
            <svg
              width={204}
              height={204}
              viewBox="0 0 204 204"
              style={{ position: "absolute", inset: 0 }}
            >
              <circle
                cx={102}
                cy={102}
                r={92}
                fill="none"
                stroke={WB_COLORS.pink}
                strokeWidth={11}
                opacity={0.92}
              />
              <line
                x1={38}
                y1={38}
                x2={166}
                y2={166}
                stroke={WB_COLORS.pink}
                strokeWidth={11}
                strokeLinecap="round"
                opacity={0.92}
              />
            </svg>
          </div>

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
                fontFamily: WB_FONTS.sans,
                fontSize: 42,
                fontWeight: 900,
                color: WB_COLORS.white,
                lineHeight: 1.32,
              }}
            >
              未来 5 分钟，
              <br />
              <span style={{ color: WB_COLORS.pinkBright }}>
                绝对不准想白熊！
              </span>
            </div>
            <div
              style={{
                fontFamily: WB_FONTS.sans,
                fontSize: 25,
                color: WB_COLORS.snowMuted,
                fontWeight: 600,
              }}
            >
              只要脑中一闪过，就按下桌铃
            </div>
          </div>
        </div>

        {/* Lower Card: Bouncing Experiment Desk Bell + Ring Counter */}
        <div
          style={{
            opacity: bellCardEnter,
            translate: `0px ${interpolate(bellCardEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            padding: "32px 30px 30px 30px",
            borderRadius: 30,
            backgroundColor: WB_COLORS.cardBgStrong,
            border: `2px solid ${
              hitCount > 0 ? WB_COLORS.goldBright : WB_COLORS.cardBorder
            }`,
            boxShadow:
              hitCount > 0
                ? "0 16px 44px rgba(255, 209, 102, 0.22)"
                : "0 16px 40px rgba(16, 32, 56, 0.34)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          {/* Animated Brass Desk Bell & Floating Popped White Bears */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 330,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Floating Mini White Bears popping out on every ring */}
            {bellHits.map((hitFrame, idx) => {
              if (frame < hitFrame) return null;
              const pop = interpolate(frame, [hitFrame, hitFrame + 16], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.back(1.6)),
              });
              const positions = [
                { x: -230, y: -88 },
                { x: 230, y: -96 },
                { x: -195, y: 52 },
                { x: 205, y: 46 },
              ];
              const p = positions[idx];
              return (
                <div
                  key={`pop-bear-${idx}`}
                  style={{
                    position: "absolute",
                    opacity: pop,
                    translate: `${p.x}px ${p.y + interpolate(pop, [0, 1], [28, 0])}px`,
                    scale: `${interpolate(pop, [0, 1], [0.4, 1])}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <PolarBearIcon size={96} />
                  <span
                    style={{
                      padding: "4px 14px",
                      borderRadius: 999,
                      backgroundColor: WB_COLORS.pinkSoft,
                      border: `1.5px solid ${WB_COLORS.pinkBright}`,
                      color: WB_COLORS.white,
                      fontFamily: WB_FONTS.sans,
                      fontSize: 20,
                      fontWeight: 800,
                    }}
                  >
                    叮！又想到了
                  </span>
                </div>
              );
            })}

            {/* Center Desk Bell Vector */}
            <svg width={320} height={270} viewBox="0 0 320 270">
              {/* Expanding Golden Soundwaves on Ring */}
              {waveProgress > 0.01 && (
                <g opacity={1 - waveProgress}>
                  <circle
                    cx={160}
                    cy={138}
                    r={76 + waveProgress * 78}
                    fill="none"
                    stroke={WB_COLORS.goldBright}
                    strokeWidth={4.5}
                  />
                  <circle
                    cx={160}
                    cy={138}
                    r={52 + waveProgress * 56}
                    fill="none"
                    stroke={WB_COLORS.pinkBright}
                    strokeWidth={3}
                  />
                </g>
              )}

              {/* Top Plunger Button (presses down smoothly!) */}
              <g transform={`translate(0, ${pressDepth})`}>
                <rect x={148} y={64} width={24} height={24} rx={6} fill="#E6F3FF" />
                <rect
                  x={124}
                  y={50}
                  width={72}
                  height={20}
                  rx={10}
                  fill={WB_COLORS.goldBright}
                  stroke="#FFFFFF"
                  strokeWidth={3}
                />
              </g>

              {/* Bell Dome */}
              <path
                d="M72 192 C72 118 108 88 160 88 C212 88 248 118 248 192 Z"
                fill="url(#bellGoldGrad)"
                stroke="#FFF7D6"
                strokeWidth={4}
              />
              {/* Glossy Highlight Arc */}
              <path
                d="M104 166 C108 130 124 112 146 106"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth={7}
                strokeLinecap="round"
                opacity={0.55}
              />

              {/* Bell Base */}
              <rect
                x={56}
                y={192}
                width={208}
                height={26}
                rx={12}
                fill="#1D3659"
                stroke="#9BC7F5"
                strokeWidth={3}
              />
              <defs>
                <linearGradient id="bellGoldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF1A8" />
                  <stop offset="50%" stopColor="#FFD166" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Live Ring Count / Conclusion Pill */}
          <div
            style={{
              padding: "16px 40px",
              borderRadius: 22,
              background:
                resultReveal > 0.2
                  ? `linear-gradient(90deg, ${WB_COLORS.gold} 0%, ${WB_COLORS.goldBright} 100%)`
                  : "rgba(26, 50, 82, 0.72)",
              border: `2px solid ${
                resultReveal > 0.2 ? WB_COLORS.goldBright : WB_COLORS.cardBorder
              }`,
              color:
                resultReveal > 0.2 ? WB_COLORS.inkDark : WB_COLORS.white,
              fontFamily: WB_FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: 1.5,
              textAlign: "center",
              boxShadow:
                resultReveal > 0.2
                  ? "0 8px 30px rgba(255, 209, 102, 0.45)"
                  : "none",
            }}
          >
            {resultReveal > 0.2
              ? "结果：不到一分钟就狂响好几次！"
              : `按铃次数：${hitCount} 次`}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
