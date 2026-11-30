import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { PinkElephantIcon, PolarBearIcon } from "../components/CuteVectors";
import { SAFE_AREA, WB_COLORS, WB_FONTS } from "../theme";

/**
 * Act 1: Interactive Trap — Don't Think of a Pink Elephant! (f=0..300, 0.00s..10.00s)
 * Beat-locked to 《若如初见》:
 * - f=2..72:   Centered interactive challenge: "接下来 3 秒，/ 千万别想「粉红大象」"
 * - f=74..176: Live 3-2-1 circular countdown -> at f=142 BOING! Adorable Pink Elephant pops out ("完了，你已经想到了")
 * - f=177..300: Snow-White Polar Bear rises center stage + "越逼自己别想，脑子越疯狂回放" + badge "白 熊 效 应" (f=257)
 */
export const Scene1PinkElephantTrap: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1: Opening Interactive Challenge (f=0..76)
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
  const morphProgress = interpolate(frame, [62, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const heroOpacity = interpolate(frame, [66, 74], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillOpacity = interpolate(frame, [72, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2: 3-2-1 Countdown Ring -> Pink Elephant Pop! (f=76..180)
  const trapEnter = interpolate(frame, [76, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const trapFadeOut = interpolate(frame, [172, 184], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Continuous float countdown progress from f=80 to f=140 (2.0s crisp 3-2-1)
  const ringProgress = interpolate(frame, [80, 140], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const countdownNum = frame < 100 ? "3" : frame < 120 ? "2" : "1";
  const elephantPop = interpolate(frame, [138, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.8)),
  });

  // Phase 3: Polar Bear Reveal + "白 熊 效 应" Stamp (f=177..300)
  const bearEnter = interpolate(frame, [177, 198], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });
  const ringExpand1 = interpolate(frame, [201, 224], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const ringExpand2 = interpolate(frame, [225, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const badgeStamp = interpolate(frame, [255, 272], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.6)),
  });

  const radius = 148;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ringProgress);
  const floatY = Math.sin(frame * 0.1) * 7;

  return (
    <AbsoluteFill>
      {/* Top Pinned Reminder Pill after Opening Morph */}
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 22,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          display: "flex",
          justifyContent: "center",
          opacity: pillOpacity,
          scale: `${interpolate(morphProgress, [0, 1], [1.22, 1])}`,
          translate: `0px ${interpolate(morphProgress, [0, 1], [60, 0])}px`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: "12px 30px",
            borderRadius: 999,
            backgroundColor: WB_COLORS.pinkSoft,
            border: `1.5px solid ${WB_COLORS.pinkBright}`,
            color: WB_COLORS.pinkBright,
            fontFamily: WB_FONTS.sans,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 1.5,
            boxShadow: "0 6px 24px rgba(255, 107, 147, 0.22)",
          }}
        >
          越不让想 · 反而越清晰
        </div>
      </div>

      {/* Phase 1: Giant Centered Interactive Hook (f=0..76) */}
      {frame < 76 && (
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
              backgroundColor: WB_COLORS.iceSoft,
              border: `1.5px solid ${WB_COLORS.iceBright}`,
              color: WB_COLORS.iceBright,
              fontFamily: WB_FONTS.sans,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            现场小测试
          </div>

          <div
            style={{
              opacity: line1Enter,
              translate: `0px ${interpolate(line1Enter, [0, 1], [30, 0])}px`,
              fontFamily: WB_FONTS.sans,
              fontSize: 66,
              fontWeight: 900,
              color: WB_COLORS.white,
              letterSpacing: 2,
            }}
          >
            接下来 3 秒，
          </div>

          <div
            style={{
              opacity: line2Enter,
              scale: `${interpolate(line2Enter, [0, 1], [0.85, 1])}`,
              fontFamily: WB_FONTS.sans,
              fontSize: 68,
              fontWeight: 900,
              color: WB_COLORS.pinkBright,
              letterSpacing: 2,
              lineHeight: 1.25,
              textShadow: "0 0 36px rgba(255, 107, 147, 0.55)",
            }}
          >
            千万别想「粉红大象」
          </div>
        </div>
      )}

      {/* Phase 2: Live 3-2-1 Countdown -> Pink Elephant Springs Out! (f=76..184) */}
      {frame >= 76 && frame < 185 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 80,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 44,
            opacity: trapEnter * trapFadeOut,
          }}
        >
          <div
            style={{
              position: "relative",
              width: 340,
              height: 340,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Smooth Continuous Countdown Ring */}
            <svg
              width={340}
              height={340}
              viewBox="0 0 340 340"
              style={{ position: "absolute", inset: 0, rotate: "-90deg" }}
            >
              <circle
                cx={170}
                cy={170}
                r={radius}
                fill="rgba(44, 78, 120, 0.62)"
                stroke="rgba(214, 236, 255, 0.22)"
                strokeWidth={14}
              />
              <circle
                cx={170}
                cy={170}
                r={radius}
                fill="none"
                stroke={frame >= 138 ? WB_COLORS.pinkBright : WB_COLORS.iceBright}
                strokeWidth={14}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
              />
            </svg>

            {frame < 138 ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: WB_FONTS.mono,
                    fontSize: 136,
                    fontWeight: 900,
                    color: WB_COLORS.white,
                    lineHeight: 1,
                    textShadow: "0 0 32px rgba(125, 211, 252, 0.65)",
                  }}
                >
                  {countdownNum}
                </div>
                <div
                  style={{
                    fontFamily: WB_FONTS.sans,
                    fontSize: 28,
                    fontWeight: 800,
                    color: WB_COLORS.iceBright,
                    letterSpacing: 2,
                  }}
                >
                  忍住别想！
                </div>
              </div>
            ) : (
              <div
                style={{
                  opacity: elephantPop,
                  scale: `${interpolate(elephantPop, [0, 1], [0.4, 1.06])}`,
                  translate: `0px ${floatY}px`,
                }}
              >
                <PinkElephantIcon size={250} />
              </div>
            )}
          </div>

          <div
            style={{
              padding: "20px 44px",
              borderRadius: 24,
              backgroundColor:
                frame >= 138 ? WB_COLORS.pinkSoft : WB_COLORS.cardBg,
              border: `2px solid ${
                frame >= 138 ? WB_COLORS.pinkBright : WB_COLORS.cardBorder
              }`,
              fontFamily: WB_FONTS.sans,
              fontSize: 46,
              fontWeight: 900,
              color: frame >= 138 ? WB_COLORS.white : WB_COLORS.snowLight,
              letterSpacing: 2,
              textAlign: "center",
              boxShadow:
                frame >= 138
                  ? "0 0 36px rgba(255, 107, 147, 0.35)"
                  : "0 12px 32px rgba(16, 32, 56, 0.32)",
            }}
          >
            {frame < 138 ? (
              <>
                清空大脑，不准出现<span style={{ color: WB_COLORS.pinkBright }}>大象</span>
              </>
            ) : (
              <>
                完了，<span style={{ color: WB_COLORS.pinkBright }}>你已经想到了！</span>
              </>
            )}
          </div>
        </div>
      )}

      {/* Phase 3: Polar White Bear Reveal + "白 熊 效 应" Badge (f=177..300) */}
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
            opacity: bearEnter,
          }}
        >
          <div
            style={{
              fontFamily: WB_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              color: WB_COLORS.white,
              letterSpacing: 1.5,
              textAlign: "center",
              lineHeight: 1.32,
            }}
          >
            越逼自己别想，
            <span style={{ color: WB_COLORS.goldBright }}>脑子越疯狂回放</span>
          </div>

          {/* Center Hero Polar Bear with Concentric Mind-Echo Ripples */}
          <div
            style={{
              position: "relative",
              width: 440,
              height: 440,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width={440}
              height={440}
              viewBox="0 0 440 440"
              style={{ position: "absolute", inset: 0, overflow: "visible" }}
            >
              <circle
                cx={220}
                cy={220}
                r={132 + 76 * ringExpand1}
                fill="none"
                stroke={WB_COLORS.iceBright}
                strokeWidth={3.5}
                opacity={0.62 * (1 - ringExpand1 * 0.45)}
                strokeDasharray="12 10"
              />
              <circle
                cx={220}
                cy={220}
                r={132 + 128 * ringExpand2}
                fill="none"
                stroke={WB_COLORS.pinkBright}
                strokeWidth={3}
                opacity={0.55 * (1 - ringExpand2 * 0.4)}
              />
              <circle
                cx={220}
                cy={220}
                r={154}
                fill="rgba(125, 211, 252, 0.16)"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth={2.5}
              />
            </svg>

            <div
              style={{
                scale: `${interpolate(bearEnter, [0, 1], [0.76, 1])}`,
                translate: `0px ${floatY}px`,
                filter: "drop-shadow(0 16px 32px rgba(14, 30, 56, 0.42))",
              }}
            >
              <PolarBearIcon size={265} />
            </div>
          </div>

          {/* Golden Stamp: 白 熊 效 应 */}
          <div
            style={{
              opacity: badgeStamp,
              scale: `${interpolate(badgeStamp, [0, 1], [1.35, 1])}`,
              padding: "20px 56px",
              borderRadius: 24,
              background: `linear-gradient(90deg, ${WB_COLORS.gold} 0%, ${WB_COLORS.goldBright} 100%)`,
              color: WB_COLORS.inkDark,
              fontFamily: WB_FONTS.sans,
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: 10,
              boxShadow: "0 12px 42px rgba(255, 209, 102, 0.52)",
            }}
          >
            白 熊 效 应
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
