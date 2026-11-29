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
import {
  SpotlightAccent,
  SpotlightEditorialBeat,
  SpotlightEditorialCard,
} from "./components/SpotlightEditorialCard";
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

const EDITORIAL_BEATS: SpotlightEditorialBeat[] = [
  {
    id: "s01",
    startFrame: 80,
    endFrame: 175,
    eyebrow: "01 · 社恐日常",
    headline: "你以为「全宇宙」都在看你",
    highlight: "「全宇宙」",
    subline: "出了一点小糗，感觉瞬间社死现场",
    accent: "coral",
  },
  {
    id: "s02",
    startFrame: 176,
    endFrame: 298,
    eyebrow: "01 · 心理机制",
    headline: "大脑自动给你打了「聚光灯」",
    highlight: "「聚光灯」",
    subline: "心理学把这种错觉，叫做聚光灯效应",
    accent: "gold",
  },
  {
    id: "s03",
    startFrame: 300,
    endFrame: 403,
    eyebrow: "02 · 康奈尔大学实验",
    headline: "穿上「尴尬 T 恤」走进满员教室",
    highlight: "「尴尬 T 恤」",
    subline: "心理学家吉洛维奇，测出了惊人的认知落差",
    accent: "sky",
  },
  {
    id: "s04",
    startFrame: 404,
    endFrame: 510,
    eyebrow: "02 · 灵魂拷问",
    headline: "你猜，有多少同学注意到了？",
    highlight: "多少同学",
    subline: "接下来，看「主观感觉」与「残酷真相」的对比 →",
    accent: "gold",
  },
  {
    id: "s05",
    startFrame: 512,
    endFrame: 662,
    eyebrow: "03 · 主观错觉",
    headline: "受试者以为「50%」的人在笑他",
    highlight: "「50%」",
    subline: "那种如芒在背的尴尬感，真实得令人窒息",
    accent: "coral",
  },
  {
    id: "s06",
    startFrame: 663,
    endFrame: 845,
    eyebrow: "03 · 真实数据",
    headline: "实际注意到的，不到「23%」",
    highlight: "「23%」",
    subline: "你大脑把别人的关注度，凭空放大了整整两倍",
    accent: "mint",
  },
  {
    id: "s07",
    startFrame: 847,
    endFrame: 957,
    eyebrow: "04 · 底层原因",
    headline: "你永远是自己世界的「唯一主角」",
    highlight: "「唯一主角」",
    subline: "大脑以自我为坐标，误以为别人也拿着同款剧本",
    accent: "gold",
  },
  {
    id: "s08",
    startFrame: 958,
    endFrame: 1149,
    eyebrow: "04 · 上帝视角",
    headline: "镜头拉远：每个人头顶都有「一盏灯」",
    highlight: "「一盏灯」",
    subline: "你担心衣服沾了油，旁边的人正焦虑自己发型乱了",
    accent: "gold",
  },
  {
    id: "s09",
    startFrame: 1150,
    endFrame: 1347,
    eyebrow: "04 · 治愈真相",
    headline: "所有人都在忙着「在意自己」",
    highlight: "「在意自己」",
    subline: "根本没有那么多观众，在台下拿放大镜审视你",
    accent: "mint",
  },
  {
    id: "s10",
    startFrame: 1349,
    endFrame: 1558,
    eyebrow: "05 · 终极治愈",
    headline: "放过自己，你远比想象中「自由」",
    highlight: "「自由」",
    subline: "认清聚光灯效应，把内耗的电量留给真正重要的事",
    accent: "gold",
  },
];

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

      <SpotlightEditorialCard beats={EDITORIAL_BEATS} />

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
      <Sequence from={663} durationInFrames={36}>
        <Audio src={staticFile("sfx_cinema/cinema_impact.wav")} volume={0.48} />
      </Sequence>
      <Sequence from={790} durationInFrames={40}>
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
