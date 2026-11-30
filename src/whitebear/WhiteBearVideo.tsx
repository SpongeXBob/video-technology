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
import { ArcticBackground, ArcticBgMode } from "./components/ArcticBackground";
import { WhiteBearMusicHeader } from "./components/WhiteBearMusicHeader";
import { Scene1PinkElephantTrap } from "./scenes/Scene1PinkElephantTrap";
import { Scene2HarvardExperiment } from "./scenes/Scene2HarvardExperiment";
import { Scene3ReboundMeter } from "./scenes/Scene3ReboundMeter";
import { Scene4DualBrainLoop } from "./scenes/Scene4DualBrainLoop";
import { Scene5AnchorOutro } from "./scenes/Scene5AnchorOutro";
import { WbAccent } from "./theme";

export interface WhiteBearVideoProps {
  showSafeZone?: boolean;
}

const TOTAL_FRAMES = bgmData.totalFrames; // 1560 frames (52.00s @ 30fps)

/**
 * White Bear Effect (Single-Focus Pure-Chinese BGM Edition)
 * Strictly follows AGENTS.md: bright Arctic-Coral theme, zero English, zero step numbers,
 * zero competing bottom cards, tight beat-locked pacing, continuous float animations.
 */
export const WhiteBearVideo: React.FC<WhiteBearVideoProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const bgMode: ArcticBgMode =
    frame < 300
      ? "trap"
      : frame < 512
        ? "harvard"
        : frame < 847
          ? "rebound"
          : frame < 1349
            ? "loop"
            : "outro";

  const headerAccent: WbAccent =
    frame < 177
      ? "pink"
      : frame < 300
        ? "gold"
        : frame < 512
          ? "ice"
          : frame < 592
            ? "ice"
            : frame < 847
              ? "pink"
              : frame < 1212
                ? "ice"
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
      <ArcticBackground mode={bgMode} />

      <WhiteBearMusicHeader accent={headerAccent} />

      {/* Act 1: Pink Elephant Interactive Trap & Polar Bear Reveal (0..300) */}
      {frame < 302 && (
        <AbsoluteFill style={{ opacity: fadeRange(0, 300) }}>
          <Scene1PinkElephantTrap />
        </AbsoluteFill>
      )}

      {/* Act 2: Harvard Classic White Bear Bell Experiment (300..512) */}
      {frame >= 298 && frame < 514 && (
        <AbsoluteFill style={{ opacity: fadeRange(300, 512) }}>
          <Scene2HarvardExperiment />
        </AbsoluteFill>
      )}

      {/* Act 3: Allow vs Suppress Rebound Comparison (512..847) */}
      {frame >= 510 && frame < 849 && (
        <AbsoluteFill style={{ opacity: fadeRange(512, 847) }}>
          <Scene3ReboundMeter />
        </AbsoluteFill>
      )}

      {/* Act 4: Dual Brain Control Loop & Everyday Echoes (847..1349) */}
      {frame >= 845 && frame < 1351 && (
        <AbsoluteFill style={{ opacity: fadeRange(847, 1349) }}>
          <Scene4DualBrainLoop />
        </AbsoluteFill>
      )}

      {/* Act 5: Gentle Cure — Red Car Anchor Outro (1349..1560) */}
      {frame >= 1347 && (
        <AbsoluteFill style={{ opacity: fadeRange(1349, TOTAL_FRAMES) }}>
          <Scene5AnchorOutro />
        </AbsoluteFill>
      )}

      <DouyinSafeArea visible={showSafeZone} />

      {/* ==================== STUDIO AUDIO PREVIEW LAYER ==================== */}
      <Audio src={staticFile("audio/bgm_kaizhi.mp3")} volume={0.76} />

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
      <Sequence from={100} durationInFrames={10}>
        <Audio src={staticFile("sfx_cinema/cinema_tick.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={120} durationInFrames={10}>
        <Audio src={staticFile("sfx_cinema/cinema_tick.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={138} durationInFrames={16}>
        <Audio src={staticFile("whitebear/sfx/playful_pop.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={177} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={201} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={225} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={256} durationInFrames={40}>
        <Audio src={staticFile("whitebear/sfx/calm_chime.wav")} volume={0.60} />
      </Sequence>

      {/* Act 2 SFX: Harvard Desk Bell Rings! */}
      <Sequence from={298} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={354} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.38} />
      </Sequence>
      {[404, 432, 454, 474].map((f, i) => (
        <Sequence key={`wb-bell-${i}`} from={f} durationInFrames={24}>
          <Audio
            src={staticFile("whitebear/sfx/desk_bell.wav")}
            volume={0.42 + i * 0.04}
          />
        </Sequence>
      ))}
      <Sequence from={478} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.52} />
      </Sequence>

      {/* Act 3 SFX: Rebound Comparison */}
      <Sequence from={512} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={592} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={719} durationInFrames={40}>
        <Audio src={staticFile("whitebear/sfx/calm_chime.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={814} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.54} />
      </Sequence>

      {/* Act 4 SFX: Brain Monitor Radar Pings & Relatable Echoes */}
      <Sequence from={847} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.54} />
      </Sequence>
      {[958, 1022, 1094, 1150, 1173].map((f, i) => (
        <Sequence key={`wb-radar-${i}`} from={f} durationInFrames={18}>
          <Audio
            src={staticFile("whitebear/sfx/radar_ping.wav")}
            volume={0.40 + i * 0.03}
          />
        </Sequence>
      ))}
      <Sequence from={1212} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1250} durationInFrames={14}>
        <Audio src={staticFile("whitebear/sfx/playful_pop.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={1282} durationInFrames={14}>
        <Audio src={staticFile("whitebear/sfx/playful_pop.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={1296} durationInFrames={42}>
        <Audio src={staticFile("whitebear/sfx/calm_chime.wav")} volume={0.60} />
      </Sequence>

      {/* Act 5 SFX: Gentle Replacement & Final Stamp */}
      <Sequence from={1347} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={1374} durationInFrames={16}>
        <Audio src={staticFile("whitebear/sfx/playful_pop.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={1404} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={1459} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={1460} durationInFrames={42}>
        <Audio src={staticFile("whitebear/sfx/calm_chime.wav")} volume={0.62} />
      </Sequence>
    </AbsoluteFill>
  );
};
