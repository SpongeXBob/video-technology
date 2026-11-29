import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS, SAFE_AREA } from "../theme";

/**
 * BGM Edition — Act 1 Hook (frames 0..300, 0.00s..10.00s)
 * Beat-locked to 《若如初见（开智小曲）》 opening melody:
 * - f=2   (0.05s): Giant centered hero line 1 "明明很困，" punches in
 * - f=26  (0.85s): Giant centered hero line 2 "手指为什么停不下来？" punches in
 * - f=64..82:      Giant hero title smoothly shrinks & glides upward into top neon-green pill!
 * - f=81  (2.71s): "根本不是 意志力差" slams into the newly cleared center stage
 * - f=129 (4.31s): Coral blade slashes across "意志力差"
 * - f=177 (5.90s): 3-reel Brain Slot Machine rises in
 * - f=201 (6.70s): Reel 1 locks ⚡
 * - f=225 (7.49s): Reel 2 locks ★
 * - f=257 (8.56s): Reel 3 locks ⚡ -> full golden JACKPOT glow!
 */
export const BgmScene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1: Giant Hero Title entrance on the two opening BGM hits (f=2 & f=26)
  const heroLine1Enter = interpolate(frame, [1, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const heroLine2Enter = interpolate(frame, [24, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });

  // Phase 2: Smooth shrink + upward glide morph (f=64..82) from center hero -> top pill
  const morphProgress = interpolate(frame, [64, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const heroOpacity = interpolate(frame, [69, 75], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroScale = interpolate(morphProgress, [0, 1], [1, 0.48]);
  const heroGlideY = interpolate(morphProgress, [0, 1], [0, -340]);

  const pillOpacity = interpolate(frame, [74, 81], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillScale = interpolate(morphProgress, [0, 1], [1.32, 1]);
  const pillGlideY = interpolate(morphProgress, [0, 1], [90, 0]);

  // Phase 3: "根本不是 意志力差" slams in on beat 2.71s (f=81)
  const mythEnter = interpolate(frame, [79, 93], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  const strikeProgress = interpolate(frame, [128, 144], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const mythDim = interpolate(frame, [172, 188], [1, 0.26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slotReveal = interpolate(frame, [175, 194], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const reel1Spin = interpolate(frame, [176, 201], [0, 6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.12, 0.8, 0.2, 1),
  });
  const reel2Spin = interpolate(frame, [176, 225], [0, 8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.12, 0.8, 0.2, 1),
  });
  const reel3Spin = interpolate(frame, [176, 257], [0, 11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.12, 0.8, 0.2, 1),
  });

  const jackpotHit = interpolate(frame, [255, 272], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const reelSymbols = ["▶", "灰", "广告", "无聊", "划走", "★", "灰", "⚡", "无聊", "★"];

  const renderReel = (spinVal: number, lockedSymbol: string, locked: boolean) => {
    const idx = Math.floor(spinVal) % reelSymbols.length;
    const sym = locked ? lockedSymbol : reelSymbols[idx];
    return (
      <div
        style={{
          width: 158,
          height: 196,
          borderRadius: 22,
          backgroundColor: locked ? "rgba(255, 184, 0, 0.16)" : "#0A1220",
          border: `3px solid ${locked ? COLORS.goldBright : "rgba(148,163,184,0.3)"}`,
          boxShadow: locked
            ? "0 0 36px rgba(255, 184, 0, 0.45), inset 0 0 20px rgba(255, 184, 0, 0.2)"
            : "inset 0 8px 20px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONTS.sans,
          fontSize: locked ? 72 : 48,
          fontWeight: 900,
          color: locked ? COLORS.goldBright : COLORS.slate,
        }}
      >
        <span>{sym}</span>
        {locked && (
          <span
            style={{
              fontSize: 20,
              fontFamily: FONTS.sans,
              fontWeight: 800,
              color: COLORS.gold,
              marginTop: 6,
              letterSpacing: 2,
            }}
          >
            中大奖
          </span>
        )}
      </div>
    );
  };

  return (
    <AbsoluteFill>
      {/* Opening Giant Hero Title (0..2.6s) -> shrinks & glides upward into Top Pill! */}
      {heroOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 160,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 24,
            opacity: heroOpacity,
            scale: `${heroScale}`,
            translate: `0px ${heroGlideY}px`,
            zIndex: 20,
          }}
        >
          {/* Subtle decorative eyebrow above giant hero */}
          <div
            style={{
              opacity: heroLine1Enter * 0.85,
              padding: "8px 24px",
              borderRadius: 999,
              border: "1px solid rgba(0, 245, 160, 0.35)",
              backgroundColor: "rgba(0, 245, 160, 0.08)",
              fontFamily: FONTS.sans,
              fontSize: 24,
              fontWeight: 700,
              color: COLORS.neonGreen,
              letterSpacing: 4,
            }}
          >
            深夜刷屏真相
          </div>

          <div
            style={{
              opacity: heroLine1Enter,
              scale: `${interpolate(heroLine1Enter, [0, 1], [0.86, 1])}`,
              translate: `0px ${interpolate(heroLine1Enter, [0, 1], [28, 0])}px`,
              fontFamily: FONTS.sans,
              fontSize: 82,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: 4,
              lineHeight: 1.2,
              textShadow: "0 8px 32px rgba(0, 0, 0, 0.7)",
            }}
          >
            明明很困
          </div>

          <div
            style={{
              opacity: heroLine2Enter,
              scale: `${interpolate(heroLine2Enter, [0, 1], [0.82, 1])}`,
              translate: `0px ${interpolate(heroLine2Enter, [0, 1], [34, 0])}px`,
              fontFamily: FONTS.sans,
              fontSize: 68,
              fontWeight: 900,
              color: COLORS.neonGreen,
              letterSpacing: 3,
              lineHeight: 1.25,
              textShadow: "0 0 36px rgba(0, 245, 160, 0.52)",
            }}
          >
            手指为什么停不下来？
          </div>
        </div>
      )}

      {/* Main Act 1 Stage (settled top pill + "根本不是意志力差" + Brain Slot Machine) */}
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
          gap: 48,
        }}
      >
        {/* Top Question Pill — morphed in smoothly from the giant opening hero */}
        <div
          style={{
            opacity: pillOpacity,
            scale: `${pillScale}`,
            translate: `0px ${pillGlideY}px`,
            padding: "14px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(0, 245, 160, 0.12)",
            border: `1.5px solid rgba(0, 245, 160, 0.52)`,
            fontFamily: FONTS.sans,
            fontSize: 30,
            fontWeight: 800,
            color: COLORS.neonGreen,
            letterSpacing: 1,
            boxShadow: "0 0 24px rgba(0, 245, 160, 0.18)",
          }}
        >
          明明很困，手指为什么停不下来？
        </div>

        {/* Myth Block: 意志力差 (punches in on beat 2.71s, slashed on 4.31s!) */}
        <div
          style={{
            position: "relative",
            opacity: mythEnter * mythDim,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            scale: `${interpolate(mythEnter, [0, 1], [0.82, 1])}`,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 34,
              color: COLORS.slate,
              fontWeight: 600,
            }}
          >
            根本不是
          </div>
          <div
            style={{
              position: "relative",
              fontFamily: FONTS.sans,
              fontSize: 98,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: 6,
            }}
          >
            意志力差
            {strikeProgress > 0.01 && (
              <svg
                width="440"
                height="120"
                viewBox="0 0 440 120"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  translate: "-50% -50%",
                  overflow: "visible",
                }}
              >
                <line
                  x1="0"
                  y1="78"
                  x2={440 * strikeProgress}
                  y2={78 - 36 * strikeProgress}
                  stroke={COLORS.coral}
                  strokeWidth="12"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 14px rgba(255,77,109,0.95))" }}
                />
              </svg>
            )}
          </div>
        </div>

        {/* Truth Block: 3-Reel Slot Machine locks on exact BGM beats */}
        <div
          style={{
            opacity: slotReveal,
            translate: `0px ${interpolate(slotReveal, [0, 1], [48, 0])}px`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontFamily: FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              color: COLORS.white,
            }}
          >
            <span>你的大脑</span>
            <span style={{ color: COLORS.goldBright }}>→</span>
            <span
              style={{
                color: COLORS.goldBright,
                textShadow: "0 0 26px rgba(255, 184, 0, 0.72)",
              }}
            >
              大脑老虎机
            </span>
          </div>

          <div
            style={{
              position: "relative",
              padding: "28px 30px",
              borderRadius: 34,
              backgroundColor: "#080F1D",
              border: `3px solid ${
                jackpotHit > 0.2 ? COLORS.goldBright : "rgba(0, 245, 160, 0.45)"
              }`,
              boxShadow:
                jackpotHit > 0.2
                  ? "0 0 64px rgba(255, 184, 0, 0.40), inset 0 0 28px rgba(255, 184, 0, 0.16)"
                  : "0 16px 48px rgba(0,0,0,0.65)",
              display: "flex",
              gap: 20,
              scale: `${1 + 0.045 * jackpotHit}`,
            }}
          >
            {renderReel(reel1Spin, "⚡", frame >= 201)}
            {renderReel(reel2Spin, "★", frame >= 225)}
            {renderReel(reel3Spin, "⚡", frame >= 257)}

            <div
              style={{
                position: "absolute",
                top: -22,
                left: "50%",
                translate: "-50% 0px",
                padding: "6px 24px",
                borderRadius: 999,
                backgroundColor: jackpotHit > 0.2 ? COLORS.gold : "#1E293B",
                color: jackpotHit > 0.2 ? "#05080F" : COLORS.slateLight,
                fontFamily: FONTS.sans,
                fontSize: 21,
                fontWeight: 900,
                letterSpacing: 4,
                whiteSpace: "nowrap",
                boxShadow:
                  jackpotHit > 0.2 ? "0 0 24px rgba(255, 184, 0, 0.85)" : "none",
              }}
            >
              多巴胺老虎机
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
