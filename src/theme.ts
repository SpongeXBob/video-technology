export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;

// Douyin 9:16 Safe Area boundaries:
// - top 210px: clears iPhone Dynamic Island / Notch + Douyin top navigation bar
// - bottom 280px: clears Douyin caption, music bar & bottom navigation
// - left 140px & right 140px: symmetric true-center (x=540px) AND clears Douyin right action rail!
export const SAFE_AREA = {
  top: 210,
  bottom: 280,
  left: 140,
  right: 140,
  width: VIDEO_WIDTH - 140 - 140, // 800px (exact center at x=540px)
  height: VIDEO_HEIGHT - 210 - 280, // 1430px
} as const;

export const COLORS = {
  bg: "#05080F",
  bgCard: "#0C1220",
  bgElevated: "#111A2E",
  gridMinor: "rgba(0, 245, 160, 0.045)",
  gridMajor: "rgba(0, 245, 160, 0.095)",
  neonGreen: "#00F5A0",
  neonGreenDim: "rgba(0, 245, 160, 0.25)",
  tealFixed: "#38BDF8",
  gold: "#FFB800",
  goldBright: "#FFE27A",
  goldDim: "rgba(255, 184, 0, 0.22)",
  coral: "#FF4D6D",
  slateLight: "#CBD5E1",
  slate: "#94A3B8",
  slateMuted: "#475569",
  slateDark: "#1E293B",
  white: "#F8FAFC",
} as const;

export const FONTS = {
  sans: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
} as const;

export interface WordTimestamp {
  text: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
}

export interface VoiceBeat {
  id: string;
  scene: string;
  text: string;
  highlights: string[];
  audioFile: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  words: WordTimestamp[];
}
