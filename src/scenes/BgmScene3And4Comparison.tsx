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

export const BGM_SPLIT_START = 512; // 17.06s FIRST BIG DROP!
export const BGM_MODE_SWITCH = 847; // 28.22s SECOND CLIMAX DROP!
export const BGM_SPLIT_END = 1349;  // 44.96s OUTRO CADENCE!

// Exact BGM transient-locked fixed reward pulses (17.86s .. 26.36s)
export const BGM_FIXED_EVENTS: SyncEvent[] = [
  { frame: 536, kind: "fixed", decayIndex: 0 }, // 17.86s
  { frame: 592, kind: "fixed", decayIndex: 1 }, // 19.72s
  { frame: 639, kind: "fixed", decayIndex: 2 }, // 21.31s
  { frame: 663, kind: "fixed", decayIndex: 3 }, // 22.11s
  { frame: 719, kind: "fixed", decayIndex: 4 }, // 23.97s
  { frame: 791, kind: "fixed", decayIndex: 5 }, // 26.36s
];

// Exact BGM transient-locked variable ratio swipes & gold jackpots (29.82s .. 43.37s)
export const BGM_VARIABLE_EVENTS: SyncEvent[] = [
  { frame: 895, kind: "gold", anticipationBoost: 1.1 },   // 29.82s GOLD #1
  { frame: 958, kind: "gray", anticipationBoost: 0.95 },  // 31.94s
  { frame: 1022, kind: "gray", anticipationBoost: 1.0 },  // 34.07s
  { frame: 1046, kind: "gray", anticipationBoost: 1.05 }, // 34.86s
  { frame: 1094, kind: "gold", anticipationBoost: 1.25 }, // 36.46s GOLD #2 (0.2542 peak!)
  { frame: 1150, kind: "gray", anticipationBoost: 1.15 }, // 38.32s
  { frame: 1173, kind: "gray", anticipationBoost: 1.2 },  // 39.11s
  { frame: 1232, kind: "gray", anticipationBoost: 1.4 },  // 41.05s PRE-SWIPE SPOTLIGHT!
  { frame: 1277, kind: "gray", anticipationBoost: 1.45 }, // 42.57s
  { frame: 1301, kind: "gold", anticipationBoost: 1.5 },  // 43.37s GOLD #3 (0.2354 peak!)
];

export const BGM_ALL_SYNC_EVENTS: SyncEvent[] = [
  ...BGM_FIXED_EVENTS,
  ...BGM_VARIABLE_EVENTS,
];

const FIXED_CARDS: FeedCardItem[] = [
  { id: "bfx-0", kind: "fixed", tag: "固定奖赏", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "每次点击必得相同结果" },
  { id: "bfx-1", kind: "fixed", tag: "固定奖赏", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "完全可预测 · 毫无惊喜" },
  { id: "bfx-2", kind: "fixed", tag: "固定奖赏", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "大脑开始习惯" },
  { id: "bfx-3", kind: "fixed", tag: "固定奖赏", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "多巴胺快速衰减" },
  { id: "bfx-4", kind: "fixed", tag: "固定奖赏", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "新鲜感耗尽 · 无聊" },
  { id: "bfx-5", kind: "fixed", tag: "固定奖赏", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "波峰已彻底变平" },
  { id: "bfx-6", kind: "fixed", tag: "固定奖赏", title: "常规奖励 · 糖果 +1", likes: "100%", sublabel: "失去继续滑动动力" },
];

const VARIABLE_CARDS: FeedCardItem[] = [
  { id: "bvr-0", kind: "gray", tag: "普通内容", title: "日常随手拍", likes: "142", sublabel: "划走看看下一条..." },
  { id: "bvr-1", kind: "gold", tag: "★ 随机大奖", title: "高能名场面命中！", likes: "88.6万", sublabel: "变比率强化 · 多巴胺暴击" },
  { id: "bvr-2", kind: "gray", tag: "普通内容", title: "路人街拍日常", likes: "319", sublabel: "平平无奇，继续上滑" },
  { id: "bvr-3", kind: "gray", tag: "普通内容", title: "无聊信息流广告", likes: "86", sublabel: "秒划！下一条呢？" },
  { id: "bvr-4", kind: "gray", tag: "普通内容", title: "常规生活碎片", likes: "405", sublabel: "还没刷到好看的..." },
  { id: "bvr-5", kind: "gold", tag: "★ 金色爆款", title: "神级反转爆款！", likes: "126.4万", sublabel: "突然撞上高刺激大奖" },
  { id: "bvr-6", kind: "gray", tag: "普通内容", title: "普通穿搭分享", likes: "512", sublabel: "刚刚那条真爽，再刷一条" },
  { id: "bvr-7", kind: "gray", tag: "普通内容", title: "普通美食打卡", likes: "274", sublabel: "手指已经不受控上滑" },
  { id: "bvr-8", kind: "gray", tag: "普通内容", title: "普通风景延时", likes: "198", sublabel: "上滑前 1 秒多巴胺已飙升" },
  { id: "bvr-9", kind: "gray", tag: "普通内容", title: "普通日常片段", likes: "221", sublabel: "下一条会不会又是爆款？" },
  { id: "bvr-10", kind: "gold", tag: "★ 爆款神作", title: "全网封神名场面", likes: "240.8万", sublabel: "无限循环 · 彻底停不下来" },
];

export const BgmScene3And4Comparison: React.FC = () => {
  const frame = useCurrentFrame();
  const isVariable = frame >= BGM_MODE_SWITCH;
  const mode: "fixed" | "variable" = isVariable ? "variable" : "fixed";

  const enterProgress = interpolate(frame, [BGM_SPLIT_START, BGM_SPLIT_START + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const switchBannerOpacity = interpolate(
    frame,
    [BGM_MODE_SWITCH, BGM_MODE_SWITCH + 8, BGM_MODE_SWITCH + 36, BGM_MODE_SWITCH + 48],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const conceptBadgeOpacity = interpolate(
    frame,
    [BGM_MODE_SWITCH + 36, BGM_MODE_SWITCH + 50],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const activeEvents = isVariable ? BGM_VARIABLE_EVENTS : BGM_FIXED_EVENTS;
  const activeCards = isVariable ? VARIABLE_CARDS : FIXED_CARDS;

  return (
    <AbsoluteFill
      style={{
        opacity: enterProgress,
        translate: `0px ${interpolate(enterProgress, [0, 1], [28, 0])}px`,
      }}
    >
      {/* Top Half: Live Synchronized Dopamine Oscilloscope */}
      <div
        style={{
          position: "absolute",
          top: 256,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
        }}
      >
        <DopamineOscilloscope
          mode={mode}
          events={BGM_ALL_SYNC_EVENTS}
          width={SAFE_AREA.width}
          height={400}
          modeSwitchFrame={BGM_MODE_SWITCH}
          flatlineCalloutStart={718}
          preSwipeCalloutRange={[9999, 9999]}
        />
      </div>

      {/* Middle Sync Bridge Strip */}
      <div
        style={{
          position: "absolute",
          top: 668,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: 38,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 10px",
          boxSizing: "border-box",
          fontFamily: FONTS.sans,
          fontSize: 21,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: isVariable ? COLORS.goldBright : COLORS.tealFixed,
            fontWeight: 800,
          }}
        >
          <span>↕ 实时神经同步</span>
        </div>

        {isVariable && conceptBadgeOpacity > 0.01 ? (
          <div
            style={{
              opacity: conceptBadgeOpacity,
              padding: "5px 16px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 184, 0, 0.16)",
              border: `1px solid ${COLORS.gold}`,
              color: COLORS.goldBright,
              fontFamily: FONTS.sans,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            核心机制：变比率强化
          </div>
        ) : (
          <div style={{ color: COLORS.slateLight, fontWeight: 600 }}>
            固定奖赏 · 100% 可预测刺激
          </div>
        )}
      </div>

      {/* Bottom Half: Minimalist Vertical Phone Wireframe (centered at x=540px) */}
      <div
        style={{
          position: "absolute",
          top: 718,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          height: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <PhoneFeedWireframe
          mode={mode}
          events={activeEvents}
          cards={activeCards}
          height={690}
          climaxCalloutRange={[1210, 1300]}
        />

        {/* Left Legend Cards */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 28,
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
              <div style={{ fontSize: 16, color: COLORS.slateLight, marginTop: 4, whiteSpace: "nowrap" }}>
                每次必得 · 完全确定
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

      {/* Single Calm Glanceable Takeaway Line (stays steady per phase, zero eye-ping-pong!) */}
      <div
        style={{
          position: "absolute",
          top: 1456,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "14px 34px",
            borderRadius: 20,
            backgroundColor:
              frame >= 1200
                ? "rgba(255, 184, 0, 0.20)"
                : isVariable
                  ? "rgba(18, 34, 54, 0.88)"
                  : "rgba(18, 34, 54, 0.88)",
            border: `1.5px solid ${
              frame >= 1200
                ? COLORS.goldBright
                : isVariable
                  ? "rgba(255, 184, 0, 0.55)"
                  : "rgba(56, 189, 248, 0.50)"
            }`,
            fontFamily: FONTS.sans,
            fontSize: 34,
            fontWeight: 900,
            color:
              frame >= 1200
                ? COLORS.goldBright
                : isVariable
                  ? COLORS.white
                  : COLORS.white,
            letterSpacing: 1.2,
            boxShadow:
              frame >= 1200
                ? "0 0 32px rgba(255, 184, 0, 0.34)"
                : "0 10px 28px rgba(0, 0, 0, 0.35)",
          }}
        >
          {!isVariable ? (
            <>
              每次都给糖 → <span style={{ color: COLORS.tealFixed }}>新鲜感迅速归零</span>
            </>
          ) : frame < 1200 ? (
            <>
              随机掉大奖 → <span style={{ color: COLORS.goldBright }}>多巴胺持续高能</span>
            </>
          ) : (
            <>⚡ 手指上滑前 1 秒，多巴胺就已飙升！</>
          )}
        </div>
      </div>

      {/* Mode Switch Flash Banner on exact 28.22s drop */}
      {switchBannerOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 636,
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
            ⚡ 模式切换：随机掉大奖
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
