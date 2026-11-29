import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { SAFE_AREA, SPOTLIGHT_COLORS, SPOTLIGHT_FONTS } from "../theme";

/**
 * Act 1: Hook & Giant Spotlight Rig (frames 0..300, 0.00s..10.00s)
 * Beat-locked to 《若如初见》:
 * - f=2   (0.05s): Hero line 1 "衣服沾了块油渍，" punches in
 * - f=26  (0.85s): Hero line 2 "觉得全地铁都在笑你？" punches in
 * - f=64..82:      Hero glides up & shrinks into luminous top pill
 * - f=81  (2.71s): Myth card "所有人都在盯着我" slams in
 * - f=129 (4.31s): Coral blade slashes "所有人" + reality tag snaps in
 * - f=177 (5.90s): Theatrical Spotlight Rig descends into stage
 * - f=201 (6.70s): Lamp flickers on (stage 1)
 * - f=225 (7.49s): Lamp widens + orbiting gaze icons pop in
 * - f=257 (8.56s): Full radiant golden spotlight cone + badge "聚光灯效应"
 */
export const Scene1SpotlightHook: React.FC = () => {
  const frame = useCurrentFrame();

  // Opening Hero Lines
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

  // Morph Hero -> Top Pill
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
  const pillScale = interpolate(morphProgress, [0, 1], [1.28, 1]);
  const pillGlideY = interpolate(morphProgress, [0, 1], [80, 0]);

  // Phase 2: Myth + Slash
  const mythEnter = interpolate(frame, [79, 93], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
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

  // Phase 3: Giant Stage Spotlight Rig
  const rigEnter = interpolate(frame, [175, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // 3-step light power-up synced to f=201, f=225, f=257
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

  const stainPulse = 0.72 + 0.28 * Math.sin(frame * 0.25);

  const eyePositions = [
    { x: 112, y: 310, rot: "12deg" },
    { x: 648, y: 300, rot: "-14deg" },
    { x: 88, y: 455, rot: "4deg" },
    { x: 672, y: 450, rot: "-6deg" },
    { x: 148, y: 585, rot: "-12deg" },
    { x: 616, y: 580, rot: "14deg" },
  ];

  return (
    <AbsoluteFill>
      {/* Top Pinned Pill after Morph */}
      <div
        style={{
          position: "absolute",
          top: SAFE_AREA.top + 20,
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
            fontSize: 24,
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
            top: SAFE_AREA.top + 40,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: SAFE_AREA.height - 200,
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
          {/* Decorative mini spotlight emblem */}
          <div
            style={{
              opacity: line1Enter,
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(56, 189, 248, 0.18)",
              border: `1.5px solid ${SPOTLIGHT_COLORS.skyBright}66`,
              color: SPOTLIGHT_COLORS.skyBright,
              fontFamily: SPOTLIGHT_FONTS.mono,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: 3,
            }}
          >
            PSYCHOLOGY · 心理冷知识
          </div>

          <div
            style={{
              opacity: line1Enter,
              translate: `0px ${interpolate(line1Enter, [0, 1], [32, 0])}px`,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 64,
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
              fontSize: 66,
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

      {/* Phase 2: Myth Slam + Coral Slash (f=78..184) */}
      {frame >= 78 && frame < 185 && (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top + 110,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: 820,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 42,
            opacity: mythFadeOut,
          }}
        >
          {/* Floating Nervous Thought Bubble */}
          <div
            style={{
              opacity: mythEnter,
              scale: `${interpolate(mythEnter, [0, 1], [0.82, 1])}`,
              position: "relative",
              padding: "34px 48px",
              borderRadius: 30,
              backgroundColor: SPOTLIGHT_COLORS.cardBgStrong,
              border: `2px solid ${SPOTLIGHT_COLORS.coral}77`,
              boxShadow: "0 18px 46px rgba(10, 20, 42, 0.45)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                fontFamily: SPOTLIGHT_FONTS.mono,
                fontSize: 20,
                fontWeight: 800,
                color: SPOTLIGHT_COLORS.coralBright,
                letterSpacing: 3,
              }}
            >
              INNER ANXIETY · 大脑警报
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
              {/* Coral Slash Blade */}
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

          {/* Reality Reversal Snap */}
          <div
            style={{
              opacity: realitySnap,
              scale: `${interpolate(realitySnap, [0, 1], [0.82, 1])}`,
              translate: `0px ${interpolate(realitySnap, [0, 1], [24, 0])}px`,
              padding: "20px 44px",
              borderRadius: 24,
              backgroundColor: "rgba(52, 211, 153, 0.20)",
              border: `2px solid ${SPOTLIGHT_COLORS.mintBright}`,
              color: SPOTLIGHT_COLORS.white,
              fontFamily: SPOTLIGHT_FONTS.sans,
              fontSize: 48,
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
            top: SAFE_AREA.top + 88,
            left: SAFE_AREA.left,
            width: SAFE_AREA.width,
            height: 920,
            opacity: rigEnter,
            translate: `0px ${interpolate(rigEnter, [0, 1], [-45, 0])}px`,
          }}
        >
          <svg
            width={800}
            height={820}
            viewBox="0 0 800 820"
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
              y={16}
              width={440}
              height={12}
              rx={6}
              fill="#5B7BAE"
              opacity={0.7}
            />
            <line x1={260} y1={0} x2={260} y2={20} stroke="#7B9ED4" strokeWidth={4} />
            <line x1={540} y1={0} x2={540} y2={20} stroke="#7B9ED4" strokeWidth={4} />

            {/* Spotlight Cone Beam */}
            <polygon
              points={`362,102 438,102 ${400 + 250 * Math.max(0.45, beamPower)},685 ${400 - 250 * Math.max(0.45, beamPower)},685`}
              fill="url(#stageConeGrad)"
            />

            {/* Spotlight Housing Lamp */}
            <g>
              <rect x={386} y={24} width={28} height={24} rx={6} fill="#7B9ED4" />
              <path
                d="M352 46 L448 46 L462 104 L338 104 Z"
                fill="#304A76"
                stroke="#A5C8FF"
                strokeWidth={3}
              />
              {/* Lamp Lens Glow */}
              <ellipse
                cx={400}
                cy={104}
                rx={58}
                ry={13}
                fill={beamPower > 0.1 ? "#FFF4BD" : "#4E6B9B"}
                opacity={0.4 + 0.6 * beamPower}
              />
            </g>

            {/* Illuminated Floor Pool */}
            <ellipse
              cx={400}
              cy={685}
              rx={255}
              ry={44}
              fill="url(#floorPoolGrad)"
            />
            <ellipse
              cx={400}
              cy={685}
              rx={210}
              ry={32}
              fill="none"
              stroke={SPOTLIGHT_COLORS.goldBright}
              strokeWidth={2.5}
              opacity={0.45 * beamPower}
              strokeDasharray="10 8"
            />

            {/* Protagonist Silhouette in Center of Spotlight */}
            <g>
              {/* Soft rim halo */}
              <circle
                cx={400}
                cy={410}
                r={58}
                fill="#FFF4BD"
                opacity={0.22 * beamPower}
              />
              {/* Head */}
              <circle
                cx={400}
                cy={410}
                r={44}
                fill="#E8F1FF"
                stroke={SPOTLIGHT_COLORS.goldBright}
                strokeWidth={beamPower > 0.5 ? 4 : 2}
              />
              {/* Sweating / nervous minimalist eyes */}
              <circle cx={386} cy={406} r={4.5} fill="#1E3254" />
              <circle cx={414} cy={406} r={4.5} fill="#1E3254" />
              <path
                d="M390 425 Q400 420 410 425"
                fill="none"
                stroke="#1E3254"
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              {/* Cute sweat drop */}
              <path
                d="M432 388 Q438 398 432 404 Q426 398 432 388 Z"
                fill={SPOTLIGHT_COLORS.skyBright}
                opacity={0.9}
              />

              {/* Torso / Shirt */}
              <path
                d="M328 565 C328 486 356 462 400 462 C444 462 472 486 472 565 L462 672 L338 672 Z"
                fill="#D7E7FF"
                stroke="#FFFFFF"
                strokeWidth={3}
              />

              {/* Tiny pulsing coral oil stain on shirt! */}
              <circle
                cx={422}
                cy={542}
                r={13 + 3 * stainPulse}
                fill={SPOTLIGHT_COLORS.coral}
                opacity={0.35 * stainPulse}
              />
              <circle
                cx={422}
                cy={542}
                r={9}
                fill={SPOTLIGHT_COLORS.coral}
              />
              {/* Callout pointer to stain */}
              <line
                x1={434}
                y1={542}
                x2={500}
                y2={524}
                stroke={SPOTLIGHT_COLORS.coralBright}
                strokeWidth={2.5}
                strokeDasharray="4 4"
              />
              <rect
                x={502}
                y={504}
                width={116}
                height={38}
                rx={12}
                fill="rgba(255, 107, 139, 0.25)"
                stroke={SPOTLIGHT_COLORS.coralBright}
                strokeWidth={2}
              />
              <text
                x={560}
                y={530}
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
                transform={`translate(${pos.x}, ${pos.y})`}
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
              position: "absolute",
              left: 0,
              right: 0,
              top: 726,
              display: "flex",
              justifyContent: "center",
              opacity: badgeReveal,
              scale: `${interpolate(badgeReveal, [0, 1], [1.3, 1])}`,
            }}
          >
            <div
              style={{
                padding: "16px 42px",
                borderRadius: 20,
                background: `linear-gradient(90deg, ${SPOTLIGHT_COLORS.gold} 0%, ${SPOTLIGHT_COLORS.goldBright} 100%)`,
                color: SPOTLIGHT_COLORS.inkDark,
                fontFamily: SPOTLIGHT_FONTS.sans,
                fontSize: 40,
                fontWeight: 900,
                letterSpacing: 5,
                boxShadow: "0 10px 38px rgba(255, 209, 102, 0.55)",
              }}
            >
              聚 光 灯 效 应
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
