import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DW_COLORS, DW_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 3: Visual Shock Comparison — Same Room vs Crossed a Doorway (f=512..847)
 * Compact 0.8s staggered reveal + 100% continuous floating-point bar widths!
 */
export const Scene3ForgetComparison: React.FC = () => {
  const frame = useCurrentFrame();

  // Top Panel: Same Room (low forget rate)
  const topEnter = interpolate(frame, [512, 526], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const topBarFloat = interpolate(frame, [520, 566], [0, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Bottom Panel: Crossed Doorway enters right on beat f=592 (only ~0.85s breath!)
  const bottomEnter = interpolate(frame, [592, 608], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const bottomBarFloat = interpolate(frame, [602, 650], [0, 88], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const forgetMult = interpolate(frame, [602, 650], [1.0, 2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Center Golden Punchline on beat f=719
  const punchStamp = interpolate(frame, [717, 733], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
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
          justifyContent: "center",
          gap: 32,
        }}
      >
        {/* TOP PANEL: Same Room (Mint-Teal) */}
        <div
          style={{
            opacity: topEnter,
            translate: `0px ${interpolate(topEnter, [0, 1], [-22, 0])}px`,
            width: "100%",
            padding: "30px 32px 28px 32px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(34, 88, 108, 0.92) 0%, rgba(28, 74, 94, 0.94) 100%)",
            border: `2px solid ${DW_COLORS.mintBright}88`,
            boxShadow: "0 14px 36px rgba(12, 34, 46, 0.34)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 22,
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
                  fontFamily: DW_FONTS.sans,
                  fontSize: 25,
                  fontWeight: 800,
                  color: DW_COLORS.mintBright,
                  letterSpacing: 1.5,
                }}
              >
                没穿门 · 同一个房间
              </div>
              <div
                style={{
                  fontFamily: DW_FONTS.sans,
                  fontSize: 38,
                  fontWeight: 900,
                  color: DW_COLORS.white,
                }}
              >
                画面没切换，记忆稳稳在线
              </div>
            </div>

            <div
              style={{
                padding: "10px 22px",
                borderRadius: 16,
                backgroundColor: DW_COLORS.mintSoft,
                border: `1.5px solid ${DW_COLORS.mintBright}`,
                fontFamily: DW_FONTS.sans,
                fontSize: 28,
                fontWeight: 900,
                color: DW_COLORS.mintBright,
                whiteSpace: "nowrap",
              }}
            >
              遗忘率低
            </div>
          </div>

          <div
            style={{
              width: "100%",
              height: 22,
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${topBarFloat.toFixed(3)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${DW_COLORS.mint} 0%, ${DW_COLORS.mintBright} 100%)`,
                boxShadow: `0 0 16px ${DW_COLORS.mint}`,
              }}
            />
          </div>

          {/* Intact Memory Chips */}
          <div style={{ display: "flex", gap: 18 }}>
            {["红方块 ✓", "拿剪刀 ✓", "喝口水 ✓"].map((tag, idx) => (
              <div
                key={`mem-ok-${idx}`}
                style={{
                  flex: 1,
                  padding: "14px 12px",
                  borderRadius: 16,
                  backgroundColor: "rgba(45, 212, 191, 0.18)",
                  border: `1.5px solid ${DW_COLORS.mintBright}88`,
                  fontFamily: DW_FONTS.sans,
                  fontSize: 26,
                  fontWeight: 800,
                  color: DW_COLORS.white,
                  textAlign: "center",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Center Contrast Divider -> Golden Punchline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 68,
            opacity: bottomEnter,
          }}
        >
          {frame < 715 ? (
            <div
              style={{
                padding: "10px 34px",
                borderRadius: 999,
                backgroundColor: DW_COLORS.cardBgStrong,
                border: `1.5px solid ${DW_COLORS.cardBorder}`,
                color: DW_COLORS.goldBright,
                fontFamily: DW_FONTS.sans,
                fontSize: 26,
                fontWeight: 900,
                letterSpacing: 3,
              }}
            >
              真实实验结果
            </div>
          ) : (
            <div
              style={{
                opacity: punchStamp,
                scale: `${interpolate(punchStamp, [0, 1], [1.28, 1])}`,
                padding: "16px 40px",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${DW_COLORS.gold} 0%, ${DW_COLORS.goldBright} 100%)`,
                color: DW_COLORS.inkDark,
                fontFamily: DW_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: 1.2,
                boxShadow: "0 0 36px rgba(255, 209, 102, 0.55)",
              }}
            >
              走一样远，多穿一扇门就容易断片！
            </div>
          )}
        </div>

        {/* BOTTOM PANEL: Crossed a Doorway (Warm Amber-Coral Alert) */}
        <div
          style={{
            opacity: bottomEnter,
            translate: `0px ${interpolate(bottomEnter, [0, 1], [28, 0])}px`,
            width: "100%",
            padding: "30px 32px 28px 32px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(94, 56, 72, 0.92) 0%, rgba(62, 56, 80, 0.94) 100%)",
            border: `2px solid ${DW_COLORS.amberBright}99`,
            boxShadow: "0 14px 40px rgba(255, 159, 67, 0.24)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 22,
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
                  fontFamily: DW_FONTS.sans,
                  fontSize: 25,
                  fontWeight: 800,
                  color: DW_COLORS.amberBright,
                  letterSpacing: 1.5,
                }}
              >
                穿过一扇门 · 换了房间
              </div>
              <div
                style={{
                  fontFamily: DW_FONTS.sans,
                  fontSize: 38,
                  fontWeight: 900,
                  color: DW_COLORS.white,
                }}
              >
                一跨过门框，遗忘率飙升
              </div>
            </div>

            <div
              style={{
                fontFamily: DW_FONTS.mono,
                fontSize: 66,
                fontWeight: 900,
                color: DW_COLORS.coralBright,
                lineHeight: 1,
                textShadow: "0 0 28px rgba(255, 107, 139, 0.72)",
                whiteSpace: "nowrap",
              }}
            >
              {forgetMult.toFixed(1)}×
            </div>
          </div>

          <div
            style={{
              width: "100%",
              height: 22,
              borderRadius: 99,
              backgroundColor: "rgba(255, 255, 255, 0.14)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${bottomBarFloat.toFixed(3)}%`,
                height: "100%",
                borderRadius: 99,
                background: `linear-gradient(90deg, ${DW_COLORS.amber} 0%, ${DW_COLORS.coralBright} 100%)`,
                boxShadow: `0 0 18px ${DW_COLORS.coral}`,
              }}
            />
          </div>

          {/* Wiped Memory Chips */}
          <div style={{ display: "flex", gap: 18 }}>
            {["红…啥？", "拿啥来着？", "？？？"].map((tag, idx) => (
              <div
                key={`mem-wiped-${idx}`}
                style={{
                  flex: 1,
                  padding: "14px 12px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 107, 139, 0.22)",
                  border: `1.5px dashed ${DW_COLORS.coralBright}`,
                  fontFamily: DW_FONTS.sans,
                  fontSize: 26,
                  fontWeight: 800,
                  color: DW_COLORS.coralBright,
                  textAlign: "center",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
