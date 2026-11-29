import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

/**
 * Act 3: Visual Shock Comparison — Perceived 50% vs Actual 23% (f=512..847)
 * Beat-locked to 《若如初见》:
 * - f=512 (17.06s): BIG DROP! Top panel "你的大脑以为" slams in, 5/10 classmates glow coral, counter climbs to 50%
 * - f=663 (22.11s): Second wave! Bottom panel "现实中的真相" illuminates, 8/10 distracted with bubbles, counter stops at 23%
 * - f=791 (26.36s): "2.2× 自我放大滤镜" callout pill pops in between/below the bars
 * - f=814..847:     Riser carries momentum into Act 4 God-View Climax
 */
export const Scene3PerceptionVsReality: React.FC = () => {
  const frame = useCurrentFrame();

  // Top Panel: Perceived 50%
  const topEnter = interpolate(frame, [512, 528], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const topPct = Math.round(
    interpolate(frame, [522, 592], [0, 50], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );

  // Bottom Panel: Reality 23%
  const bottomEnter = interpolate(frame, [662, 680], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const bottomPct = Math.round(
    interpolate(frame, [674, 735], [0, 23], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    })
  );

  // Multiplier Gap Stamp at f=791
  const gapStamp = interpolate(frame, [788, 804], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  const distractions = [
    "",
    "",
    "午饭吃啥",
    "刷手机",
    "好困啊",
    "回微信",
    "作业没写",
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
          gap: 14,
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
                gap: 4,
                opacity: 0.35 + 0.65 * lit,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  backgroundColor: isNoticing
                    ? `${activeColor}33`
                    : "rgba(137, 164, 199, 0.16)",
                  border: `2.5px solid ${
                    isNoticing ? activeColor : "rgba(165, 208, 255, 0.32)"
                  }`,
                  boxShadow: isNoticing ? `0 0 18px ${activeColor}66` : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width={38} height={38} viewBox="0 0 38 38">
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
                  fontSize: 16,
                  fontWeight: 700,
                  color: isNoticing
                    ? activeColor
                    : showDistractions
                      ? SPOTLIGHT_COLORS.iceMuted
                      : SPOTLIGHT_COLORS.slateDim,
                  height: 22,
                  lineHeight: "22px",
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
          top: SAFE_AREA.top + 16,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 220,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
        }}
      >
        {/* TOP PANEL: Perceived 50% (Warm Coral) */}
        <div
          style={{
            opacity: topEnter,
            translate: `0px ${interpolate(topEnter, [0, 1], [-24, 0])}px`,
            width: "100%",
            padding: "24px 28px 22px 28px",
            borderRadius: 28,
            background:
              "linear-gradient(180deg, rgba(64, 42, 74, 0.88) 0%, rgba(42, 46, 82, 0.90) 100%)",
            border: `2px solid ${SPOTLIGHT_COLORS.coral}88`,
            boxShadow: "0 14px 36px rgba(10, 20, 40, 0.38)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Header + Big Number */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: SPOTLIGHT_COLORS.coralBright,
                  letterSpacing: 2,
                }}
              >
                PERCEIVED · 你的大脑以为
              </div>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: SPOTLIGHT_COLORS.white,
                }}
              >
                “一半人都在盯着我笑！”
              </div>
            </div>

            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 78,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.coralBright,
                lineHeight: 1,
                textShadow: `0 0 28px ${SPOTLIGHT_COLORS.coral}88`,
              }}
            >
              {topPct}%
            </div>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              width: "100%",
              height: 16,
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${topPct}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.coral} 0%, ${SPOTLIGHT_COLORS.coralBright} 100%)`,
                boxShadow: `0 0 16px ${SPOTLIGHT_COLORS.coral}`,
              }}
            />
          </div>

          {renderPersonRow(5, SPOTLIGHT_COLORS.coralBright, 524, false)}
        </div>

        {/* VS / Gap Multiplier Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 54,
          }}
        >
          {frame < 786 ? (
            <div
              style={{
                padding: "8px 26px",
                borderRadius: 999,
                backgroundColor: SPOTLIGHT_COLORS.cardBgStrong,
                border: `1.5px solid ${SPOTLIGHT_COLORS.cardBorder}`,
                color: SPOTLIGHT_COLORS.goldBright,
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              VS · 认知与现实对照
            </div>
          ) : (
            <div
              style={{
                opacity: gapStamp,
                scale: `${interpolate(gapStamp, [0, 1], [1.3, 1])}`,
                padding: "10px 34px",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.gold} 0%, ${SPOTLIGHT_COLORS.goldBright} 100%)`,
                color: SPOTLIGHT_COLORS.inkDark,
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 0 32px rgba(255, 209, 102, 0.55)",
              }}
            >
              ⚡ 大脑把关注度放大了 2.2 倍！
            </div>
          )}
        </div>

        {/* BOTTOM PANEL: Reality 23% (Crisp Sky & Mint) */}
        <div
          style={{
            opacity: bottomEnter,
            translate: `0px ${interpolate(bottomEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            padding: "24px 28px 22px 28px",
            borderRadius: 28,
            background:
              "linear-gradient(180deg, rgba(32, 66, 98, 0.90) 0%, rgba(28, 56, 86, 0.92) 100%)",
            border: `2px solid ${SPOTLIGHT_COLORS.mint}88`,
            boxShadow: "0 14px 36px rgba(10, 20, 40, 0.38)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          {/* Header + Big Number */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: SPOTLIGHT_COLORS.mintBright,
                  letterSpacing: 2,
                }}
              >
                ACTUAL REALITY · 现实中的真相
              </div>
              <div
                style={{
                  fontFamily: SPOTLIGHT_FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: SPOTLIGHT_COLORS.white,
                }}
              >
                “其实大多数人都在走神”
              </div>
            </div>

            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 78,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.mintBright,
                lineHeight: 1,
                textShadow: `0 0 28px ${SPOTLIGHT_COLORS.mint}77`,
              }}
            >
              {bottomPct}%
            </div>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              width: "100%",
              height: 16,
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${bottomPct}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.sky} 0%, ${SPOTLIGHT_COLORS.mintBright} 100%)`,
                boxShadow: `0 0 16px ${SPOTLIGHT_COLORS.mint}`,
              }}
            />
          </div>

          {renderPersonRow(2, SPOTLIGHT_COLORS.skyBright, 678, true)}
        </div>
      </div>
    </AbsoluteFill>
  );
};
