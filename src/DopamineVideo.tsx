import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import voiceoverData from "./data/voiceover.json";
import { DouyinSafeArea } from "./components/DouyinSafeArea";
import { KineticSubtitles } from "./components/KineticSubtitles";
import { TechBackground } from "./components/TechBackground";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Skinner } from "./scenes/Scene2Skinner";
import {
  FIXED_EVENTS,
  MODE_SWITCH_FRAME,
  Scene3And4Comparison,
  VARIABLE_EVENTS,
} from "./scenes/Scene3And4Comparison";
import { Scene5Outro } from "./scenes/Scene5Outro";
import { VoiceBeat } from "./theme";

export interface DopamineVideoProps {
  showSafeZone?: boolean;
}

const beats = voiceoverData.beats as VoiceBeat[];
const scenes = voiceoverData.scenes;

export const DopamineVideo: React.FC<DopamineVideoProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const bgMode =
    frame < scenes.skinner.startFrame
      ? "neutral"
      : frame < scenes.fixed.startFrame
        ? "skinner"
        : frame < MODE_SWITCH_FRAME
          ? "fixed"
          : frame < scenes.outro.startFrame
            ? "variable"
            : "outro";

  // Smooth scene fade helper so transitions feel crisp & cinematic
  const fadeRange = (start: number, end: number) => {
    const fadeIn =
      start === 0
        ? 1
        : interpolate(frame, [start, start + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
    const fadeOut =
      end >= voiceoverData.totalFrames
        ? 1
        : interpolate(frame, [end - 8, end], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
    return Math.min(fadeIn, fadeOut);
  };

  return (
    <AbsoluteFill>
      {/* Persistent Dark-Tech Oscilloscope Grid & Telemetry HUD */}
      <TechBackground mode={bgMode} />

      {/* Scene 1: Opening Hook (0..246) */}
      {frame < scenes.skinner.startFrame + 2 && (
        <AbsoluteFill style={{ opacity: fadeRange(0, scenes.skinner.startFrame) }}>
          <Scene1Hook />
        </AbsoluteFill>
      )}

      {/* Scene 2: Skinner Box Experiment (246..504) */}
      {frame >= scenes.skinner.startFrame - 2 && frame < scenes.fixed.startFrame + 2 && (
        <AbsoluteFill
          style={{
            opacity: fadeRange(scenes.skinner.startFrame, scenes.fixed.startFrame),
          }}
        >
          <Scene2Skinner />
        </AbsoluteFill>
      )}

      {/* Scene 3 & 4: Continuous Split-Screen Oscilloscope + Phone Wireframe (504..1386) */}
      {frame >= scenes.fixed.startFrame - 2 && frame < scenes.outro.startFrame + 2 && (
        <AbsoluteFill
          style={{
            opacity: fadeRange(scenes.fixed.startFrame, scenes.outro.startFrame),
          }}
        >
          <Scene3And4Comparison />
        </AbsoluteFill>
      )}

      {/* Scene 5: Closing Punchline (1386..1685) */}
      {frame >= scenes.outro.startFrame - 2 && (
        <AbsoluteFill
          style={{
            opacity: fadeRange(scenes.outro.startFrame, voiceoverData.totalFrames),
          }}
        >
          <Scene5Outro />
        </AbsoluteFill>
      )}

      {/* Word-Synchronized Kinetic Subtitles strictly inside Douyin Safe Area */}
      <KineticSubtitles beats={beats} />

      {/* Optional Douyin Safe Zone Overlay (default false for clean export) */}
      <DouyinSafeArea visible={showSafeZone} />

      {/* ==================== AUDIO LAYER ==================== */}

      {/* 1) Subtle Dark-Tech Ambient Bed (kept very low so Xiaoxiao's voice shines) */}
      <Audio src={staticFile("sfx/ambient_bed.wav")} volume={0.14} />

      {/* 2) Xiaoxiao Neural Voiceover Beats placed at exact start frames */}
      {beats.map((beat) => (
        <Sequence
          key={beat.id}
          from={beat.startFrame}
          durationInFrames={beat.durationFrames + 4}
        >
          <Audio src={staticFile(beat.audioFile)} volume={1.0} />
        </Sequence>
      ))}

      {/* 3) Synchronized Micro-SFX Cues */}
      {/* Scene 1: Slot machine reel spin & lock on "老虎机" */}
      <Sequence from={186} durationInFrames={20}>
        <Audio src={staticFile("sfx/slot_lever.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={208} durationInFrames={24}>
        <Audio src={staticFile("sfx/gold_jackpot.wav")} volume={0.22} />
      </Sequence>

      {/* Scene transitions */}
      <Sequence from={244} durationInFrames={16}>
        <Audio src={staticFile("sfx/transition_whoosh.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={502} durationInFrames={16}>
        <Audio src={staticFile("sfx/transition_whoosh.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={838} durationInFrames={16}>
        <Audio src={staticFile("sfx/transition_whoosh.wav")} volume={0.30} />
      </Sequence>
      <Sequence from={1384} durationInFrames={16}>
        <Audio src={staticFile("sfx/transition_whoosh.wav")} volume={0.24} />
      </Sequence>

      {/* Scene 2: Pigeon pecking button */}
      <Sequence from={422} durationInFrames={12}>
        <Audio src={staticFile("sfx/dull_pop.wav")} volume={0.32} />
      </Sequence>

      {/* Scene 3: Fixed reward dull pops (volume attenuates along with dopamine!) */}
      {FIXED_EVENTS.map((ev, i) => (
        <Sequence key={`fx-sfx-${i}`} from={ev.frame} durationInFrames={12}>
          <Audio
            src={staticFile("sfx/dull_pop.wav")}
            volume={Math.max(0.06, 0.28 * Math.pow(0.74, i))}
          />
        </Sequence>
      ))}

      {/* Scene 4: Variable ratio swipes, pre-swipe anticipation pulses & gold jackpots! */}
      {VARIABLE_EVENTS.map((ev, i) => (
        <React.Fragment key={`vr-sfx-${i}`}>
          {/* Pre-swipe anticipation blip */}
          <Sequence from={ev.frame - 12} durationInFrames={10}>
            <Audio
              src={staticFile("sfx/dopamine_pulse.wav")}
              volume={ev.anticipationBoost && ev.anticipationBoost > 1.2 ? 0.24 : 0.13}
            />
          </Sequence>
          {/* Swipe whoosh */}
          <Sequence from={ev.frame - 3} durationInFrames={12}>
            <Audio src={staticFile("sfx/swipe_up.wav")} volume={0.22} />
          </Sequence>
          {/* Gold jackpot shimmer */}
          {ev.kind === "gold" && (
            <Sequence from={ev.frame + 2} durationInFrames={24}>
              <Audio src={staticFile("sfx/gold_jackpot.wav")} volume={0.32} />
            </Sequence>
          )}
        </React.Fragment>
      ))}

      {/* Scene 5: Stamp accent on "赌徒错觉" */}
      <Sequence from={1604} durationInFrames={12}>
        <Audio src={staticFile("sfx/dopamine_pulse.wav")} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
};
