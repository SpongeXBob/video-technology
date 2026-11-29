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
import {
  EditorialBeat,
  EditorialCaptionCard,
} from "./components/EditorialCaptionCard";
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

// Ultra-compact, high-impact editorial cards crafted specifically for pure-BGM viewing (no voiceover)
const EDITORIAL_BEATS: EditorialBeat[] = [
  {
    id: "e01",
    startFrame: 80,
    endFrame: 175,
    eyebrow: "01 · 认知反转",
    headline: "刷不停，根本不是意志力差",
    highlight: "意志力差",
    subline: "这不是自律问题，而是多巴胺机制被劫持",
    accent: "green",
  },
  {
    id: "e02",
    startFrame: 176,
    endFrame: 298,
    eyebrow: "01 · 核心隐喻",
    headline: "你的大脑，被装进了「老虎机」",
    highlight: "「老虎机」",
    subline: "每一次上滑，都在拉动一次未知奖池",
    accent: "gold",
  },
  {
    id: "e03",
    startFrame: 300,
    endFrame: 403,
    eyebrow: "02 · 斯金纳箱实验",
    headline: "两只鸽子 · 两种奖励规则",
    highlight: "两种奖励规则",
    subline: "啄下同一个按钮，为什么命运完全不同？",
    accent: "green",
  },
  {
    id: "e04",
    startFrame: 404,
    endFrame: 510,
    eyebrow: "02 · 关键对照",
    headline: "A 组每次给糖 · B 组随机大奖",
    highlight: "随机大奖",
    subline: "接下来，看大脑示波器的剧烈反差 →",
    accent: "gold",
  },
  {
    id: "e05",
    startFrame: 512,
    endFrame: 662,
    eyebrow: "03 · 固定奖赏（每次给糖）",
    headline: "100% 可预测 → 新鲜感秒退",
    highlight: "100% 可预测",
    subline: "每次结果都一样，大脑很快就感到无聊",
    accent: "teal",
  },
  {
    id: "e06",
    startFrame: 663,
    endFrame: 845,
    eyebrow: "03 · 示波器真相",
    headline: "每次都给糖，波峰会迅速变平",
    highlight: "迅速变平",
    subline: "确定性奖励，无法维持持续的多巴胺分泌",
    accent: "teal",
  },
  {
    id: "e07",
    startFrame: 847,
    endFrame: 957,
    eyebrow: "04 · 变比率强化",
    headline: "随机掉大奖，才是成瘾开关",
    highlight: "随机掉大奖",
    subline: "不确定性，让神经系统瞬间进入高能状态",
    accent: "gold",
  },
  {
    id: "e08",
    startFrame: 958,
    endFrame: 1149,
    eyebrow: "04 · 深夜信息流",
    headline: "80% 灰色日常 + 随机金色爆款",
    highlight: "金色爆款",
    subline: "划过几条平淡视频，突然撞上一次高刺激奖励",
    accent: "gold",
  },
  {
    id: "e09",
    startFrame: 1150,
    endFrame: 1347,
    eyebrow: "04 · 反常识真相",
    headline: "手指「上滑前 1 秒」波峰就已飙升",
    highlight: "「上滑前 1 秒」",
    subline: "多巴胺不是看到大奖才分泌，而是为期待而狂飙！",
    accent: "gold",
  },
  {
    id: "e10",
    startFrame: 1349,
    endFrame: 1558,
    eyebrow: "05 · 终极洞察",
    headline: "困住你的，是下一次滑动的未知",
    highlight: "下一次滑动的未知",
    subline: "认清「赌徒错觉」，才能把手指从屏幕里救回来",
    accent: "gold",
  },
];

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

      {/* Compact High-Impact Editorial Typography Cards */}
      <EditorialCaptionCard beats={EDITORIAL_BEATS} />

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
