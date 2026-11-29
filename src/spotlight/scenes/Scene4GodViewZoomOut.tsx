import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

interface CrowdPerson {
  id: string;
  row: number;
  col: number;
  label: string;
  thought: string;
  lightOnFrame: number;
  isSelf?: boolean;
  shirtColor: string;
}

const PEOPLE: CrowdPerson[] = [
  {
    id: "p0",
    row: 0,
    col: 0,
    label: "路人甲",
    thought: "今天脸有点肿…",
    lightOnFrame: 1046,
    shirtColor: "#60A5FA",
  },
  {
    id: "p1",
    row: 0,
    col: 1,
    label: "同事",
    thought: "方案还没写完",
    lightOnFrame: 1094,
    shirtColor: "#818CF8",
  },
  {
    id: "p2",
    row: 0,
    col: 2,
    label: "同学",
    thought: "晚饭吃什么好",
    lightOnFrame: 1150,
    shirtColor: "#34D399",
  },
  {
    id: "p3",
    row: 1,
    col: 0,
    label: "邻座",
    thought: "我鞋带散了吗",
    lightOnFrame: 1173,
    shirtColor: "#F472B6",
  },
  {
    id: "self",
    row: 1,
    col: 1,
    label: "你（主角）",
    thought: "衣服有油渍…",
    lightOnFrame: 847,
    isSelf: true,
    shirtColor: "#FFD166",
  },
  {
    id: "p5",
    row: 1,
    col: 2,
    label: "路人乙",
    thought: "刚才说错话了",
    lightOnFrame: 1202,
    shirtColor: "#38BDF8",
  },
  {
    id: "p6",
    row: 2,
    col: 0,
    label: "朋友",
    thought: "发型是不是塌了",
    lightOnFrame: 1232,
    shirtColor: "#A78BFA",
  },
  {
    id: "p7",
    row: 2,
    col: 1,
    label: "陌生人",
    thought: "他讨厌我吗？",
    lightOnFrame: 1277,
    shirtColor: "#FB923C",
  },
  {
    id: "p8",
    row: 2,
    col: 2,
    label: "路人丙",
    thought: "好怕出糗啊…",
    lightOnFrame: 1301,
    shirtColor: "#2DD4BF",
  },
];

/**
 * Act 4: Climax — God-View Camera Zoom-Out (f=847..1349, 16.7s)
 * Single-focus design: 100% pure Chinese, ZERO competing bottom essay card!
 * One single steady takeaway line right below the stage so viewers can relax
 * and enjoy watching every neighbor's spotlight switch on without eye-ping-pong.
 */
export const Scene4GodViewZoomOut: React.FC = () => {
  const frame = useCurrentFrame();

  const zoomProgress = interpolate(frame, [958, 1028], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const cameraScale = interpolate(zoomProgress, [0, 1], [2.32, 1.0]);

  const closeUpThoughtsOpacity = Math.min(
    interpolate(frame, [855, 872], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(frame, [956, 982], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const climaxBanner = interpolate(frame, [1296, 1314], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const colX = [148, 400, 652];
  const rowY = [175, 435, 695];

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
        }}
      >
        {/* Clean Pure-Chinese Perspective Pill */}
        <div
          style={{
            padding: "12px 34px",
            borderRadius: 999,
            backgroundColor:
              zoomProgress < 0.5
                ? "rgba(255, 209, 102, 0.20)"
                : "rgba(52, 211, 153, 0.22)",
            border: `1.5px solid ${
              zoomProgress < 0.5
                ? SPOTLIGHT_COLORS.goldBright
                : SPOTLIGHT_COLORS.mintBright
            }`,
            color:
              zoomProgress < 0.5
                ? SPOTLIGHT_COLORS.goldBright
                : SPOTLIGHT_COLORS.mintBright,
            fontFamily: SPOTLIGHT_FONTS.sans,
            fontSize: 26,
            fontWeight: 900,
            letterSpacing: 2,
            boxShadow: "0 8px 24px rgba(10, 20, 40, 0.35)",
          }}
        >
          {zoomProgress < 0.5 ? "你的视角 · 只看到自己" : "拉开上帝视角"}
        </div>

        {/* Main Clipped Stage Window */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 890,
            borderRadius: 32,
            backgroundColor: "rgba(25, 42, 72, 0.72)",
            border: `2px solid ${
              frame >= 1301
                ? SPOTLIGHT_COLORS.goldBright
                : SPOTLIGHT_COLORS.cardBorder
            }`,
            boxShadow:
              frame >= 1301
                ? "0 0 48px rgba(255, 209, 102, 0.34), inset 0 0 36px rgba(255, 209, 102, 0.12)"
                : "0 16px 40px rgba(10, 20, 40, 0.36)",
            overflow: "hidden",
          }}
        >
          {/* Zooming Camera Layer centered on (400, 435) = YOU */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "400px 435px",
              scale: `${cameraScale}`,
            }}
          >
            <svg width={800} height={890} viewBox="0 0 800 890">
              <defs>
                <linearGradient id="miniBeamGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFF5C0" stopOpacity={0.86} />
                  <stop offset="60%" stopColor="#FFD166" stopOpacity={0.34} />
                  <stop offset="100%" stopColor="#FFD166" stopOpacity={0.04} />
                </linearGradient>
                <radialGradient id="miniFloorPool" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF2AD" stopOpacity={0.72} />
                  <stop offset="60%" stopColor="#FFD166" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#FFD166" stopOpacity={0} />
                </radialGradient>
              </defs>

              {PEOPLE.map((person) => {
                const cx = colX[person.col];
                const cy = rowY[person.row];

                const lightOn = person.isSelf
                  ? interpolate(frame, [847, 862], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : interpolate(
                      frame,
                      [person.lightOnFrame, person.lightOnFrame + 14],
                      [0, 1],
                      {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                        easing: Easing.bezier(0.16, 1, 0.3, 1),
                      }
                    );

                const neighborVisible = person.isSelf
                  ? 1
                  : interpolate(frame, [968, 1005], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });

                const pulse =
                  0.92 + 0.08 * Math.sin(frame * 0.14 + person.col * 2 + person.row);

                return (
                  <g key={person.id} opacity={neighborVisible}>
                    {lightOn > 0.01 && (
                      <g opacity={lightOn * pulse}>
                        <polygon
                          points={`${cx - 14},${cy - 122} ${cx + 14},${cy - 122} ${cx + 96},${cy + 88} ${cx - 96},${cy + 88}`}
                          fill="url(#miniBeamGrad)"
                        />
                        <ellipse
                          cx={cx}
                          cy={cy + 88}
                          rx={88}
                          ry={18}
                          fill="url(#miniFloorPool)"
                        />
                      </g>
                    )}

                    <rect
                      x={cx - 18}
                      y={cy - 134}
                      width={36}
                      height={14}
                      rx={5}
                      fill={lightOn > 0.2 ? "#FFD166" : "#4E6B9B"}
                      opacity={0.45 + 0.55 * lightOn}
                    />

                    <g>
                      <circle
                        cx={cx}
                        cy={cy + 6}
                        r={24}
                        fill={lightOn > 0.3 ? "#FFFFFF" : "#9BB8DE"}
                        stroke={
                          person.isSelf
                            ? SPOTLIGHT_COLORS.goldBright
                            : lightOn > 0.3
                              ? "#FFF0A6"
                              : "#5E7CA8"
                        }
                        strokeWidth={person.isSelf ? 3.5 : 2.5}
                      />
                      <circle cx={cx - 7} cy={cy + 5} r={2.8} fill="#1B2E4E" />
                      <circle cx={cx + 7} cy={cy + 5} r={2.8} fill="#1B2E4E" />
                      <path
                        d={`M${cx - 32} ${cy + 82} C${cx - 32} ${cy + 38} ${cx + 32} ${cy + 38} ${cx + 32} ${cy + 82} Z`}
                        fill={lightOn > 0.2 ? person.shirtColor : "#466596"}
                        stroke="#FFFFFF"
                        strokeOpacity={lightOn > 0.2 ? 0.85 : 0.25}
                        strokeWidth={2}
                      />
                      <text
                        x={cx}
                        y={cy + 106}
                        textAnchor="middle"
                        fill={
                          person.isSelf
                            ? SPOTLIGHT_COLORS.goldBright
                            : lightOn > 0.3
                              ? "#FFFFFF"
                              : SPOTLIGHT_COLORS.slateDim
                        }
                        fontFamily={SPOTLIGHT_FONTS.sans}
                        fontSize={18}
                        fontWeight={person.isSelf ? 900 : 700}
                      >
                        {person.label}
                      </text>
                    </g>

                    {lightOn > 0.25 && (!person.isSelf || zoomProgress > 0.65) && (
                      <g opacity={lightOn}>
                        <rect
                          x={cx - 88}
                          y={cy - 86}
                          width={176}
                          height={38}
                          rx={14}
                          fill="rgba(27, 46, 78, 0.94)"
                          stroke={
                            person.isSelf
                              ? SPOTLIGHT_COLORS.goldBright
                              : "rgba(255, 224, 130, 0.78)"
                          }
                          strokeWidth={2}
                        />
                        <text
                          x={cx}
                          y={cy - 60}
                          textAnchor="middle"
                          fill={SPOTLIGHT_COLORS.white}
                          fontFamily={SPOTLIGHT_FONTS.sans}
                          fontSize={18}
                          fontWeight={800}
                        >
                          “{person.thought}”
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Close-up Orbiting Thoughts (only in Phase 4A before zoom-out) */}
          {closeUpThoughtsOpacity > 0.01 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
                opacity: closeUpThoughtsOpacity,
              }}
            >
              {[
                { text: "😰 头发是不是乱了？", top: 155, left: 48 },
                { text: "😳 刚才那句话说错了吗？", top: 245, right: 42 },
                { text: "🫣 衣服油渍太显眼了！", bottom: 180, left: 56 },
              ].map((tag, idx) => (
                <div
                  key={`ctag-${idx}`}
                  style={{
                    position: "absolute",
                    top: tag.top,
                    bottom: tag.bottom,
                    left: tag.left,
                    right: tag.right,
                    padding: "12px 22px",
                    borderRadius: 18,
                    backgroundColor: "rgba(35, 56, 92, 0.94)",
                    border: `2px solid ${SPOTLIGHT_COLORS.coralBright}`,
                    color: SPOTLIGHT_COLORS.white,
                    fontFamily: SPOTLIGHT_FONTS.sans,
                    fontSize: 25,
                    fontWeight: 800,
                    boxShadow: "0 10px 26px rgba(10, 20, 40, 0.4)",
                    translate: `0px ${Math.sin(frame * 0.1 + idx * 2) * 6}px`,
                  }}
                >
                  {tag.text}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ONE Single Calm Takeaway Slot Below the Stage (never duplicates, never rushes!) */}
        <div
          style={{
            width: "100%",
            minHeight: 82,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {frame < 958 ? (
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.5,
              }}
            >
              你总以为自己是
              <span style={{ color: SPOTLIGHT_COLORS.goldBright }}>全场唯一主角</span>
            </div>
          ) : frame < 1296 ? (
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.white,
                textAlign: "center",
                letterSpacing: 1.5,
              }}
            >
              其实，<span style={{ color: SPOTLIGHT_COLORS.goldBright }}>每个人头顶</span>都有一盏灯
            </div>
          ) : (
            <div
              style={{
                width: "100%",
                textAlign: "center",
                padding: "18px 28px",
                borderRadius: 22,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.gold} 0%, ${SPOTLIGHT_COLORS.goldBright} 100%)`,
                color: SPOTLIGHT_COLORS.inkDark,
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 32,
                fontWeight: 900,
                letterSpacing: 1.2,
                boxShadow: "0 10px 36px rgba(255, 209, 102, 0.55)",
                boxSizing: "border-box",
                opacity: climaxBanner,
                scale: `${interpolate(climaxBanner, [0, 1], [0.9, 1])}`,
              }}
            >
              ✨ 每个人都在演主角，没人有空当你的观众
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
