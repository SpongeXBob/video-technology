import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

/**
 * Act 3: Visual Shock Comparison — Perceived 50% vs Actual 23% (f=512..847, 11.2s)
 * Tight, smooth staggered reveal (zero dead empty-screen wait, continuous float bar widths!):
 * - f=512..568: Top Panel ("你的大脑以为 50%") enters & fills smoothly
 * - f=592 (19.72s beat): Only ~0.8s breath later, Bottom Panel ("现实中的真相 23%") glides in smoothly!
 * - f=719 (23.97s beat): Golden callout "大脑把关注度凭空放大了 2 倍！" punches in
 */
export const Scene3PerceptionVsReality: React.FC = () => {
  const frame = useCurrentFrame();

  const topEnter = interpolate(frame, [512, 526], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  // Continuous floating-point bar width (zero integer-rounding micro-stutter!)
  const topBarPct = interpolate(frame, [520, 568], [0, 50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const topPctDisplay = Math.round(topBarPct);

  // Enters right on musical beat f=592 (just 0.8s after top panel finishes — no empty wait!)
  const bottomEnter = interpolate(frame, [592, 608], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const bottomBarPct = interpolate(frame, [602, 646], [0, 23], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const bottomPctDisplay = Math.round(bottomBarPct);

  const gapStamp = interpolate(frame, [717, 733], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const distractions = [
    "",
    "",
    "午饭吃啥",
    "刷手机",
    "好困啊",
    "回微信",
    "赶作业",
    "发呆中",
    "看窗外",
    "想下课",
  ];

  const renderPersonRow = (
    activeCount: number,
    activeColor: string,
    revealStart: number,
    showDistractions: boolean
  ) => {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 16,
          width: "100%",
        }}
      >
        {Array.from({ length: 10 }).map((_, idx) => {
          const isNoticing = idx < activeCount;
          const lit = interpolate(
            frame,
            [revealStart + idx * 4, revealStart + idx * 4 + 8],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const bubbleText = distractions[idx];
          return (
            <div
              key={`p-${idx}`}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                opacity: 0.35 + 0.65 * lit,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  backgroundColor: isNoticing
                    ? `${activeColor}33`
                    : "rgba(137, 164, 199, 0.16)",
                  border: `2.5px solid ${
                    isNoticing ? activeColor : "rgba(165, 208, 255, 0.32)"
                  }`,
                  boxShadow: isNoticing ? `0 0 18px ${activeColor}66` : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width={40} height={40} viewBox="0 0 38 38">
                  <circle
                    cx={19}
                    cy={13}
                    r={7}
                    fill={isNoticing ? "#FFFFFF" : "#9BB8DE"}
                  />
                  <path
                    d="M7 33 C7 23 31 23 31 33"
                    fill={isNoticing ? activeColor : "#708EB8"}
                  />
                </svg>
              </div>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.sans,
                  fontSize: 18,
                  fontWeight: 700,
                  color: isNoticing
                    ? activeColor
                    : showDistractions
                      ? SPOTLIGHT_COLORS.iceLight
                      : SPOTLIGHT_COLORS.slateDim,
                  height: 24,
                  lineHeight: "24px",
                  whiteSpace: "nowrap",
                }}
              >
                {isNoticing
                  ? "👀 看到了"
                  : showDistractions
                    ? bubbleText
                    : "没注意"}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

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
          justifyContent: "center",
          gap: 30,
        }}
      >
        {/* TOP PANEL: Perceived 50% */}
        <div
          style={{
            opacity: topEnter,
            translate: `0px ${interpolate(topEnter, [0, 1], [-24, 0])}px`,
            width: "100%",
            padding: "28px 30px 26px 30px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(64, 42, 74, 0.88) 0%, rgba(42, 46, 82, 0.90) 100%)",
            border: `2px solid ${SPOTLIGHT_COLORS.coral}88`,
            boxShadow: "0 14px 36px rgba(10, 20, 40, 0.38)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.sans,
                  fontSize: 24,
                  fontWeight: 800,
                  color: SPOTLIGHT_COLORS.coralBright,
                  letterSpacing: 1.5,
                }}
              >
                你的大脑以为
              </div>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.sans,
                  fontSize: 36,
                  fontWeight: 900,
                  color: SPOTLIGHT_COLORS.white,
                }}
              >
                “一半人都在盯着我笑”
              </div>
            </div>

            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 84,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.coralBright,
                lineHeight: 1,
                textShadow: `0 0 28px ${SPOTLIGHT_COLORS.coral}88`,
              }}
            >
              {topPctDisplay}%
            </div>
          </div>

          <div
            style={{
              width: "100%",
              height: 18,
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${topBarPct.toFixed(3)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.coral} 0%, ${SPOTLIGHT_COLORS.coralBright} 100%)`,
                boxShadow: `0 0 16px ${SPOTLIGHT_COLORS.coral}`,
              }}
            />
          </div>

          {renderPersonRow(5, SPOTLIGHT_COLORS.coralBright, 522, false)}
        </div>

        {/* Center Contrast Divider -> Golden Takeaway Stamp */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 64,
            opacity: bottomEnter,
          }}
        >
          {frame < 715 ? (
            <div
              style={{
                padding: "10px 32px",
                borderRadius: 999,
                backgroundColor: SPOTLIGHT_COLORS.cardBgStrong,
                border: `1.5px solid ${SPOTLIGHT_COLORS.cardBorder}`,
                color: SPOTLIGHT_COLORS.goldBright,
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              真实数据对比
            </div>
          ) : (
            <div
              style={{
                opacity: gapStamp,
                scale: `${interpolate(gapStamp, [0, 1], [1.28, 1])}`,
                padding: "14px 40px",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.gold} 0%, ${SPOTLIGHT_COLORS.goldBright} 100%)`,
                color: SPOTLIGHT_COLORS.inkDark,
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 0 34px rgba(255, 209, 102, 0.55)",
              }}
            >
              大脑把关注度凭空放大了 2 倍！
            </div>
          )}
        </div>

        {/* BOTTOM PANEL: Actual Reality 23% */}
        <div
          style={{
            opacity: bottomEnter,
            translate: `0px ${interpolate(bottomEnter, [0, 1], [30, 0])}px`,
            width: "100%",
            padding: "28px 30px 26px 30px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(32, 66, 98, 0.90) 0%, rgba(28, 56, 86, 0.92) 100%)",
            border: `2px solid ${SPOTLIGHT_COLORS.mint}88`,
            boxShadow: "0 14px 36px rgba(10, 20, 40, 0.38)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.sans,
                  fontSize: 24,
                  fontWeight: 800,
                  color: SPOTLIGHT_COLORS.mintBright,
                  letterSpacing: 1.5,
                }}
              >
                现实中的真相
              </div>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.sans,
                  fontSize: 36,
                  fontWeight: 900,
                  color: SPOTLIGHT_COLORS.white,
                }}
              >
                “大多数人都在走神”
              </div>
            </div>

            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 84,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.mintBright,
                lineHeight: 1,
                textShadow: `0 0 28px ${SPOTLIGHT_COLORS.mint}77`,
              }}
            >
              {bottomPctDisplay}%
            </div>
          </div>

          <div
            style={{
              width: "100%",
              height: 18,
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${bottomBarPct.toFixed(3)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.sky} 0%, ${SPOTLIGHT_COLORS.mintBright} 100%)`,
                boxShadow: `0 0 16px ${SPOTLIGHT_COLORS.mint}`,
              }}
            />
          </div>

          {renderPersonRow(2, SPOTLIGHT_COLORS.skyBright, 604, true)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
