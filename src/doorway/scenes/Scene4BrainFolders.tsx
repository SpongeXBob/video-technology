import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { DW_COLORS, DW_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 4: Brain's "Auto-Folder" Filing Mechanism + Invisible Daily Doors (f=847..1349)
 * - f=847..1190: Living Room Folder ("去拿剪刀") gets archived & closed the instant you step through the door,
 *                and a fresh blank Kitchen Folder opens ("腾出内存装新画面")!
 * - f=1192..1349: 3 hilarious everyday "invisible doors" (unlocking phone / opening fridge / switching browser tab)
 *                 + golden climax banner "只要场景一切换，大脑就会自动清屏"!
 */
export const Scene4BrainFolders: React.FC = () => {
  const frame = useCurrentFrame();

  const enter = interpolate(frame, [847, 864], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const phaseAOpacity = interpolate(frame, [1182, 1196], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phaseBOpacity = interpolate(frame, [1190, 1206], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Folder switch animation synced to beat f=958..1040
  const archiveProgress = interpolate(frame, [958, 1020], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const newFolderPop = interpolate(frame, [1046, 1066], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.35)),
  });

  const climaxBanner = interpolate(frame, [1292, 1310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const invisibleDoors = [
    {
      emoji: "📱",
      trigger: "刚解锁手机屏幕",
      result: "忘了本来想搜啥",
      start: 1212,
      color: DW_COLORS.amberBright,
    },
    {
      emoji: "🧊",
      trigger: "一打开冰箱门",
      result: "盯着发呆三秒钟",
      start: 1244,
      color: DW_COLORS.mintBright,
    },
    {
      emoji: "💻",
      trigger: "顺手切了个网页",
      result: "忘了刚才要查什么",
      start: 1276,
      color: DW_COLORS.goldBright,
    },
  ];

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
          gap: 28,
          opacity: enter,
        }}
      >
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor:
              frame < 1192 ? DW_COLORS.amberSoft : DW_COLORS.goldSoft,
            border: `1.5px solid ${
              frame < 1192 ? DW_COLORS.amberBright : DW_COLORS.goldBright
            }`,
            color: frame < 1192 ? DW_COLORS.amberBright : DW_COLORS.goldBright,
            fontFamily: DW_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          {frame < 1192 ? "大脑的「自动分文件夹」机制" : "生活中的这些「隐形门」"}
        </div>

        {/* Center Stage Container */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 880,
            borderRadius: 34,
            backgroundColor: "rgba(24, 62, 80, 0.80)",
            border: `2px solid ${
              frame >= 1295 ? DW_COLORS.goldBright : DW_COLORS.cardBorder
            }`,
            boxShadow:
              frame >= 1295
                ? "0 0 48px rgba(255, 209, 102, 0.30)"
                : "0 16px 40px rgba(12, 34, 46, 0.36)",
            overflow: "hidden",
            boxSizing: "border-box",
          }}
        >
          {/* PHASE 4A: Brain Auto-Archiving Folders */}
          {phaseAOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: phaseAOpacity,
                padding: "38px 36px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {/* TOP FOLDER: 客厅文件夹 (Active -> Packed & Archived!) */}
              <div
                style={{
                  width: "100%",
                  padding: "28px 32px",
                  borderRadius: 28,
                  backgroundColor:
                    archiveProgress > 0.5
                      ? "rgba(38, 72, 92, 0.72)"
                      : "rgba(42, 98, 118, 0.94)",
                  border: `2.5px solid ${
                    archiveProgress > 0.5
                      ? "rgba(188, 224, 234, 0.36)"
                      : DW_COLORS.mintBright
                  }`,
                  opacity: 1 - archiveProgress * 0.28,
                  scale: `${interpolate(archiveProgress, [0, 1], [1, 0.94])}`,
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: DW_FONTS.sans,
                      fontSize: 34,
                      fontWeight: 900,
                      color: DW_COLORS.white,
                    }}
                  >
                    📁 客厅文件夹
                  </span>
                  <span
                    style={{
                      padding: "6px 18px",
                      borderRadius: 999,
                      backgroundColor:
                        archiveProgress > 0.5
                          ? "rgba(188, 224, 234, 0.2)"
                          : DW_COLORS.mintSoft,
                      color:
                        archiveProgress > 0.5
                          ? DW_COLORS.mistMuted
                          : DW_COLORS.mintBright,
                      fontFamily: DW_FONTS.sans,
                      fontSize: 22,
                      fontWeight: 900,
                    }}
                  >
                    {archiveProgress > 0.5 ? "已打包封存" : "正在运行"}
                  </span>
                </div>
                <div
                  style={{
                    padding: "16px 24px",
                    borderRadius: 18,
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    fontFamily: DW_FONTS.sans,
                    fontSize: 30,
                    fontWeight: 800,
                    color:
                      archiveProgress > 0.5
                        ? DW_COLORS.mistMuted
                        : DW_COLORS.goldBright,
                  }}
                >
                  临时记忆：✂️ 去厨房拿把剪刀
                </div>
              </div>

              {/* MIDDLE TRIGGER: Crossing the Doorway Threshold */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "16px 34px",
                  borderRadius: 999,
                  backgroundColor: DW_COLORS.amberSoft,
                  border: `2px solid ${DW_COLORS.amberBright}`,
                  color: DW_COLORS.goldBright,
                  fontFamily: DW_FONTS.sans,
                  fontSize: 30,
                  fontWeight: 900,
                  letterSpacing: 1.5,
                  boxShadow:
                    archiveProgress > 0.2
                      ? "0 0 30px rgba(255, 159, 67, 0.42)"
                      : "none",
                }}
              >
                <span>🚪 一跨过门槛 → 大脑判定：上一集结束了！</span>
              </div>

              {/* BOTTOM FOLDER: 厨房文件夹 (Fresh Blank Folder!) */}
              <div
                style={{
                  width: "100%",
                  opacity: newFolderPop,
                  scale: `${interpolate(newFolderPop, [0, 1], [0.88, 1])}`,
                  translate: `0px ${interpolate(newFolderPop, [0, 1], [24, 0])}px`,
                  padding: "28px 32px",
                  borderRadius: 28,
                  backgroundColor: "rgba(92, 62, 74, 0.92)",
                  border: `2.5px solid ${DW_COLORS.amberBright}`,
                  boxShadow: "0 14px 36px rgba(255, 159, 67, 0.24)",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: DW_FONTS.sans,
                      fontSize: 34,
                      fontWeight: 900,
                      color: DW_COLORS.white,
                    }}
                  >
                    📂 新建：厨房文件夹
                  </span>
                  <span
                    style={{
                      padding: "6px 18px",
                      borderRadius: 999,
                      backgroundColor: DW_COLORS.coralSoft,
                      color: DW_COLORS.coralBright,
                      fontFamily: DW_FONTS.sans,
                      fontSize: 22,
                      fontWeight: 900,
                    }}
                  >
                    已清空桌面
                  </span>
                </div>
                <div
                  style={{
                    padding: "16px 24px",
                    borderRadius: 18,
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    border: `1.5px dashed ${DW_COLORS.amberBright}`,
                    fontFamily: DW_FONTS.sans,
                    fontSize: 30,
                    fontWeight: 800,
                    color: DW_COLORS.amberBright,
                    textAlign: "center",
                  }}
                >
                  （空空如也 · 准备接收厨房的新画面）
                </div>
              </div>
            </div>
          )}

          {/* PHASE 4B: Everyday Invisible Doors */}
          {phaseBOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: phaseBOpacity,
                padding: "46px 36px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 36,
              }}
            >
              {invisibleDoors.map((item, idx) => {
                const show = interpolate(
                  frame,
                  [item.start, item.start + 14],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.back(1.3)),
                  }
                );
                return (
                  <div
                    key={`idoor-${idx}`}
                    style={{
                      opacity: show,
                      translate: `0px ${interpolate(show, [0, 1], [28, 0])}px`,
                      padding: "30px 34px",
                      borderRadius: 28,
                      backgroundColor: DW_COLORS.cardBgStrong,
                      border: `2.5px solid ${item.color}`,
                      boxShadow: "0 12px 34px rgba(12, 34, 46, 0.36)",
                      display: "flex",
                      alignItems: "center",
                      gap: 26,
                    }}
                  >
                    <div
                      style={{
                        width: 88,
                        height: 88,
                        borderRadius: 24,
                        backgroundColor: "rgba(255, 255, 255, 0.10)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 52,
                        flexShrink: 0,
                      }}
                    >
                      {item.emoji}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <div
                        style={{
                          fontFamily: DW_FONTS.sans,
                          fontSize: 36,
                          fontWeight: 900,
                          color: DW_COLORS.white,
                        }}
                      >
                        {item.trigger}
                      </div>
                      <div
                        style={{
                          fontFamily: DW_FONTS.sans,
                          fontSize: 30,
                          fontWeight: 800,
                          color: item.color,
                        }}
                      >
                        → {item.result}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Single Calm Takeaway */}
        <div
          style={{
            width: "100%",
            minHeight: 82,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {frame < 1290 ? (
            <div
              style={{
                fontFamily: DW_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                color: DW_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.2,
              }}
            >
              大脑顺手清理内存，好专心
              <span style={{ color: DW_COLORS.goldBright }}>应付新环境</span>
            </div>
          ) : (
            <div
              style={{
                opacity: climaxBanner,
                scale: `${interpolate(climaxBanner, [0, 1], [0.9, 1])}`,
                width: "100%",
                textAlign: "center",
                padding: "18px 28px",
                borderRadius: 22,
                background: `linear-gradient(90deg, ${DW_COLORS.gold} 0%, ${DW_COLORS.goldBright} 100%)`,
                color: DW_COLORS.inkDark,
                fontFamily: DW_FONTS.sans,
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 10px 36px rgba(255, 209, 102, 0.55)",
                boxSizing: "border-box",
              }}
            >
              ✨ 只要场景一切换，大脑就会自动清屏
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
