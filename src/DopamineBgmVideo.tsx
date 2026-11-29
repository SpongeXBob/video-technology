import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import bgmData from "./data/bgm_beats.json";
import { DouyinSafeArea } from "./components/DouyinSafeArea";
import { MusicReactiveHeader } from "./components/MusicReactiveHeader";
import { TechBackground } from "./components/TechBackground";
import { BgmScene1Hook } from "./scenes/BgmScene1Hook";
import { BgmScene2Skinner } from "./scenes/BgmScene2Skinner";
import {
  BGM_FIXED_EVENTS,
  BGM_MODE_SWITCH,
  BGM_SPLIT_END,
  BGM_SPLIT_START,
  BGM_VARIABLE_EVENTS,
  BgmScene3And4Comparison,
} from "./scenes/BgmScene3And4Comparison";
import { BgmScene5Outro } from "./scenes/BgmScene5Outro";

export interface DopamineBgmVideoProps {
  showSafeZone?: boolean;
}

const TOTAL_FRAMES = bgmData.totalFrames; // 1560 frames (52.00s @ 30fps)

export const DopamineBgmVideo: React.FC<DopamineBgmVideoProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const bgMode =
    frame < 300
      ? "neutral"
      : frame < BGM_SPLIT_START
        ? "skinner"
        : frame < BGM_MODE_SWITCH
          ? "fixed"
          : frame < BGM_SPLIT_END
            ? "variable"
            : "outro";

  const eqAccent =
    bgMode === "variable" || bgMode === "outro"
      ? "gold"
      : bgMode === "fixed"
        ? "teal"
        : "green";

  const fadeRange = (start: number, end: number) => {
    const fadeIn =
      start === 0
        ? 1
        : interpolate(frame, [start, start + 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
    const fadeOut =
      end >= TOTAL_FRAMES
        ? 1
        : interpolate(frame, [end - 6, end], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
    return Math.min(fadeIn, fadeOut);
  };

  return (
    <AbsoluteFill>
      <TechBackground mode={bgMode} />

      {/* Minimal Centered Music-Reactive Equalizer Ribbon */}
      <MusicReactiveHeader accent={eqAccent} />

      {/* Act 1: Hook (0..300) */}
      {frame < 302 && (
        <AbsoluteFill style={{ opacity: fadeRange(0, 300) }}>
          <BgmScene1Hook />
        </AbsoluteFill>
      )}

      {/* Act 2: Skinner Box (300..512) */}
      {frame >= 298 && frame < BGM_SPLIT_START + 2 && (
        <AbsoluteFill style={{ opacity: fadeRange(300, BGM_SPLIT_START) }}>
          <BgmScene2Skinner />
        </AbsoluteFill>
      )}

      {/* Act 3 & 4: Continuous Split-Screen Comparison (512..1349) */}
      {frame >= BGM_SPLIT_START - 2 && frame < BGM_SPLIT_END + 2 && (
        <AbsoluteFill
          style={{ opacity: fadeRange(BGM_SPLIT_START, BGM_SPLIT_END) }}
        >
          <BgmScene3And4Comparison />
        </AbsoluteFill>
      )}

      {/* Act 5: Golden Outro (1349..1560) */}
      {frame >= BGM_SPLIT_END - 2 && (
        <AbsoluteFill style={{ opacity: fadeRange(BGM_SPLIT_END, TOTAL_FRAMES) }}>
          <BgmScene5Outro />
        </AbsoluteFill>
      )}

      <DouyinSafeArea visible={showSafeZone} />

      {/* ==================== STUDIO AUDIO PREVIEW LAYER ==================== */}
      <Audio src={staticFile("audio/bgm_kaizhi.mp3")} volume={0.78} />

      {/* Act 1 Cinema SFX */}
      <Sequence from={1} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={25} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={64} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={80} durationInFrames={10}>
        <Audio src={staticFile("sfx_cinema/cinema_tick.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={128} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.55} />
      </Sequence>
      <Sequence from={176} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={201} durationInFrames={10}>
        <Audio src={staticFile("sfx_cinema/cinema_tick.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={225} durationInFrames={10}>
        <Audio src={staticFile("sfx_cinema/cinema_tick.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={256} durationInFrames={40}>
        <Audio src={staticFile("sfx_cinema/cinema_gold_chord.wav")} volume={0.58} />
      </Sequence>

      {/* Act 2 Cinema SFX */}
      <Sequence from={298} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={403} durationInFrames={10}>
        <Audio src={staticFile("sfx_cinema/cinema_tick.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={439} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={478} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.52} />
      </Sequence>

      {/* Act 3 Fixed Drop + Attenuating Ticks + Riser into Act 4 */}
      <Sequence from={BGM_SPLIT_START} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      {BGM_FIXED_EVENTS.map((ev, i) => (
        <Sequence key={`bfx-${i}`} from={ev.frame} durationInFrames={10}>
          <Audio
            src={staticFile("sfx_cinema/cinema_tick.wav")}
            volume={Math.max(0.10, 0.42 * Math.pow(0.76, i))}
          />
        </Sequence>
      ))}
      <Sequence from={814} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.56} />
      </Sequence>

      {/* Act 4 Variable Climax: Impact + Swipes + Pre-Swipe Sonar + Gold Shimmer Chords */}
      <Sequence from={BGM_MODE_SWITCH} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.58} />
      </Sequence>
      {BGM_VARIABLE_EVENTS.map((ev, i) => (
        <React.Fragment key={`bvr-${i}`}>
          {ev.anticipationBoost && ev.anticipationBoost >= 1.25 && (
            <Sequence from={ev.frame - 12} durationInFrames={16}>
              <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.40} />
            </Sequence>
          )}
          <Sequence from={ev.frame - 3} durationInFrames={12}>
            <Audio src={staticFile("sfx_cinema/cinema_swipe.wav")} volume={0.42} />
          </Sequence>
          {ev.kind === "gold" && (
            <Sequence from={ev.frame} durationInFrames={40}>
              <Audio src={staticFile("sfx_cinema/cinema_gold_chord.wav")} volume={0.56} />
            </Sequence>
          )}
        </React.Fragment>
      ))}

      {/* Act 5 Outro Resolution */}
      <Sequence from={BGM_SPLIT_END - 2} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1404} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={1459} durationInFrames={40}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.54} />
      </Sequence>
      <Sequence from={1460} durationInFrames={42}>
        <Audio src={staticFile("sfx_cinema/cinema_gold_chord.wav")} volume={0.60} />
      </Sequence>
    </AbsoluteFill>
  );
};
