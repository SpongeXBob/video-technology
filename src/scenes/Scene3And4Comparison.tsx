import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  DopamineOscilloscope,
  SyncEvent,
} from "../components/DopamineOscilloscope";
import {
  FeedCardItem,
  PhoneFeedWireframe,
} from "../components/PhoneFeedWireframe";
import { COLORS, FONTS, SAFE_AREA } from "../theme";

export const MODE_SWITCH_FRAME = 840;

// Shared event schedule synchronized directly to voiceover.json word frames!
export const FIXED_EVENTS: SyncEvent[] = [
  { frame: 536, kind: "fixed", decayIndex: 0 },
  { frame: 586, kind: "fixed", decayIndex: 1 },
  { frame: 636, kind: "fixed", decayIndex: 2 },
  { frame: 686, kind: "fixed", decayIndex: 3 },
  { frame: 736, kind: "fixed", decayIndex: 4 },
  { frame: 786, kind: "fixed", decayIndex: 5 },
];

export const VARIABLE_EVENTS: SyncEvent[] = [
  // Beat 7: "但第二组改成了随机掉大奖，这就是变比率强化。" (844..979)
  { frame: 897, kind: "gold", anticipationBoost: 1.05 }, // "大奖" at 897
  // Beat 8: "就像你刷手机：划过几条普通灰色内容，突然撞上一条金色爆款。" (987..1163)
  { frame: 1018, kind: "gray", anticipationBoost: 0.9 },
  { frame: 1052, kind: "gray", anticipationBoost: 0.95 },
  { frame: 1084, kind: "gray", anticipationBoost: 1.05 },
  { frame: 1121, kind: "gold", anticipationBoost: 1.2 }, // "金色爆款" at 1121!
  // Beat 9: "多巴胺不是看到大奖才分泌，而是在手指上滑前的那一秒，就已经疯狂飙升！" (1170..1375)
  { frame: 1208, kind: "gray", anticipationBoost: 1.1 },
  { frame: 1248, kind: "gray", anticipationBoost: 1.15 },
  { frame: 1288, kind: "gray", anticipationBoost: 1.38 }, // "手指上滑前" (1265..1293)!
  { frame: 1340, kind: "gold", anticipationBoost: 1.45 }, // "疯狂飙升" (1332..1358)!
];

export const ALL_SYNC_EVENTS: SyncEvent[] = [
  ...FIXED_EVENTS,
  ...VARIABLE_EVENTS,
];

const FIXED_CARDS: FeedCardItem[] = [
  { id: "fx-0", kind: "fixed", tag: "FIXED 1:1", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "每次点击必得相同结果" },
  { id: "fx-1", kind: "fixed", tag: "FIXED 1:1", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "完全可预测 · 毫无惊喜" },
  { id: "fx-2", kind: "fixed", tag: "FIXED 1:1", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "大脑开始习惯" },
  { id: "fx-3", kind: "fixed", tag: "FIXED 1:1", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "多巴胺快速衰减" },
  { id: "fx-4", kind: "fixed", tag: "FIXED 1:1", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "新鲜感耗尽 · 无聊" },
  { id: "fx-5", kind: "fixed", tag: "FIXED 1:1", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "波峰已彻底变平" },
  { id: "fx-6", kind: "fixed", tag: "FIXED 1:1", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "无动力继续操作" },
];

const VARIABLE_CARDS: FeedCardItem[] = [
  { id: "vr-0", kind: "gray", tag: "普通内容", title: "日常随手拍", likes: "142", sublabel: "划走看看下一条..." },
  { id: "vr-1", kind: "gold", tag: "★ 超级爆款", title: "随机大奖命中！", likes: "88.6w", sublabel: "变比率强化 · 高能刺激" },
  { id: "vr-2", kind: "gray", tag: "普通内容", title: "路人街拍 Vlog", likes: "319", sublabel: "有点平淡，继续上滑" },
  { id: "vr-3", kind: "gray", tag: "普通内容", title: "平平无奇广告", likes: "86", sublabel: "秒划！下一条呢？" },
  { id: "vr-4", kind: "gray", tag: "普通内容", title: "常规生活碎片", likes: "405", sublabel: "还没刷到好看的..." },
  { id: "vr-5", kind: "gold", tag: "★ 金色爆款", title: "神级反转名场面", likes: "126.4w", sublabel: "突然撞上高刺激奖励！" },
  { id: "vr-6", kind: "gray", tag: "普通内容", title: "普通穿搭分享", likes: "512", sublabel: "刚刚那条真爽，再刷一条" },
  { id: "vr-7", kind: "gray", tag: "普通内容", title: "普通美食打卡", likes: "274", sublabel: "手指已经不受控上滑" },
  { id: "vr-8", kind: "gray", tag: "普通内容", title: "普通风景延时", likes: "198", sublabel: "上滑前多巴胺已飙升！" },
  { id: "vr-9", kind: "gold", tag: "★ 爆款神作", title: "全网封神名场面", likes: "240.8w", sublabel: "无限循环 · 彻底停不下来" },
];

export const Scene3And4Comparison: React.FC = () => {
  const frame = useCurrentFrame();
  const isVariable = frame >= MODE_SWITCH_FRAME;
  const mode: "fixed" | "variable" = isVariable ? "variable" : "fixed";

  // Smooth entry at scene start (504)
  const enterProgress = interpolate(frame, [504, 524], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Dramatic mode switch flash banner at frame 840..888
  const switchBannerOpacity = interpolate(
    frame,
    [840, 850, 880, 894],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Subtle concept pill when "变比率强化" is spoken (933..975)
  const conceptBadgeOpacity = interpolate(
    frame,
    [930, 944],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeEvents = isVariable ? VARIABLE_EVENTS : FIXED_EVENTS;
  const activeCards = isVariable ? VARIABLE_CARDS : FIXED_CARDS;

  return (
    <AbsoluteFill
      style={{
        opacity: enterProgress,
        translate: `0px ${interpolate(enterProgress, [0, 1], [32, 0])}px`,
      }}
    >
      {/* Top Half: Real-Time Synchronized Dopamine Oscilloscope (y: 216..612, below Dynamic Island!) */}
      <div
        style={{
          position: "absolute",
          top: 216,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
        }}
      >
        <DopamineOscilloscope
          mode={mode}
          events={ALL_SYNC_EVENTS}
          width={SAFE_AREA.width}
          height={396}
          modeSwitchFrame={MODE_SWITCH_FRAME}
        />
      </div>

      {/* Middle Sync Bridge Telemetry Strip (y: 620..656) */}
      <div
        style={{
          position: "absolute",
          top: 620,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: 36,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 10px",
          boxSizing: "border-box",
          fontFamily: FONTS.mono,
          fontSize: 19,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: isVariable ? COLORS.goldBright : COLORS.tealFixed,
            fontWeight: 700,
          }}
        >
          <span>↕ 实时神经同步</span>
        </div>

        {isVariable && conceptBadgeOpacity > 0.01 ? (
          <div
            style={{
              opacity: conceptBadgeOpacity,
              padding: "4px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 184, 0, 0.16)",
              border: `1px solid ${COLORS.gold}`,
              color: COLORS.goldBright,
              fontFamily: FONTS.sans,
              fontSize: 19,
              fontWeight: 800,
            }}
          >
            核心机制：变比率强化 (Variable Ratio)
          </div>
        ) : (
          <div style={{ color: COLORS.slate }}>
            固定奖赏 · 100% 可预测刺激
          </div>
        )}
      </div>

      {/* Bottom Half: Minimalist Vertical Phone Wireframe (y: 668..1388, dead-center at x=540px) */}
      <div
        style={{
          position: "absolute",
          top: 668,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: 720,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <PhoneFeedWireframe
          mode={mode}
          events={activeEvents}
          cards={activeCards}
          height={710}
        />

        {/* Compact Legend on Left Side of Phone (strictly clear of phone & inside safe area!) */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 32,
            width: 190,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {!isVariable ? (
            <div
              style={{
                padding: "12px 14px",
                borderRadius: 16,
                backgroundColor: "rgba(56, 189, 248, 0.10)",
                border: `1.5px solid rgba(56, 189, 248, 0.45)`,
                fontFamily: FONTS.sans,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    backgroundColor: COLORS.tealFixed,
                  }}
                />
                <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.tealFixed }}>
                  固定奖赏
                </span>
              </div>
              <div style={{ fontSize: 17, color: COLORS.slateLight, marginTop: 4 }}>
                每次必得 · 100%确定
              </div>
            </div>
          ) : (
            <>
              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 16,
                  backgroundColor: "rgba(12, 18, 32, 0.86)",
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  fontFamily: FONTS.sans,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      backgroundColor: COLORS.slateMuted,
                    }}
                  />
                  <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.slateLight }}>
                    灰色卡片
                  </span>
                </div>
                <div style={{ fontSize: 17, color: COLORS.slate, marginTop: 4 }}>
                  普通内容 · 占 80%
                </div>
              </div>

              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 184, 0, 0.12)",
                  border: `1.5px solid ${COLORS.gold}`,
                  fontFamily: FONTS.sans,
                  boxShadow: "0 0 20px rgba(255, 184, 0, 0.22)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      backgroundColor: COLORS.goldBright,
                      boxShadow: `0 0 10px ${COLORS.gold}`,
                    }}
                  />
                  <span style={{ fontSize: 20, fontWeight: 800, color: COLORS.goldBright }}>
                    金色爆款
                  </span>
                </div>
                <div style={{ fontSize: 17, color: COLORS.white, marginTop: 4 }}>
                  随机高刺激大奖
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mode Switch Flash Banner Overlay at f=840..894 */}
      {switchBannerOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 580,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            display: "flex",
            justifyContent: "center",
            opacity: switchBannerOpacity,
            zIndex: 40,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              padding: "16px 36px",
              borderRadius: 20,
              backgroundColor: "rgba(5, 8, 15, 0.94)",
              border: `2.5px solid ${COLORS.goldBright}`,
              boxShadow: "0 0 42px rgba(255, 184, 0, 0.45)",
              fontFamily: FONTS.sans,
              fontSize: 34,
              fontWeight: 900,
              color: COLORS.goldBright,
              letterSpacing: 2,
            }}
          >
            ⚡ 切换模式：随机掉大奖
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
