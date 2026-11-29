import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import bgmData from "../data/bgm_beats.json";
import { DouyinSafeArea } from "../components/DouyinSafeArea";
import {
  SpotlightBackground,
  SpotlightBgMode,
} from "./components/SpotlightBackground";
import { SpotlightAccent } from "./components/SpotlightEditorialCard";
import { SpotlightMusicHeader } from "./components/SpotlightMusicHeader";
import { Scene1SpotlightHook } from "./scenes/Scene1SpotlightHook";
import { Scene2TshirtExperiment } from "./scenes/Scene2TshirtExperiment";
import { Scene3PerceptionVsReality } from "./scenes/Scene3PerceptionVsReality";
import { Scene4GodViewZoomOut } from "./scenes/Scene4GodViewZoomOut";
import { Scene5HealingOutro } from "./scenes/Scene5HealingOutro";

export interface SpotlightVideoProps {
  showSafeZone?: boolean;
}

const TOTAL_FRAMES = bgmData.totalFrames; // 1560 frames (52.00s @ 30fps)

/**
 * Spotlight Effect (v2 — Single-Focus Pure-Chinese Edition)
 * Zero competing bottom essay cards, zero storyboard step numbers, zero English labels.
 * Every act presents ONE unified focal point so viewers enjoy animations effortlessly without pausing.
 */
export const SpotlightVideo: React.FC<SpotlightVideoProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const bgMode: SpotlightBgMode =
    frame < 300
      ? "hook"
      : frame < 512
        ? "experiment"
        : frame < 847
          ? "compare"
          : frame < 1349
            ? "godview"
            : "outro";

  const headerAccent: SpotlightAccent =
    frame < 176
      ? "coral"
      : frame < 300
        ? "gold"
        : frame < 512
          ? "sky"
          : frame < 663
            ? "coral"
            : frame < 847
              ? "mint"
              : frame < 1349
                ? "gold"
                : "mint";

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
      <SpotlightBackground mode={bgMode} />

      <SpotlightMusicHeader accent={headerAccent} />

      {/* Act 1: Hook & Giant Spotlight Rig (0..300) */}
      {frame < 302 && (
        <AbsoluteFill style={{ opacity: fadeRange(0, 300) }}>
          <Scene1SpotlightHook />
        </AbsoluteFill>
      )}

      {/* Act 2: Cornell T-Shirt Experiment (300..512) */}
      {frame >= 298 && frame < 514 && (
        <AbsoluteFill style={{ opacity: fadeRange(300, 512) }}>
          <Scene2TshirtExperiment />
        </AbsoluteFill>
      )}

      {/* Act 3: 50% vs 23% Comparison (512..847) */}
      {frame >= 510 && frame < 849 && (
        <AbsoluteFill style={{ opacity: fadeRange(512, 847) }}>
          <Scene3PerceptionVsReality />
        </AbsoluteFill>
      )}

      {/* Act 4: God-View Zoom Out (847..1349) */}
      {frame >= 845 && frame < 1351 && (
        <AbsoluteFill style={{ opacity: fadeRange(847, 1349) }}>
          <Scene4GodViewZoomOut />
        </AbsoluteFill>
      )}

      {/* Act 5: Healing Outro (1349..1560) */}
      {frame >= 1347 && (
        <AbsoluteFill style={{ opacity: fadeRange(1349, TOTAL_FRAMES) }}>
          <Scene5HealingOutro />
        </AbsoluteFill>
      )}

      <DouyinSafeArea visible={showSafeZone} />

      {/* ==================== STUDIO AUDIO PREVIEW LAYER ==================== */}
      <Audio src={staticFile("audio/bgm_kaizhi.mp3")} volume={0.78} />

      {/* Act 1 SFX */}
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
        <Audio src={staticFile("sfx_cinema/cinema_tick.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={128} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.54} />
      </Sequence>
      <Sequence from={176} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={200} durationInFrames={22}>
        <Audio src={staticFile("spotlight/sfx/spotlight_on.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={224} durationInFrames={22}>
        <Audio src={staticFile("spotlight/sfx/spotlight_on.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={256} durationInFrames={40}>
        <Audio src={staticFile("spotlight/sfx/warm_chime.wav")} volume={0.60} />
      </Sequence>

      {/* Act 2 SFX */}
      <Sequence from={298} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={320} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={403} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={478} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.52} />
      </Sequence>

      {/* Act 3 SFX */}
      <Sequence from={512} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={592} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={719} durationInFrames={40}>
        <Audio src={staticFile("spotlight/sfx/warm_chime.wav")} volume={0.54} />
      </Sequence>
      <Sequence from={814} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.54} />
      </Sequence>

      {/* Act 4 SFX: God-view Zoom-Out + Personal Spotlights Turning On */}
      <Sequence from={847} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.54} />
      </Sequence>
      <Sequence from={958} durationInFrames={20}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.44} />
      </Sequence>
      {[1046, 1094, 1150, 1173, 1202, 1232, 1277].map((f, i) => (
        <Sequence key={`sl-on-${i}`} from={f} durationInFrames={20}>
          <Audio
            src={staticFile("spotlight/sfx/spotlight_on.wav")}
            volume={0.34 + i * 0.025}
          />
        </Sequence>
      ))}
      <Sequence from={1300} durationInFrames={42}>
        <Audio src={staticFile("spotlight/sfx/warm_chime.wav")} volume={0.62} />
      </Sequence>

      {/* Act 5 SFX: Healing Switch-Off & Final Stamp */}
      <Sequence from={1347} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={1380} durationInFrames={20}>
        <Audio src={staticFile("spotlight/sfx/spotlight_off.wav")} volume={0.58} />
      </Sequence>
      <Sequence from={1404} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={1459} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={1460} durationInFrames={42}>
        <Audio src={staticFile("spotlight/sfx/warm_chime.wav")} volume={0.62} />
      </Sequence>
    </AbsoluteFill>
  );
};
