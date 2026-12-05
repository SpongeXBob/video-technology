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
  SunkCostBackground,
  SunkCostBgMode,
} from "./components/SunkCostBackground";
import { SunkCostMusicHeader } from "./components/SunkCostMusicHeader";
import { Scene1CinemaHook } from "./scenes/Scene1CinemaHook";
import { Scene2SkiExperiment } from "./scenes/Scene2SkiExperiment";
import { Scene3LogicComparison } from "./scenes/Scene3LogicComparison";
import { Scene4LossAversionScale } from "./scenes/Scene4LossAversionScale";
import { Scene5SnipBreakout } from "./scenes/Scene5SnipBreakout";
import { ScAccent } from "./theme";

export interface SunkCostVideoProps {
  showSafeZone?: boolean;
}

const TOTAL_FRAMES = bgmData.totalFrames; // 1560 frames (52.00s @ 30fps)

export const SunkCostVideo: React.FC<SunkCostVideoProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const bgMode: SunkCostBgMode =
    frame < 300
      ? "hook"
      : frame < 512
        ? "exp"
        : frame < 847
          ? "compare"
          : frame < 1349
            ? "scale"
            : "outro";

  const headerAccent: ScAccent =
    frame < 177
      ? "coral"
      : frame < 300
        ? "gold"
        : frame < 512
          ? "gold"
          : frame < 592
            ? "coral"
            : frame < 847
              ? "mint"
              : frame < 1192
                ? "amber"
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
      <SunkCostBackground mode={bgMode} />

      <SunkCostMusicHeader accent={headerAccent} />

      {/* Act 1: Bad Movie Hook & 45-Yuan Chain Pull-Back (0..300) */}
      {frame < 302 && (
        <AbsoluteFill style={{ opacity: fadeRange(0, 300) }}>
          <Scene1CinemaHook />
        </AbsoluteFill>
      )}

      {/* Act 2: Classic Two Ski Tickets Experiment (300..512) */}
      {frame >= 298 && frame < 514 && (
        <AbsoluteFill style={{ opacity: fadeRange(300, 512) }}>
          <Scene2SkiExperiment />
        </AbsoluteFill>
      )}

      {/* Act 3: Majority Intuition vs Rational Ledger Comparison (512..847) */}
      {frame >= 510 && frame < 849 && (
        <AbsoluteFill style={{ opacity: fadeRange(512, 847) }}>
          <Scene3LogicComparison />
        </AbsoluteFill>
      )}

      {/* Act 4: Loss Aversion Scale & Everyday Traps (847..1349) */}
      {frame >= 845 && frame < 1351 && (
        <AbsoluteFill style={{ opacity: fadeRange(847, 1349) }}>
          <Scene4LossAversionScale />
        </AbsoluteFill>
      )}

      {/* Act 5: Golden Scissors Breakout & Final Stamp (1349..1560) */}
      {frame >= 1347 && (
        <AbsoluteFill style={{ opacity: fadeRange(1349, TOTAL_FRAMES) }}>
          <Scene5SnipBreakout />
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
      <Sequence from={120} durationInFrames={20}>
        <Audio src={staticFile("sunkcost/sfx/chain_clank.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={177} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={200} durationInFrames={20}>
        <Audio src={staticFile("sunkcost/sfx/coin_sink.wav")} volume={0.54} />
      </Sequence>
      <Sequence from={256} durationInFrames={40}>
        <Audio src={staticFile("sunkcost/sfx/clarity_chime.wav")} volume={0.60} />
      </Sequence>

      {/* Act 2 SFX */}
      <Sequence from={298} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={354} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={388} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={478} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.52} />
      </Sequence>

      {/* Act 3 SFX */}
      <Sequence from={512} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={592} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={606} durationInFrames={20}>
        <Audio src={staticFile("sunkcost/sfx/coin_sink.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={719} durationInFrames={40}>
        <Audio src={staticFile("sunkcost/sfx/clarity_chime.wav")} volume={0.58} />
      </Sequence>
      <Sequence from={814} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.54} />
      </Sequence>

      {/* Act 4 SFX: Scale Drop & Daily Traps */}
      <Sequence from={847} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={958} durationInFrames={20}>
        <Audio src={staticFile("sunkcost/sfx/chain_clank.wav")} volume={0.60} />
      </Sequence>
      <Sequence from={1046} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={1192} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1208} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1242} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={1274} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={1296} durationInFrames={42}>
        <Audio src={staticFile("sunkcost/sfx/clarity_chime.wav")} volume={0.62} />
      </Sequence>

      {/* Act 5 SFX: Scissors Snip & Final Stamp */}
      <Sequence from={1347} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={1376} durationInFrames={20}>
        <Audio src={staticFile("sunkcost/sfx/snip_free.wav")} volume={0.64} />
      </Sequence>
      <Sequence from={1408} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={1459} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={1460} durationInFrames={42}>
        <Audio src={staticFile("sunkcost/sfx/clarity_chime.wav")} volume={0.62} />
      </Sequence>
    </AbsoluteFill>
  );
};
