import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../theme";
import { SyncEvent } from "./DopamineOscilloscope";

export interface FeedCardItem {
  id: string;
  kind: "fixed" | "gray" | "gold";
  tag: string;
  title: string;
  likes: string;
  sublabel: string;
}

interface PhoneFeedWireframeProps {
  mode: "fixed" | "variable";
  events: SyncEvent[];
  cards: FeedCardItem[];
  height: number;
  climaxCalloutRange?: [number, number];
}

export const PhoneFeedWireframe: React.FC<PhoneFeedWireframeProps> = ({
  mode,
  events,
  cards,
  height,
  climaxCalloutRange = [1262, 1335],
}) => {
  const frame = useCurrentFrame();
  const phoneW = 376;
  const phoneH = height;
  const screenPad = 14;
  const screenW = phoneW - screenPad * 2;
  const screenH = phoneH - screenPad * 2;

  // Compute continuous scroll index driven smoothly by each event frame
  let scrollIndex = 0;
  for (let i = 0; i < events.length; i++) {
    const evFrame = events[i].frame;
    const step = interpolate(frame, [evFrame - 6, evFrame + 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    scrollIndex += step;
  }

  const activeIdx = Math.min(cards.length - 1, Math.round(scrollIndex));
  const activeCard = cards[activeIdx] ?? cards[0];
  const isGoldActive = activeCard?.kind === "gold";

  // Find if any swipe is about to happen (pre-swipe finger cue!)
  let fingerOpacity = 0;
  let fingerY = screenH * 0.72;
  let fingerPreGlow = false;

  for (const ev of events) {
    if (frame >= ev.frame - 18 && frame <= ev.frame + 12) {
      fingerOpacity = interpolate(
        frame,
        [ev.frame - 18, ev.frame - 12, ev.frame + 6, ev.frame + 12],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
      );
      fingerY = interpolate(
        frame,
        [ev.frame - 12, ev.frame - 4, ev.frame + 8],
        [screenH * 0.76, screenH * 0.74, screenH * 0.42],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        }
      );
      fingerPreGlow = frame < ev.frame - 2 && mode === "variable";
      break;
    }
  }

  // Highlight badge during climax beat ("手指上滑前的那一秒")
  const [cStart, cEnd] = climaxCalloutRange;
  const climaxFingerCallout = interpolate(
    frame,
    [cStart, cStart + 12, cEnd - 14, cEnd],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "relative",
        width: phoneW,
        height: phoneH,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Phone outer minimalist wireframe chassis */}
      <div
        style={{
          width: phoneW,
          height: phoneH,
          borderRadius: 52,
          backgroundColor: "#090F1C",
          border: `3px solid ${
            isGoldActive
              ? COLORS.gold
              : mode === "variable"
                ? "rgba(0, 245, 160, 0.52)"
                : "rgba(148, 163, 184, 0.42)"
          }`,
          boxShadow: isGoldActive
            ? "0 0 54px rgba(255, 184, 0, 0.38), inset 0 0 24px rgba(255, 184, 0, 0.16)"
            : "0 20px 50px rgba(0, 0, 0, 0.72), inset 0 0 18px rgba(255, 255, 255, 0.04)",
          padding: screenPad,
          boxSizing: "border-box",
          position: "relative",
        }}
      >
        {/* Dynamic Island Notch */}
        <div
          style={{
            position: "absolute",
            top: 24,
            left: "50%",
            translate: "-50% 0px",
            width: 106,
            height: 24,
            borderRadius: 999,
            backgroundColor: "#04070D",
            border: "1px solid rgba(255,255,255,0.08)",
            zIndex: 20,
          }}
        />

        {/* Viewport Mask */}
        <div
          style={{
            width: screenW,
            height: screenH,
            borderRadius: 40,
            overflow: "hidden",
            position: "relative",
            backgroundColor: "#050911",
          }}
        >
          {/* Vertical Scrolling Card Stack */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: screenW,
              translate: `0px ${-scrollIndex * screenH}px`,
            }}
          >
            {cards.map((card, idx) => {
              const isGold = card.kind === "gold";
              const isFixed = card.kind === "fixed";
              const sheenX = ((frame * 9 + idx * 40) % 520) - 160;

              return (
                <div
                  key={card.id}
                  style={{
                    width: screenW,
                    height: screenH,
                    padding: "64px 24px 36px 24px",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                    background: isGold
                      ? "linear-gradient(155deg, #2C1E04 0%, #4A3006 42%, #191206 100%)"
                      : isFixed
                        ? "linear-gradient(160deg, #101A28 0%, #0C131F 100%)"
                        : "linear-gradient(160deg, #161E2C 0%, #0D131E 100%)",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {/* Golden animated shimmer sweep for Jackpot cards */}
                  {isGold && (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: `linear-gradient(115deg, transparent ${sheenX - 80}px, rgba(255, 226, 122, 0.24) ${sheenX}px, transparent ${sheenX + 80}px)`,
                        pointerEvents: "none",
                      }}
                    />
                  )}

                  {/* Top Card Tag */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        padding: "6px 14px",
                        borderRadius: 999,
                        fontSize: 19,
                        fontWeight: 700,
                        fontFamily: FONTS.mono,
                        backgroundColor: isGold
                          ? "rgba(255, 184, 0, 0.24)"
                          : "rgba(148, 163, 184, 0.14)",
                        color: isGold ? COLORS.goldBright : COLORS.slate,
                        border: `1px solid ${
                          isGold ? COLORS.gold : "rgba(148, 163, 184, 0.22)"
                        }`,
                      }}
                    >
                      {card.tag}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        color: isGold ? COLORS.goldBright : COLORS.slateMuted,
                      }}
                    >
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Center Visual Graphic inside Card */}
                  <div
                    style={{
                      flex: 1,
                      margin: "22px 0",
                      borderRadius: 24,
                      border: `2px solid ${
                        isGold
                          ? "rgba(255, 200, 50, 0.72)"
                          : "rgba(148, 163, 184, 0.18)"
                      }`,
                      backgroundColor: isGold
                        ? "rgba(255, 184, 0, 0.12)"
                        : "rgba(30, 41, 59, 0.35)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 16,
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    {/* Minimalist icon / play emblem */}
                    <div
                      style={{
                        width: isGold ? 112 : 84,
                        height: isGold ? 112 : 84,
                        borderRadius: "50%",
                        border: `3px solid ${
                          isGold ? COLORS.goldBright : COLORS.slateMuted
                        }`,
                        backgroundColor: isGold
                          ? "rgba(255, 184, 0, 0.22)"
                          : "rgba(15, 23, 42, 0.6)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: isGold
                          ? "0 0 36px rgba(255, 184, 0, 0.55)"
                          : "none",
                      }}
                    >
                      {isGold ? (
                        <svg width="52" height="52" viewBox="0 0 24 24">
                          <path
                            d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z"
                            fill={COLORS.goldBright}
                          />
                        </svg>
                      ) : isFixed ? (
                        <svg width="40" height="40" viewBox="0 0 24 24">
                          <rect
                            x="5"
                            y="5"
                            width="14"
                            height="14"
                            rx="3"
                            fill="none"
                            stroke={COLORS.tealFixed}
                            strokeWidth="2.2"
                          />
                          <line
                            x1="8"
                            y1="12"
                            x2="16"
                            y2="12"
                            stroke={COLORS.tealFixed}
                            strokeWidth="2.2"
                          />
                        </svg>
                      ) : (
                        <svg width="36" height="36" viewBox="0 0 24 24">
                          <polygon
                            points="8,5 19,12 8,19"
                            fill={COLORS.slateMuted}
                          />
                        </svg>
                      )}
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: isGold ? 34 : 26,
                        fontWeight: 800,
                        color: isGold ? COLORS.goldBright : COLORS.slate,
                        textShadow: isGold
                          ? "0 0 20px rgba(255, 184, 0, 0.6)"
                          : "none",
                        textAlign: "center",
                        padding: "0 14px",
                      }}
                    >
                      {card.title}
                    </div>

                    <div
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 20,
                        color: isGold
                          ? "rgba(255, 226, 122, 0.85)"
                          : COLORS.slateMuted,
                      }}
                    >
                      {card.sublabel}
                    </div>
                  </div>

                  {/* Bottom Fake Short-Video Metrics Bar */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px solid rgba(255,255,255,0.08)",
                      paddingTop: 14,
                      fontFamily: FONTS.mono,
                      fontSize: 20,
                      color: isGold ? COLORS.goldBright : COLORS.slateMuted,
                    }}
                  >
                    <span>♥ {card.likes}</span>
                    <span>{isGold ? "🔥 高刺激大奖" : isFixed ? "100% 固定" : "低刺激内容"}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Animated Finger Touch & Swipe-Up Trail */}
          {fingerOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: fingerY,
                translate: "-50% -50%",
                opacity: fingerOpacity,
                pointerEvents: "none",
                zIndex: 30,
              }}
            >
              {/* Upward swipe arrow trail */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: -54,
                  translate: "-50% 0px",
                  fontFamily: FONTS.mono,
                  fontSize: 26,
                  fontWeight: 800,
                  color: fingerPreGlow ? COLORS.goldBright : COLORS.neonGreen,
                  textShadow: `0 0 12px ${
                    fingerPreGlow ? COLORS.gold : COLORS.neonGreen
                  }`,
                }}
              >
                ▲
              </div>
              {/* Outer pulse ring */}
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  border: `3px solid ${
                    fingerPreGlow ? COLORS.goldBright : COLORS.neonGreen
                  }`,
                  backgroundColor: fingerPreGlow
                    ? "rgba(255, 184, 0, 0.25)"
                    : "rgba(0, 245, 160, 0.16)",
                  boxShadow: `0 0 24px ${
                    fingerPreGlow ? COLORS.gold : COLORS.neonGreen
                  }`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    backgroundColor: "#FFFFFF",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Side Callout pointing to the finger during Climax ("手指上滑前的那一秒") */}
      {climaxFingerCallout > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: -206,
            top: phoneH * 0.56,
            opacity: climaxFingerCallout,
            backgroundColor: "rgba(255, 184, 0, 0.16)",
            border: `2px solid ${COLORS.goldBright}`,
            borderRadius: 16,
            padding: "12px 14px",
            width: 186,
            fontFamily: FONTS.sans,
            fontSize: 21,
            fontWeight: 800,
            color: COLORS.goldBright,
            lineHeight: 1.35,
            boxShadow: "0 0 24px rgba(255, 184, 0, 0.3)",
          }}
        >
          手指上滑前 1 秒
          <div style={{ fontSize: 18, color: COLORS.white, fontWeight: 500, marginTop: 4 }}>
            期待感拉满 →
          </div>
        </div>
      )}
    </div>
  );
};
