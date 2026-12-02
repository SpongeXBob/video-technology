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
  DoorwayBackground,
  DoorwayBgMode,
} from "./components/DoorwayBackground";
import { DoorwayMusicHeader } from "./components/DoorwayMusicHeader";
import { Scene1DoorwayHook } from "./scenes/Scene1DoorwayHook";
import { Scene2DoorExperiment } from "./scenes/Scene2DoorExperiment";
import { Scene3ForgetComparison } from "./scenes/Scene3ForgetComparison";
import { Scene4BrainFolders } from "./scenes/Scene4BrainFolders";
import { Scene5WalkBackOutro } from "./scenes/Scene5WalkBackOutro";
import { DwAccent } from "./theme";

export interface DoorwayVideoProps {
  showSafeZone?: boolean;
}

const TOTAL_FRAMES = bgmData.totalFrames; // 1560 frames (52.00s @ 30fps)

export const DoorwayVideo: React.FC<DoorwayVideoProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const bgMode: DoorwayBgMode =
    frame < 300
      ? "hook"
      : frame < 512
        ? "exp"
        : frame < 847
          ? "compare"
          : frame < 1349
            ? "folder"
            : "outro";

  const headerAccent: DwAccent =
    frame < 177
      ? "amber"
      : frame < 300
        ? "gold"
        : frame < 512
          ? "mint"
          : frame < 592
            ? "mint"
            : frame < 847
              ? "coral"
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
      <DoorwayBackground mode={bgMode} />

      <DoorwayMusicHeader accent={headerAccent} />

      {/* Act 1: Walk Through Doorway & Blank Mind (0..300) */}
      {frame < 302 && (
        <AbsoluteFill style={{ opacity: fadeRange(0, 300) }}>
          <Scene1DoorwayHook />
        </AbsoluteFill>
      )}

      {/* Act 2: Notre Dame Equal-Distance Doorway Experiment (300..512) */}
      {frame >= 298 && frame < 514 && (
        <AbsoluteFill style={{ opacity: fadeRange(300, 512) }}>
          <Scene2DoorExperiment />
        </AbsoluteFill>
      )}

      {/* Act 3: Same Room vs Crossed Doorway Comparison (512..847) */}
      {frame >= 510 && frame < 849 && (
        <AbsoluteFill style={{ opacity: fadeRange(512, 847) }}>
          <Scene3ForgetComparison />
        </AbsoluteFill>
      )}

      {/* Act 4: Brain Auto-Folder Mechanism & Invisible Daily Doors (847..1349) */}
      {frame >= 845 && frame < 1351 && (
        <AbsoluteFill style={{ opacity: fadeRange(847, 1349) }}>
          <Scene4BrainFolders />
        </AbsoluteFill>
      )}

      {/* Act 5: Practical Hack — Walk Back Into Original Room (1349..1560) */}
      {frame >= 1347 && (
        <AbsoluteFill style={{ opacity: fadeRange(1349, TOTAL_FRAMES) }}>
          <Scene5WalkBackOutro />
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
      <Sequence from={120} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/door_pass.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={126} durationInFrames={18}>
        <Audio src={staticFile("doorway/sfx/memory_wipe.wav")} volume={0.60} />
      </Sequence>
      <Sequence from={177} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={201} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/door_pass.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={256} durationInFrames={40}>
        <Audio src={staticFile("doorway/sfx/eureka_chime.wav")} volume={0.60} />
      </Sequence>

      {/* Act 2 SFX */}
      <Sequence from={298} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={354} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={414} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/door_pass.wav")} volume={0.48} />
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
      <Sequence from={719} durationInFrames={40}>
        <Audio src={staticFile("doorway/sfx/eureka_chime.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={814} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.54} />
      </Sequence>

      {/* Act 4 SFX: Folder Archive & Invisible Doors */}
      <Sequence from={847} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={958} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/folder_click.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={1046} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/folder_click.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={1192} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1212} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/memory_wipe.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={1244} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/memory_wipe.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={1276} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/memory_wipe.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={1296} durationInFrames={42}>
        <Audio src={staticFile("doorway/sfx/eureka_chime.wav")} volume={0.62} />
      </Sequence>

      {/* Act 5 SFX: Walk Back & Remember! */}
      <Sequence from={1347} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={1376} durationInFrames={16}>
        <Audio src={staticFile("doorway/sfx/door_pass.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={1388} durationInFrames={36}>
        <Audio src={staticFile("doorway/sfx/eureka_chime.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={1404} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={1459} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={1460} durationInFrames={42}>
        <Audio src={staticFile("doorway/sfx/eureka_chime.wav")} volume={0.62} />
      </Sequence>
    </AbsoluteFill>
  );
};
