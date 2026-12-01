import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BN_COLORS, BN_FONTS, SAFE_AREA } from "../theme";

interface StudentPaper {
  name: string;
  startX: number;
  startY: number;
  startRot: number;
  tagColor: string;
}

const PAPERS: StudentPaper[] = [
  { name: "小王的报告", startX: -225, startY: -200, startRot: -6, tagColor: "#38BDF8" },
  { name: "小李的报告", startX: 0, startY: -220, startRot: 2, tagColor: "#C084FC" },
  { name: "小张的报告", startX: 225, startY: -200, startRot: 6, tagColor: "#FF6B93" },
  { name: "小陈的报告", startX: -225, startY: 160, startRot: 5, tagColor: "#34D399" },
  { name: "小刘的报告", startX: 0, startY: 180, startRot: -2, tagColor: "#FFD166" },
  { name: "小周的报告", startX: 225, startY: 160, startRot: -5, tagColor: "#FB923C" },
];

/**
 * Act 3: THE BIG REVEAL — 6 "Personalized" Reports Collapse Into ONE Identical Sheet! (f=512..847)
 * Compact beat-locked pacing:
 * - f=512..588: 6 distinct-looking personalized report cards fan out cleanly in 2x3 grid
 * - f=592..648: Right on beat (just 0.8s breath!), ALL 6 cards glide inward & merge pixel-perfectly into ONE sheet!
 * - f=663:      Giant coral/gold stamp slams across the merged paper: "一 字 不 差 · 全 班 同 款！"
 * - f=719:      Bottom golden conclusion: "所有人拿到的，竟然是同一张纸！"
 */
export const Scene3SamePaperReveal: React.FC = () => {
  const frame = useCurrentFrame();

  const enter = interpolate(frame, [512, 530], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Smooth collapse from 6 scattered cards -> 1 exact center stack (f=592..648)
  const stackProgress = interpolate(frame, [592, 648], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Card scales up cleanly once merged so its text is bold & unmistakably identical
  const mergedScale = interpolate(stackProgress, [0, 1], [1.0, 1.82]);

  // Punchy reveal stamp at f=663
  const stampPop = interpolate(frame, [661, 677], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.7)),
  });

  // Bottom punchline at f=719
  const bottomPunch = interpolate(frame, [717, 734], [0, 1], {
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
          gap: 36,
          opacity: enter,
        }}
      >
        {/* Top Status Pill */}
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor:
              stackProgress > 0.6 ? BN_COLORS.coralSoft : BN_COLORS.lilacSoft,
            border: `1.5px solid ${
              stackProgress > 0.6 ? BN_COLORS.coralBright : BN_COLORS.lilacBright
            }`,
            color:
              stackProgress > 0.6 ? BN_COLORS.coralBright : BN_COLORS.lilacBright,
            fontFamily: BN_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          {stackProgress < 0.5 ? "打完分后，老师让大家互相交换一看…" : "结果全场瞬间沉默了！"}
        </div>

        {/* Center Stage: 6 Cards Merging Into 1 Identical Paper */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 820,
            borderRadius: 34,
            backgroundColor: "rgba(38, 40, 96, 0.72)",
            border: `2px solid ${
              stampPop > 0.2 ? BN_COLORS.goldBright : BN_COLORS.cardBorder
            }`,
            boxShadow:
              stampPop > 0.2
                ? "0 0 48px rgba(255, 209, 102, 0.30)"
                : "0 16px 40px rgba(16, 16, 52, 0.36)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {PAPERS.map((paper, idx) => {
            const x = interpolate(stackProgress, [0, 1], [paper.startX, 0]);
            const y = interpolate(stackProgress, [0, 1], [paper.startY, 0]);
            const rot = interpolate(stackProgress, [0, 1], [paper.startRot, 0]);
            // Fade background copies subtly right at merge end so top card renders razor-sharp
            const isTop = idx === PAPERS.length - 1;
            const copyOpacity = isTop
              ? 1
              : interpolate(stackProgress, [0.82, 1], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

            return (
              <div
                key={`paper-${idx}`}
                style={{
                  position: "absolute",
                  width: 214,
                  height: 290,
                  borderRadius: 20,
                  backgroundColor: "#FAF7FF",
                  border: `3px solid ${
                    stackProgress > 0.75 ? BN_COLORS.gold : paper.tagColor
                  }`,
                  boxShadow: "0 14px 32px rgba(16, 16, 52, 0.36)",
                  padding: "18px 16px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: copyOpacity,
                  translate: `${x}px ${y}px`,
                  rotate: `${rot}deg`,
                  scale: `${mergedScale}`,
                }}
              >
                <div
                  style={{
                    padding: "5px 10px",
                    borderRadius: 8,
                    backgroundColor:
                      stackProgress > 0.75 ? BN_COLORS.coral : paper.tagColor,
                    color: "#FFFFFF",
                    fontFamily: BN_FONTS.sans,
                    fontSize: 15,
                    fontWeight: 900,
                    textAlign: "center",
                  }}
                >
                  {stackProgress > 0.75 ? "全班 100% 相同内容" : paper.name}
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    fontFamily: BN_FONTS.sans,
                    fontSize: 14,
                    fontWeight: 800,
                    color: "#2A2B5E",
                    lineHeight: 1.45,
                  }}
                >
                  <div>• 表面开朗，内心敏感</div>
                  <div>• 很有潜力，还没发挥</div>
                  <div>• 平时理性，偶尔纠结</div>
                  <div>• 渴望被懂，又怕麻烦</div>
                </div>

                <div
                  style={{
                    borderTop: "1.5px solid #DDD6F5",
                    paddingTop: 8,
                    fontFamily: BN_FONTS.sans,
                    fontSize: 13,
                    fontWeight: 800,
                    color: "#7C6FA6",
                    textAlign: "center",
                  }}
                >
                  ★ 性格测试报告 ★
                </div>
              </div>
            );
          })}

          {/* Giant Punchy Stamp Slammed Across Merged Sheet */}
          {stampPop > 0.01 && (
            <div
              style={{
                position: "absolute",
                opacity: stampPop,
                scale: `${interpolate(stampPop, [0, 1], [1.65, 1])}`,
                rotate: "-8deg",
                padding: "18px 42px",
                borderRadius: 22,
                backgroundColor: "rgba(255, 92, 128, 0.95)",
                border: "5px solid #FFF2AA",
                color: "#FFFFFF",
                fontFamily: BN_FONTS.sans,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: 4,
                boxShadow: "0 16px 46px rgba(255, 92, 128, 0.55)",
                zIndex: 30,
              }}
            >
              一字不差 · 全班同款！
            </div>
          )}
        </div>

        {/* Bottom Single Clear Takeaway */}
        <div
          style={{
            width: "100%",
            minHeight: 82,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {frame < 592 ? (
            <div
              style={{
                fontFamily: BN_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: BN_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.5,
              }}
            >
              每个人都以为拿到的是
              <span style={{ color: BN_COLORS.goldBright }}>「私人定制」</span>
            </div>
          ) : frame < 715 ? (
            <div
              style={{
                fontFamily: BN_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: BN_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.5,
              }}
            >
              互相一对比，居然
              <span style={{ color: BN_COLORS.coralBright }}>100% 重合！</span>
            </div>
          ) : (
            <div
              style={{
                opacity: bottomPunch,
                scale: `${interpolate(bottomPunch, [0, 1], [0.9, 1])}`,
                width: "100%",
                textAlign: "center",
                padding: "18px 28px",
                borderRadius: 22,
                background: `linear-gradient(90deg, ${BN_COLORS.gold} 0%, ${BN_COLORS.goldBright} 100%)`,
                color: BN_COLORS.inkDark,
                fontFamily: BN_FONTS.sans,
                fontSize: 36,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 10px 36px rgba(255, 209, 102, 0.55)",
                boxSizing: "border-box",
              }}
            >
              所有人拿到的，竟然是同一张纸！
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
