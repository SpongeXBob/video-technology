import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SC_COLORS, SC_FONTS } from "../theme";

/**
 * Act 3: Shock Comparison — Majority Intuition vs Rational Ledger (f=512..847)
 * Compact 0.85s staggered reveal + 100% continuous floating-point bar widths!
 */
export const Scene3LogicComparison: React.FC = () => {
  const frame = useCurrentFrame();

  // Top Panel: Majority chose the worse 1000元 trip (54%)
  const topEnter = interpolate(frame, [512, 526], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const topBarFloat = interpolate(frame, [520, 568], [0, 54], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Bottom Panel: Rational Ledger enters right on beat f=592 (~0.8s breath!)
  const bottomEnter = interpolate(frame, [592, 608], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const bottomBarFloat = interpolate(frame, [602, 654], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const sinkProgress = interpolate(frame, [606, 650], [0, 1], {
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
          top: SAFE_AREA.top + 18,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: SAFE_AREA.height - 36,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 30,
        }}
      >
        {/* TOP PANEL: Majority Real-World Choice (Coral) */}
        <div
          style={{
            opacity: topEnter,
            translate: `0px ${interpolate(topEnter, [0, 1], [-22, 0]).toFixed(2)}px`,
            width: "100%",
            padding: "30px 32px 28px 32px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(116, 44, 68, 0.94) 0%, rgba(88, 32, 52, 0.96) 100%)",
            border: `2px solid ${SC_COLORS.coralBright}99`,
            boxShadow: "0 16px 40px rgba(20, 8, 16, 0.34)",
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
              gap: 12,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  fontFamily: SC_FONTS.sans,
                  fontSize: 25,
                  fontWeight: 800,
                  color: SC_COLORS.coralBright,
                  letterSpacing: 1.5,
                }}
              >
                实验结果 · 绝大多数人
              </div>
              <div
                style={{
                  fontFamily: SC_FONTS.sans,
                  fontSize: 36,
                  fontWeight: 900,
                  color: SC_COLORS.white,
                }}
              >
                咬牙选了不好玩的 1000 元场
              </div>
            </div>

            <div
              style={{
                padding: "10px 22px",
                borderRadius: 16,
                backgroundColor: SC_COLORS.coralSoft,
                border: `1.5px solid ${SC_COLORS.coralBright}`,
                fontFamily: SC_FONTS.sans,
                fontSize: 30,
                fontWeight: 900,
                color: SC_COLORS.coralBright,
                whiteSpace: "nowrap",
              }}
            >
              {Math.round(topBarFloat)}%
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
                background: `linear-gradient(90deg, ${SC_COLORS.coral} 0%, ${SC_COLORS.coralBright} 100%)`,
                boxShadow: `0 0 16px ${SC_COLORS.coral}`,
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 16 }}>
            {["花得更贵", "心里怕亏", "结果玩得更糟"].map((tag, idx) => (
              <div
                key={`maj-${idx}`}
                style={{
                  flex: 1,
                  padding: "13px 10px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 107, 122, 0.18)",
                  border: `1.5px solid ${SC_COLORS.coralBright}66`,
                  fontFamily: SC_FONTS.sans,
                  fontSize: 25,
                  fontWeight: 800,
                  color: SC_COLORS.creamLight,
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
            height: 74,
            opacity: bottomEnter,
          }}
        >
          {frame < 717 ? (
            <div
              style={{
                padding: "10px 30px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.10)",
                border: `1.5px solid ${SC_COLORS.cardBorder}`,
                fontFamily: SC_FONTS.sans,
                fontSize: 26,
                fontWeight: 800,
                color: SC_COLORS.creamLight,
                letterSpacing: 3,
              }}
            >
              真实直觉 · 理性账本
            </div>
          ) : (
            <div
              style={{
                width: "100%",
                opacity: punchStamp,
                scale: `${interpolate(punchStamp, [0, 1], [1.22, 1]).toFixed(3)}`,
                padding: "18px 24px",
                borderRadius: 22,
                background: `linear-gradient(90deg, ${SC_COLORS.gold} 0%, ${SC_COLORS.goldBright} 100%)`,
                color: SC_COLORS.inkDark,
                fontFamily: SC_FONTS.sans,
                fontSize: 34,
                fontWeight: 900,
                textAlign: "center",
                boxShadow: "0 12px 36px rgba(255, 209, 102, 0.45)",
                boxSizing: "border-box",
              }}
            >
              为了证明以前没亏，亲手毁掉了现在的快乐！
            </div>
          )}
        </div>

        {/* BOTTOM PANEL: Rational Ledger (Mint) */}
        <div
          style={{
            opacity: bottomEnter,
            translate: `0px ${interpolate(bottomEnter, [0, 1], [24, 0]).toFixed(2)}px`,
            width: "100%",
            padding: "30px 32px 28px 32px",
            borderRadius: 30,
            background:
              "linear-gradient(180deg, rgba(36, 94, 86, 0.92) 0%, rgba(26, 74, 70, 0.96) 100%)",
            border: `2px solid ${SC_COLORS.mintBright}99`,
            boxShadow: "0 16px 40px rgba(20, 8, 16, 0.34)",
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
              gap: 12,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div
                style={{
                  fontFamily: SC_FONTS.sans,
                  fontSize: 25,
                  fontWeight: 800,
                  color: SC_COLORS.mintBright,
                  letterSpacing: 1.5,
                }}
              >
                冷静重算 · 理性账本
              </div>
              <div
                style={{
                  fontFamily: SC_FONTS.sans,
                  fontSize: 36,
                  fontWeight: 900,
                  color: SC_COLORS.white,
                }}
              >
                1500 元早已沉底，拿不回来了
              </div>
            </div>

            <div
              style={{
                padding: "10px 20px",
                borderRadius: 16,
                backgroundColor: SC_COLORS.mintSoft,
                border: `1.5px solid ${SC_COLORS.mintBright}`,
                fontFamily: SC_FONTS.sans,
                fontSize: 27,
                fontWeight: 900,
                color: SC_COLORS.mintBright,
                whiteSpace: "nowrap",
              }}
            >
              冲好玩那家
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
                background: `linear-gradient(90deg, ${SC_COLORS.mint} 0%, ${SC_COLORS.mintBright} 100%)`,
                boxShadow: `0 0 16px ${SC_COLORS.mint}`,
              }}
            />
          </div>

          {/* Sunk Cost Waterline Mini Visual */}
          <div
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
            }}
          >
            <div
              style={{
                flex: 1,
                padding: "13px 10px",
                borderRadius: 16,
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1.5px dashed rgba(255, 255, 255, 0.28)",
                fontFamily: SC_FONTS.sans,
                fontSize: 24,
                fontWeight: 800,
                color: "rgba(255, 255, 255, 0.56)",
                textAlign: "center",
                textDecoration: "line-through",
                translate: `0px ${(sinkProgress * 4).toFixed(2)}px`,
              }}
            >
              1000元 已沉底
            </div>
            <div
              style={{
                flex: 1,
                padding: "13px 10px",
                borderRadius: 16,
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1.5px dashed rgba(255, 255, 255, 0.28)",
                fontFamily: SC_FONTS.sans,
                fontSize: 24,
                fontWeight: 800,
                color: "rgba(255, 255, 255, 0.56)",
                textAlign: "center",
                textDecoration: "line-through",
                translate: `0px ${(sinkProgress * 4).toFixed(2)}px`,
              }}
            >
              500元 已沉底
            </div>
            <div
              style={{
                flex: 1.25,
                padding: "13px 10px",
                borderRadius: 16,
                backgroundColor: "rgba(52, 211, 153, 0.24)",
                border: `1.5px solid ${SC_COLORS.mintBright}`,
                fontFamily: SC_FONTS.sans,
                fontSize: 25,
                fontWeight: 900,
                color: SC_COLORS.white,
                textAlign: "center",
                translate: `0px ${(-sinkProgress * 3).toFixed(2)}px`,
              }}
            >
              只看今天谁更爽 ✓
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
