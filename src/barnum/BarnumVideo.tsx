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
import { BarnumMusicHeader } from "./components/BarnumMusicHeader";
import {
  StarlightBackground,
  StarlightBgMode,
} from "./components/StarlightBackground";
import { Scene1HookCard } from "./scenes/Scene1HookCard";
import { Scene2ClassRating } from "./scenes/Scene2ClassRating";
import { Scene3SamePaperReveal } from "./scenes/Scene3SamePaperReveal";
import { Scene4TrickDecoded } from "./scenes/Scene4TrickDecoded";
import { Scene5BeYourselfOutro } from "./scenes/Scene5BeYourselfOutro";
import { BnAccent } from "./theme";

export interface BarnumVideoProps {
  showSafeZone?: boolean;
}

const TOTAL_FRAMES = bgmData.totalFrames; // 1560 frames (52.00s @ 30fps)

/**
 * Barnum Effect (Plainspoken Single-Focus Pure-Chinese BGM Edition)
 * Strictly follows AGENTS.md: bright Starlight Violet-Gold palette, zero English,
 * zero step numbers, zero competing bottom cards, tight pacing, continuous float bars.
 */
export const BarnumVideo: React.FC<BarnumVideoProps> = ({
  showSafeZone = false,
}) => {
  const frame = useCurrentFrame();

  const bgMode: StarlightBgMode =
    frame < 300
      ? "hook"
      : frame < 512
        ? "class"
        : frame < 847
          ? "stack"
          : frame < 1349
            ? "decode"
            : "outro";

  const headerAccent: BnAccent =
    frame < 177
      ? "lilac"
      : frame < 300
        ? "gold"
        : frame < 512
          ? "gold"
          : frame < 847
            ? "coral"
            : frame < 1192
              ? "sky"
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
      <StarlightBackground mode={bgMode} />

      <BarnumMusicHeader accent={headerAccent} />

      {/* Act 1: Interactive Hook Card & 90% Twist (0..300) */}
      {frame < 302 && (
        <AbsoluteFill style={{ opacity: fadeRange(0, 300) }}>
          <Scene1HookCard />
        </AbsoluteFill>
      )}

      {/* Act 2: Classroom 4.3 / 5 Star Rating Experiment (300..512) */}
      {frame >= 298 && frame < 514 && (
        <AbsoluteFill style={{ opacity: fadeRange(300, 512) }}>
          <Scene2ClassRating />
        </AbsoluteFill>
      )}

      {/* Act 3: 6 Reports Merge Into ONE Identical Paper (512..847) */}
      {frame >= 510 && frame < 849 && (
        <AbsoluteFill style={{ opacity: fadeRange(512, 847) }}>
          <Scene3SamePaperReveal />
        </AbsoluteFill>
      )}

      {/* Act 4: Plainspoken 3-Trick Decode & Self-Fill-In Demo (847..1349) */}
      {frame >= 845 && frame < 1351 && (
        <AbsoluteFill style={{ opacity: fadeRange(847, 1349) }}>
          <Scene4TrickDecoded />
        </AbsoluteFill>
      )}

      {/* Act 5: Warm Grounded Outro — Peel Generic Label (1349..1560) */}
      {frame >= 1347 && (
        <AbsoluteFill style={{ opacity: fadeRange(1349, TOTAL_FRAMES) }}>
          <Scene5BeYourselfOutro />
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
      <Sequence from={84} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/star_twinkle.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={108} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/star_twinkle.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={132} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/star_twinkle.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={177} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={256} durationInFrames={40}>
        <Audio src={staticFile("barnum/sfx/celestial_chime.wav")} volume={0.60} />
      </Sequence>

      {/* Act 2 SFX: Star Twinkles Lighting Up */}
      <Sequence from={298} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.38} />
      </Sequence>
      <Sequence from={354} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.38} />
      </Sequence>
      {[384, 400, 416, 432, 448].map((f, i) => (
        <Sequence key={`bn-star-${i}`} from={f} durationInFrames={16}>
          <Audio
            src={staticFile("barnum/sfx/star_twinkle.wav")}
            volume={0.38 + i * 0.03}
          />
        </Sequence>
      ))}
      <Sequence from={478} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.52} />
      </Sequence>

      {/* Act 3 SFX: 6 Cards Stack Into 1 + Giant Stamp Hit! */}
      <Sequence from={512} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.50} />
      </Sequence>
      <Sequence from={592} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/card_stack.wav")} volume={0.62} />
      </Sequence>
      <Sequence from={661} durationInFrames={20}>
        <Audio src={staticFile("barnum/sfx/stamp_hit.wav")} volume={0.66} />
      </Sequence>
      <Sequence from={719} durationInFrames={40}>
        <Audio src={staticFile("barnum/sfx/celestial_chime.wav")} volume={0.56} />
      </Sequence>
      <Sequence from={814} durationInFrames={35}>
        <Audio src={staticFile("sfx_cinema/cinema_riser.wav")} volume={0.54} />
      </Sequence>

      {/* Act 4 SFX: 3-Step Decode + Self-Fill-In Climax */}
      <Sequence from={847} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={958} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1068} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_pulse.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={1192} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1212} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/star_twinkle.wav")} volume={0.42} />
      </Sequence>
      <Sequence from={1244} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/star_twinkle.wav")} volume={0.44} />
      </Sequence>
      <Sequence from={1276} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/star_twinkle.wav")} volume={0.46} />
      </Sequence>
      <Sequence from={1296} durationInFrames={42}>
        <Audio src={staticFile("barnum/sfx/celestial_chime.wav")} volume={0.62} />
      </Sequence>

      {/* Act 5 SFX: Peel Label & Final Golden Stamp */}
      <Sequence from={1347} durationInFrames={18}>
        <Audio src={staticFile("sfx_cinema/cinema_whoosh.wav")} volume={0.40} />
      </Sequence>
      <Sequence from={1374} durationInFrames={16}>
        <Audio src={staticFile("barnum/sfx/card_stack.wav")} volume={0.52} />
      </Sequence>
      <Sequence from={1404} durationInFrames={16}>
        <Audio src={staticFile("sfx_cinema/cinema_slash.wav")} volume={0.34} />
      </Sequence>
      <Sequence from={1459} durationInFrames={20}>
        <Audio src={staticFile("barnum/sfx/stamp_hit.wav")} volume={0.54} />
      </Sequence>
      <Sequence from={1460} durationInFrames={42}>
        <Audio src={staticFile("barnum/sfx/celestial_chime.wav")} volume={0.62} />
      </Sequence>
    </AbsoluteFill>
  );
};
