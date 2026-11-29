import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

/**
 * Act 1: Hook & Giant Spotlight Rig (frames 0..300, 0.00s..10.00s)
 * Single-focus design: 100% pure Chinese, zero competing bottom essay card!
 * - f=2..64:   Centered hero question punches in ("衣服沾了块油渍，/ 觉得全地铁都在笑你？")
 * - f=64..82:  Hero glides up into top reminder pill
 * - f=81..175: Centered myth ("所有人都在盯着我") slashed -> "其实，根本没人在意"
 * - f=176..300: Giant theatrical spotlight descends, lights up in 3 beats -> badge "聚 光 灯 效 应" + single steady takeaway line
 */
export const Scene1SpotlightHook: React.FC = () => {
  const frame = useCurrentFrame();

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

  const morphProgress = interpolate(frame, [64, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const heroOpacity = interpolate(frame, [69, 75], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heroScale = interpolate(morphProgress, [0, 1], [1, 0.48]);
  const heroGlideY = interpolate(morphProgress, [0, 1], [0, -340]);

  const pillOpacity = interpolate(frame, [74, 81], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pillScale = interpolate(morphProgress, [0, 1], [1.26, 1]);
  const pillGlideY = interpolate(morphProgress, [0, 1], [80, 0]);

  const mythEnter = interpolate(frame, [79, 93], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.45)),
  });
  const slashProgress = interpolate(frame, [128, 144], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const realitySnap = interpolate(frame, [138, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });
  const mythFadeOut = interpolate(frame, [168, 182], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rigEnter = interpolate(frame, [175, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const beamStep1 = interpolate(frame, [200, 207], [0, 0.36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamStep2 = interpolate(frame, [224, 232], [0, 0.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamStep3 = interpolate(frame, [255, 266], [0, 0.32], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamPower = beamStep1 + beamStep2 + beamStep3;

  const eyesReveal = interpolate(frame, [224, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.4)),
  });

  const badgeReveal = interpolate(frame, [255, 272], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const takeawayReveal = interpolate(frame, [186, 202], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const stainPulse = 0.72 + 0.28 * Math.sin(frame * 0.25);

  const eyePositions = [
    { x: 112, y: 310 },
    { x: 648, y: 300 },
    { x: 88, y: 455 },
    { x: 672, y: 450 },
    { x: 148, y: 585 },
    { x: 616, y: 580 },
  ];

  return (
    <AbsoluteFill>
      {/* Top Pinned Pill after Morph */}
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 24,
          left: SAFE_AREA.left,
          width: SAFE_AREA.width,
          display: "flex",
          justifyContent: "center",
          opacity: pillOpacity,
          scale: `${pillScale}`,
          translate: `0px ${pillGlideY}px`,
          zIndex: 25,
        }}
      >
        <div
          style={{
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: "rgba(255, 209, 102, 0.16)",
            border: `1.5px solid ${SPOTLIGHT_COLORS.gold}88`,
            color: SPOTLIGHT_COLORS.goldBright,
            fontFamily: SPOTLIGHT_FONTS.sans,
            fontSize: 25,
            fontWeight: 800,
            letterSpacing: 1.5,
            boxShadow: "0 6px 24px rgba(255, 209, 102, 0.18)",
          }}
        >
          衣服沾了油渍 · 感觉全地铁都在笑你？
        </div>
      </div>

      {/* Phase 1: Giant Centered Hero Title */}
      {frame < 78 && (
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
            gap: 28,
            opacity: heroOpacity,
            scale: `${heroScale}`,
            translate: `0px ${heroGlideY}px`,
            zIndex: 30,
          }}
        >
          <div
            style={{
              opacity: line1Enter,
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(56, 189, 248, 0.18)",
              border: `1.5px solid ${SPOTLIGHT_COLORS.skyBright}66`,
              color: SPOTLIGHT_COLORS.skyBright,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            心理冷知识
          </div>

          <div
            style={{
              opacity: line1Enter,
              translate: `0px ${interpolate(line1Enter, [0, 1], [32, 0])}px`,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 66,
              fontWeight: 900,
              color: SPOTLIGHT_COLORS.white,
              letterSpacing: 2,
              lineHeight: 1.25,
            }}
          >
            衣服沾了块油渍，
          </div>

          <div
            style={{
              opacity: line2Enter,
              scale: `${interpolate(line2Enter, [0, 1], [0.85, 1])}`,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 68,
              fontWeight: 900,
              color: SPOTLIGHT_COLORS.goldBright,
              letterSpacing: 2,
              lineHeight: 1.25,
              textShadow: "0 0 36px rgba(255, 209, 102, 0.55)",
            }}
          >
            觉得全地铁都在笑你？
          </div>
        </div>
      )}

      {/* Phase 2: Single-Focus Myth Slam + Coral Slash (f=78..184) */}
      {frame >= 78 && frame < 185 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 80,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 140,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 46,
            opacity: mythFadeOut,
          }}
        >
          <div
            style={{
              opacity: mythEnter,
              scale: `${interpolate(mythEnter, [0, 1], [0.82, 1])}`,
              position: "relative",
              padding: "38px 50px",
              borderRadius: 30,
              backgroundColor: SPOTLIGHT_COLORS.cardBgStrong,
              border: `2px solid ${SPOTLIGHT_COLORS.coral}77`,
              boxShadow: "0 18px 46px rgba(10, 20, 42, 0.45)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 22,
                fontWeight: 800,
                color: SPOTLIGHT_COLORS.coralBright,
                letterSpacing: 3,
              }}
            >
              你的大脑警报
            </div>

            <div
              style={{
                position: "relative",
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 66,
                fontWeight: 900,
                color: SPOTLIGHT_COLORS.white,
                letterSpacing: 2,
              }}
            >
              “<span style={{ color: SPOTLIGHT_COLORS.coralBright }}>所有人</span>都在盯着我”
              <div
                style={{
                  position: "absolute",
                  left: -14,
                  top: "52%",
                  height: 10,
                  width: `${slashProgress * 106}%`,
                  borderRadius: 99,
                  background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.coral} 0%, #FFE4EC 100%)`,
                  boxShadow: `0 0 24px ${SPOTLIGHT_COLORS.coral}`,
                  rotate: "-3deg",
                }}
              />
            </div>
          </div>

          <div
            style={{
              opacity: realitySnap,
              scale: `${interpolate(realitySnap, [0, 1], [0.82, 1])}`,
              translate: `0px ${interpolate(realitySnap, [0, 1], [24, 0])}px`,
              padding: "22px 46px",
              borderRadius: 24,
              backgroundColor: "rgba(52, 211, 153, 0.22)",
              border: `2px solid ${SPOTLIGHT_COLORS.mintBright}`,
              color: SPOTLIGHT_COLORS.white,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 50,
              fontWeight: 900,
              letterSpacing: 2,
              boxShadow: "0 0 36px rgba(52, 211, 153, 0.28)",
            }}
          >
            其实，<span style={{ color: SPOTLIGHT_COLORS.mintBright }}>根本没人在意</span>
          </div>
        </div>
      )}

      {/* Phase 3: Giant Theatrical Spotlight Stage (f=174..300) */}
      {frame >= 174 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 100,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            opacity: rigEnter,
            translate: `0px ${interpolate(rigEnter, [0, 1], [-40, 0])}px`,
          }}
        >
          {/* Single Glanceable Headline Right Above the Spotlight */}
          <div
            style={{
              opacity: takeawayReveal,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              color: SPOTLIGHT_COLORS.white,
              letterSpacing: 1.5,
              textAlign: "center",
            }}
          >
            大脑偷偷给你打了
            <span
              style={{
                color: SPOTLIGHT_COLORS.goldBright,
                textShadow: "0 0 24px rgba(255, 209, 102, 0.65)",
              }}
            >
              「聚光灯」
            </span>
          </div>

          <svg
            width={800}
            height={720}
            viewBox="0 0 800 720"
            style={{ overflow: "visible" }}
          >
            <defs>
              <linearGradient id="stageConeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF4BD" stopOpacity={0.86 * beamPower} />
                <stop offset="48%" stopColor="#FFD166" stopOpacity={0.44 * beamPower} />
                <stop offset="100%" stopColor="#FFD166" stopOpacity={0.08 * beamPower} />
              </linearGradient>
              <radialGradient id="floorPoolGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFF0A6" stopOpacity={0.75 * beamPower} />
                <stop offset="55%" stopColor="#FFD166" stopOpacity={0.28 * beamPower} />
                <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Overhead Truss Bar */}
            <rect
              x={180}
              y={14}
              width={440}
              height={12}
              rx={6}
              fill="#5B7BAE"
              opacity={0.72}
            />
            <line x1={260} y1={0} x2={260} y2={18} stroke="#7B9ED4" strokeWidth={4} />
            <line x1={540} y1={0} x2={540} y2={18} stroke="#7B9ED4" strokeWidth={4} />

            {/* Spotlight Cone Beam */}
            <polygon
              points={`362,100 438,100 ${400 + 250 * Math.max(0.45, beamPower)},665 ${400 - 250 * Math.max(0.45, beamPower)},665`}
              fill="url(#stageConeGrad)"
            />

            {/* Spotlight Housing Lamp */}
            <g>
              <rect x={386} y={22} width={28} height={24} rx={6} fill="#7B9ED4" />
              <path
                d="M352 44 L448 44 L462 102 L338 102 Z"
                fill="#304A76"
                stroke="#A5C8FF"
                strokeWidth={3}
              />
              <ellipse
                cx={400}
                cy={102}
                rx={58}
                ry={13}
                fill={beamPower > 0.1 ? "#FFF4BD" : "#4E6B9B"}
                opacity={0.4 + 0.6 * beamPower}
              />
            </g>

            {/* Illuminated Floor Pool */}
            <ellipse
              cx={400}
              cy={665}
              rx={255}
              ry={44}
              fill="url(#floorPoolGrad)"
            />
            <ellipse
              cx={400}
              cy={665}
              rx={210}
              ry={32}
              fill="none"
              stroke={SPOTLIGHT_COLORS.goldBright}
              strokeWidth={2.5}
              opacity={0.45 * beamPower}
              strokeDasharray="10 8"
            />

            {/* Protagonist Silhouette */}
            <g>
              <circle
                cx={400}
                cy={395}
                r={58}
                fill="#FFF4BD"
                opacity={0.22 * beamPower}
              />
              <circle
                cx={400}
                cy={395}
                r={44}
                fill="#E8F1FF"
                stroke={SPOTLIGHT_COLORS.goldBright}
                strokeWidth={beamPower > 0.5 ? 4 : 2}
              />
              <circle cx={386} cy={391} r={4.5} fill="#1E3254" />
              <circle cx={414} cy={391} r={4.5} fill="#1E3254" />
              <path
                d="M390 410 Q400 405 410 410"
                fill="none"
                stroke="#1E3254"
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <path
                d="M432 373 Q438 383 432 389 Q426 383 432 373 Z"
                fill={SPOTLIGHT_COLORS.skyBright}
                opacity={0.9}
              />

              <path
                d="M328 550 C328 471 356 447 400 447 C444 447 472 471 472 550 L462 652 L338 652 Z"
                fill="#D7E7FF"
                stroke="#FFFFFF"
                strokeWidth={3}
              />

              {/* Pulsing tiny oil stain */}
              <circle
                cx={422}
                cy={527}
                r={13 + 3 * stainPulse}
                fill={SPOTLIGHT_COLORS.coral}
                opacity={0.35 * stainPulse}
              />
              <circle cx={422} cy={527} r={9} fill={SPOTLIGHT_COLORS.coral} />
              <line
                x1={434}
                y1={527}
                x2={500}
                y2={509}
                stroke={SPOTLIGHT_COLORS.coralBright}
                strokeWidth={2.5}
                strokeDasharray="4 4"
              />
              <rect
                x={502}
                y={489}
                width={116}
                height={38}
                rx={12}
                fill="rgba(255, 107, 139, 0.25)"
                stroke={SPOTLIGHT_COLORS.coralBright}
                strokeWidth={2}
              />
              <text
                x={560}
                y={515}
                textAnchor="middle"
                fill={SPOTLIGHT_COLORS.white}
                fontFamily={SPOTLIGHT_FONTS.sans}
                fontSize={20}
                fontWeight={800}
              >
                小小油渍
              </text>
            </g>

            {/* Exaggerated Imagined Gaze Eyes */}
            {eyePositions.map((pos, i) => (
              <g
                key={`eye-${i}`}
                opacity={eyesReveal}
                transform={`translate(${pos.x}, ${pos.y - 15})`}
              >
                <ellipse
                  cx={0}
                  cy={0}
                  rx={32}
                  ry={18}
                  fill="rgba(35, 56, 92, 0.92)"
                  stroke={SPOTLIGHT_COLORS.coralBright}
                  strokeWidth={2.5}
                />
                <circle
                  cx={pos.x < 400 ? 7 : -7}
                  cy={0}
                  r={9}
                  fill={SPOTLIGHT_COLORS.coralBright}
                />
                <circle
                  cx={pos.x < 400 ? 9 : -5}
                  cy={-2}
                  r={3.5}
                  fill="#FFFFFF"
                />
              </g>
            ))}
          </svg>

          {/* Golden Spotlight Effect Badge Stamp */}
          <div
            style={{
              opacity: badgeReveal,
              scale: `${interpolate(badgeReveal, [0, 1], [1.3, 1])}`,
              padding: "18px 50px",
              borderRadius: 22,
              background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.gold} 0%, ${SPOTLIGHT_COLORS.goldBright} 100%)`,
              color: SPOTLIGHT_COLORS.inkDark,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: 6,
              boxShadow: "0 10px 38px rgba(255, 209, 102, 0.55)",
            }}
          >
            聚 光 灯 效 应
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
