import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BN_COLORS, BN_FONTS, SAFE_AREA } from "../theme";

/**
 * Act 4: Plainspoken Trick Decoding — Why Vague Words Feel Scarily Accurate (f=847..1349)
 * Zero academic jargon! Every viewer instantly gets it:
 * - f=847..1190: The 3-Step Universal Trick ("好话人人爱听 / 正反两头全包 / 自动对号入座")
 * - f=1192..1349: Live demo of "大脑自动脑补" — 1 vague sentence fits 3 totally different lives!
 */
export const Scene4TrickDecoded: React.FC = () => {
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

  const climaxBanner = interpolate(frame, [1292, 1310], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const tricks = [
    {
      badge: "套路一",
      title: "专门挑好听的夸",
      desc: "“你很有潜力、内心善良”——人人爱听",
      start: 856,
      accent: BN_COLORS.goldBright,
      bg: "rgba(86, 74, 126, 0.90)",
    },
    {
      badge: "套路二",
      title: "正反两头全包圆",
      desc: "“平时开朗 + 偶尔孤独”——怎么说都算中",
      start: 958,
      accent: BN_COLORS.lilacBright,
      bg: "rgba(74, 58, 136, 0.92)",
    },
    {
      badge: "套路三",
      title: "大脑自动对号入座",
      desc: "只记住说准的那句，自动忘掉说偏的",
      start: 1068,
      accent: BN_COLORS.skyBright,
      bg: "rgba(50, 74, 130, 0.92)",
    },
  ];

  const fillIns = [
    {
      emoji: "🎉",
      event: "刚好升职加薪",
      reaction: "“哇，神准！”",
      start: 1212,
      color: BN_COLORS.goldBright,
    },
    {
      emoji: "💇",
      event: "只是换了新发型",
      reaction: "“哇，神准！”",
      start: 1244,
      color: BN_COLORS.lilacBright,
    },
    {
      emoji: "👋",
      event: "路上偶遇老同学",
      reaction: "“哇，神准！”",
      start: 1276,
      color: BN_COLORS.mintBright,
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
        {/* Clean Perspective Pill */}
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor:
              frame < 1192 ? BN_COLORS.skySoft : BN_COLORS.goldSoft,
            border: `1.5px solid ${
              frame < 1192 ? BN_COLORS.skyBright : BN_COLORS.goldBright
            }`,
            color: frame < 1192 ? BN_COLORS.skyBright : BN_COLORS.goldBright,
            fontFamily: BN_FONTS.sans,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: 2,
          }}
        >
          {frame < 1192 ? "拆穿万能话术的秘密" : "你的大脑自带「自动脑补」"}
        </div>

        {/* Center Stage Card */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 880,
            borderRadius: 34,
            backgroundColor: "rgba(38, 40, 96, 0.78)",
            border: `2px solid ${
              frame >= 1295 ? BN_COLORS.goldBright : BN_COLORS.cardBorder
            }`,
            boxShadow:
              frame >= 1295
                ? "0 0 48px rgba(255, 209, 102, 0.30)"
                : "0 16px 40px rgba(16, 16, 52, 0.36)",
            overflow: "hidden",
            boxSizing: "border-box",
          }}
        >
          {/* PHASE 4A: 3-Step Universal Trick */}
          {phaseAOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: phaseAOpacity,
                padding: "42px 34px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 34,
              }}
            >
              {tricks.map((item, idx) => {
                const show = interpolate(
                  frame,
                  [item.start, item.start + 16],
                  [0, 1],
                  {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.back(1.3)),
                  }
                );
                return (
                  <div
                    key={`trick-${idx}`}
                    style={{
                      opacity: show,
                      translate: `0px ${interpolate(show, [0, 1], [32, 0])}px`,
                      padding: "28px 32px",
                      borderRadius: 28,
                      backgroundColor: item.bg,
                      border: `2.5px solid ${item.accent}`,
                      boxShadow: "0 12px 32px rgba(16, 16, 52, 0.35)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                      }}
                    >
                      <span
                        style={{
                          padding: "6px 18px",
                          borderRadius: 999,
                          backgroundColor: item.accent,
                          color: BN_COLORS.inkDark,
                          fontFamily: BN_FONTS.sans,
                          fontSize: 22,
                          fontWeight: 900,
                        }}
                      >
                        {item.badge}
                      </span>
                      <span
                        style={{
                          fontFamily: BN_FONTS.sans,
                          fontSize: 38,
                          fontWeight: 900,
                          color: BN_COLORS.white,
                        }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: BN_FONTS.sans,
                        fontSize: 29,
                        fontWeight: 700,
                        color: BN_COLORS.lavenderLight,
                        paddingLeft: 4,
                      }}
                    >
                      {item.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* PHASE 4B: 1 Vague Sentence -> 3 Different People Self-Fill-In */}
          {phaseBOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: phaseBOpacity,
                padding: "40px 34px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {/* Vague Fortune Prompt */}
              <div
                style={{
                  width: "100%",
                  padding: "26px 30px",
                  borderRadius: 26,
                  background:
                    "linear-gradient(135deg, rgba(192, 132, 252, 0.32) 0%, rgba(255, 209, 102, 0.24) 100%)",
                  border: `2.5px solid ${BN_COLORS.goldBright}`,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    fontFamily: BN_FONTS.sans,
                    fontSize: 24,
                    fontWeight: 800,
                    color: BN_COLORS.goldBright,
                    letterSpacing: 2,
                  }}
                >
                  比如运势随便写一句
                </div>
                <div
                  style={{
                    fontFamily: BN_FONTS.sans,
                    fontSize: 44,
                    fontWeight: 900,
                    color: BN_COLORS.white,
                  }}
                >
                  “最近会遇到一个小转折”
                </div>
              </div>

              {/* Downward Arrow */}
              <div
                style={{
                  fontFamily: BN_FONTS.sans,
                  fontSize: 34,
                  fontWeight: 900,
                  color: BN_COLORS.goldBright,
                }}
              >
                ↓ 三个不同的人看完 ↓
              </div>

              {/* 3 Different Self-Interpretations */}
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                {fillIns.map((item, idx) => {
                  const pop = interpolate(
                    frame,
                    [item.start, item.start + 14],
                    [0, 1],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.out(Easing.back(1.35)),
                    }
                  );
                  return (
                    <div
                      key={`fill-${idx}`}
                      style={{
                        opacity: pop,
                        translate: `0px ${interpolate(pop, [0, 1], [24, 0])}px`,
                        padding: "24px 28px",
                        borderRadius: 24,
                        backgroundColor: BN_COLORS.cardBgStrong,
                        border: `2px solid ${item.color}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        <span style={{ fontSize: 44 }}>{item.emoji}</span>
                        <span
                          style={{
                            fontFamily: BN_FONTS.sans,
                            fontSize: 34,
                            fontWeight: 900,
                            color: BN_COLORS.white,
                          }}
                        >
                          {item.event}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: BN_FONTS.sans,
                          fontSize: 32,
                          fontWeight: 900,
                          color: item.color,
                          whiteSpace: "nowrap",
                        }}
                      >
                        → {item.reaction}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Single Calm Takeaway Slot Below Stage */}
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
                fontFamily: BN_FONTS.sans,
                fontSize: 38,
                fontWeight: 900,
                color: BN_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.2,
              }}
            >
              话越说得模糊，
              <span style={{ color: BN_COLORS.goldBright }}>越像在说你自己</span>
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
                background: `linear-gradient(90deg, ${BN_COLORS.gold} 0%, ${BN_COLORS.goldBright} 100%)`,
                color: BN_COLORS.inkDark,
                fontFamily: BN_FONTS.sans,
                fontSize: 34,
                fontWeight: 900,
                letterSpacing: 1.5,
                boxShadow: "0 10px 36px rgba(255, 209, 102, 0.55)",
                boxSizing: "border-box",
              }}
            >
              ✨ 不是测得准，是你自己帮它圆上了
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
