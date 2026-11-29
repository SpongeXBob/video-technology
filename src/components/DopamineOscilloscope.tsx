import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../theme";

export interface SyncEvent {
  frame: number;
  kind: "fixed" | "gray" | "gold";
  decayIndex?: number; // for fixed mode exponential attenuation
  anticipationBoost?: number; // extra boost for climax pre-swipe
}

interface DopamineOscilloscopeProps {
  mode: "fixed" | "variable";
  events: SyncEvent[];
  width: number;
  height: number;
  modeSwitchFrame: number;
  flatlineCalloutStart?: number;
  preSwipeCalloutRange?: [number, number];
}

/**
 * Computes normalized dopamine signal [0..1] at any global frame `t`.
 * - Fixed mode: predictable reward spike AFTER event that rapidly attenuates to flatline.
 * - Variable mode: high-frequency anticipatory spike BEFORE each swipe + huge gold jackpot surge.
 */
function sampleDopamine(t: number, mode: "fixed" | "variable", events: SyncEvent[]): number {
  if (mode === "fixed") {
    let val = 0.08 + 0.015 * Math.sin(t * 0.25);
    for (const ev of events) {
      if (ev.kind !== "fixed") continue;
      const dt = t - ev.frame;
      if (dt >= -4 && dt <= 42) {
        const idx = ev.decayIndex ?? 0;
        const amp = 0.84 * Math.pow(0.56, idx); // rapidly decays: 0.84 -> 0.47 -> 0.26 -> 0.15 -> 0.08 -> 0.04
        const bell =
          dt < 0
            ? Math.exp(-((dt / 2.2) ** 2))
            : Math.exp(-dt / 9.5) * (1 - Math.exp(-dt / 1.8));
        val += amp * bell;
      }
    }
    return Math.min(0.96, Math.max(0.04, val));
  }

  // Variable ratio mode: baseline stays elevated & restless with high-freq anticipation jitter
  const restlessJitter =
    0.26 +
    0.055 * Math.sin(t * 0.95) +
    0.035 * Math.sin(t * 2.15 + 1.1) +
    0.025 * Math.cos(t * 3.4);

  let val = restlessJitter;

  for (const ev of events) {
    if (ev.kind === "fixed") continue;
    const dt = t - ev.frame;
    const boost = ev.anticipationBoost ?? 1.0;

    // 1) PRE-SWIPE ANTICIPATION SPIKE: erupts 16..2 frames BEFORE the swipe lands!
    if (dt >= -22 && dt <= 6) {
      const preCenter = -8;
      const preBell = Math.exp(-(((dt - preCenter) / 6.2) ** 2));
      const hiFreq = 0.72 + 0.28 * Math.sin(t * 2.6);
      val += 0.48 * boost * preBell * hiFreq;
    }

    // 2) OUTCOME RESPONSE: Gold jackpot triggers massive resonant surge; gray still triggers quick re-anticipation
    if (ev.kind === "gold" && dt >= -2 && dt <= 48) {
      const goldBell =
        dt < 0
          ? Math.exp(-((dt / 2.0) ** 2))
          : Math.exp(-dt / 16) * (0.85 + 0.15 * Math.sin(dt * 1.4));
      val += 0.56 * goldBell;
    } else if (ev.kind === "gray" && dt >= 0 && dt <= 22) {
      // Slight dip right after gray reveal, then immediately rebounds for next swipe
      const dip = -0.10 * Math.exp(-(((dt - 6) / 4.0) ** 2));
      val += dip;
    }
  }

  return Math.min(0.98, Math.max(0.08, val));
}

export const DopamineOscilloscope: React.FC<DopamineOscilloscopeProps> = ({
  mode,
  events,
  width,
  height,
  modeSwitchFrame,
  flatlineCalloutStart = 765,
  preSwipeCalloutRange = [1260, 1380],
}) => {
  const frame = useCurrentFrame();

  const windowFrames = 140; // ~4.6 seconds visible scrolling across screen
  const padX = 28;
  const padTop = 76;
  const padBottom = 38;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;

  const isVariable = mode === "variable";
  const primaryStroke = isVariable ? COLORS.neonGreen : COLORS.tealFixed;

  // Check if we're currently peaking on a gold jackpot
  const nearGold = events.some(
    (ev) => ev.kind === "gold" && frame >= ev.frame - 10 && frame <= ev.frame + 28
  );
  // Check if we're in pre-swipe anticipation window
  const inPreSwipe =
    isVariable &&
    events.some(
      (ev) => ev.kind !== "fixed" && frame >= ev.frame - 16 && frame <= ev.frame - 1
    );

  const traceColor = nearGold ? COLORS.goldBright : primaryStroke;

  // Build SVG polyline path across scrolling window [frame - windowFrames, frame]
  const samplesCount = 140;
  const points: string[] = [];
  let headX = padX + plotW;
  let headY = padTop + plotH * 0.8;
  let currentLevel = 0;

  for (let i = 0; i <= samplesCount; i++) {
    const ratio = i / samplesCount;
    const sampleT = frame - windowFrames * (1 - ratio);
    const sampleMode = sampleT < modeSwitchFrame ? "fixed" : "variable";
    const level = sampleDopamine(sampleT, sampleMode, events);
    const x = padX + ratio * plotW;
    const y = padTop + plotH * (1 - level);
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    if (i === samplesCount) {
      headX = x;
      headY = y;
      currentLevel = level;
    }
  }

  const areaPath = `M ${padX},${padTop + plotH} L ${points.join(" L ")} L ${padX + plotW},${padTop + plotH} Z`;
  const linePath = `M ${points.join(" L ")}`;

  // Visible event markers on the oscilloscope timeline
  const visibleMarkers = events.filter(
    (ev) => ev.frame >= frame - windowFrames && ev.frame <= frame
  );

  // Live percentage readout
  const dopaminePct = isVariable
    ? Math.round(90 + currentLevel * 250)
    : Math.round(currentLevel * 100);

  // Callout badges synchronized to narration / music beats
  const flatlineCalloutOpacity =
    !isVariable
      ? interpolate(frame, [flatlineCalloutStart, flatlineCalloutStart + 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.out(Easing.cubic),
        })
      : 0;

  const [preStart, preEnd] = preSwipeCalloutRange;
  const preSwipeCalloutOpacity =
    isVariable && preEnd - preStart >= 32
      ? interpolate(frame, [preStart, preStart + 14, preEnd - 15, preEnd], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        borderRadius: 24,
        backgroundColor: "#0C1829",
        border: `2px solid ${
          nearGold
            ? "rgba(255, 184, 0, 0.75)"
            : isVariable
              ? "rgba(0, 245, 160, 0.45)"
              : "rgba(56, 189, 248, 0.35)"
        }`,
        boxShadow: nearGold
          ? "0 0 42px rgba(255, 184, 0, 0.25), inset 0 0 36px rgba(255, 184, 0, 0.08)"
          : isVariable
            ? "0 0 30px rgba(0, 245, 160, 0.14), inset 0 0 32px rgba(0, 245, 160, 0.05)"
            : "0 12px 32px rgba(0,0,0,0.5), inset 0 0 28px rgba(56, 189, 248, 0.05)",
        overflow: "hidden",
      }}
    >
      {/* Top Bar inside Oscilloscope */}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 24,
          right: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 5,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: isVariable
                ? "rgba(255, 184, 0, 0.16)"
                : "rgba(56, 189, 248, 0.14)",
              border: `1px solid ${isVariable ? COLORS.gold : COLORS.tealFixed}`,
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 700,
              color: isVariable ? COLORS.goldBright : COLORS.tealFixed,
            }}
          >
            {isVariable ? "随机掉大奖 · 变比率强化" : "每次都给糖 · 固定奖赏"}
          </div>
        </div>

        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 24,
            fontWeight: 800,
            color: traceColor,
            textShadow: `0 0 12px ${traceColor}88`,
          }}
        >
          多巴胺 {dopaminePct}%
        </div>
      </div>

      {/* Main SVG Waveform */}
      <svg width={width} height={height} style={{ display: "block" }}>
        <defs>
          <linearGradient id="scopeFillFixed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={COLORS.tealFixed} stopOpacity="0.28" />
            <stop offset="100%" stopColor={COLORS.tealFixed} stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="scopeFillVar" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={nearGold ? COLORS.gold : COLORS.neonGreen}
              stopOpacity="0.34"
            />
            <stop
              offset="100%"
              stopColor={nearGold ? COLORS.gold : COLORS.neonGreen}
              stopOpacity="0.0"
            />
          </linearGradient>
          <filter id="scopeGlow" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal graticule lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((g) => {
          const y = padTop + plotH * g;
          return (
            <line
              key={`h-${g}`}
              x1={padX}
              y1={y}
              x2={padX + plotW}
              y2={y}
              stroke="rgba(148, 163, 184, 0.14)"
              strokeDasharray={g === 0.5 ? "6 6" : "2 6"}
              strokeWidth="1"
            />
          );
        })}

        {/* Vertical event trigger lines scrolling left */}
        {visibleMarkers.map((ev, idx) => {
          const ratio = 1 - (frame - ev.frame) / windowFrames;
          const x = padX + ratio * plotW;
          const isGold = ev.kind === "gold";
          const lineCol = isGold
            ? "rgba(255, 184, 0, 0.65)"
            : ev.kind === "fixed"
              ? "rgba(56, 189, 248, 0.30)"
              : "rgba(148, 163, 184, 0.24)";
          return (
            <g key={`ev-${idx}`}>
              <line
                x1={x}
                y1={padTop}
                x2={x}
                y2={padTop + plotH}
                stroke={lineCol}
                strokeWidth={isGold ? 2 : 1}
                strokeDasharray={isGold ? "none" : "4 4"}
              />
              <text
                x={x}
                y={padTop + plotH + 22}
                textAnchor="middle"
                fill={isGold ? COLORS.goldBright : COLORS.slate}
                fontSize={16}
                fontFamily={FONTS.mono}
                fontWeight={isGold ? 700 : 500}
              >
                {isGold ? "★大奖" : ev.kind === "fixed" ? "+糖" : "上滑"}
              </text>
            </g>
          );
        })}

        {/* Area fill beneath trace */}
        <path
          d={areaPath}
          fill={isVariable ? "url(#scopeFillVar)" : "url(#scopeFillFixed)"}
        />

        {/* Phosphor glowing waveform line */}
        <path
          d={linePath}
          fill="none"
          stroke={traceColor}
          strokeWidth={4.2}
          strokeLinejoin="round"
          strokeLinecap="round"
          filter="url(#scopeGlow)"
        />

        {/* Leading phosphor dot + pulse halo */}
        <circle
          cx={headX}
          cy={headY}
          r={inPreSwipe || nearGold ? 16 : 11}
          fill={traceColor}
          opacity={0.28}
        />
        <circle cx={headX} cy={headY} r={6.5} fill="#FFFFFF" />
        <circle
          cx={headX}
          cy={headY}
          r={9}
          fill="none"
          stroke={traceColor}
          strokeWidth={2.5}
        />
      </svg>

      {/* Fixed Mode Flatline Callout */}
      {flatlineCalloutOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            right: 36,
            bottom: 84,
            opacity: flatlineCalloutOpacity,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: `1.5px solid ${COLORS.tealFixed}`,
            borderRadius: 14,
            padding: "8px 18px",
            fontFamily: FONTS.sans,
            fontSize: 24,
            fontWeight: 700,
            color: COLORS.tealFixed,
            boxShadow: "0 0 20px rgba(56, 189, 248, 0.28)",
          }}
        >
          ↘ 预期完全确定 · 波峰迅速变平
        </div>
      )}

      {/* Variable Mode Pre-Swipe Anticipation Callout */}
      {preSwipeCalloutOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 28,
            top: 82,
            opacity: preSwipeCalloutOpacity,
            backgroundColor: "rgba(255, 184, 0, 0.18)",
            border: `1.5px solid ${COLORS.goldBright}`,
            borderRadius: 14,
            padding: "8px 18px",
            fontFamily: FONTS.sans,
            fontSize: 24,
            fontWeight: 800,
            color: COLORS.goldBright,
            boxShadow: "0 0 24px rgba(255, 184, 0, 0.35)",
          }}
        >
          ⚡ 手指上滑前 · 多巴胺提前高频飙升！
        </div>
      )}
    </div>
  );
};
