export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;

// Douyin 9:16 Safe Area boundaries (exact center x = 540px)
export const SAFE_AREA = {
  top: 210,
  bottom: 280,
  left: 140,
  right: 140,
  width: VIDEO_WIDTH - 140 - 140, // 800px
  height: VIDEO_HEIGHT - 210 - 280, // 1430px
} as const;

/**
 * Warm Sunlit Apricot-Amber & Clear Ocean Teal palette.
 * Homey, luminous, fresh, zero dark murky black — unique identity for Doorway Effect.
 */
export const DW_COLORS = {
  // Bright luminous warm ocean-teal gradient
  bgTop: "#235368",
  bgMid: "#1B4457",
  bgBottom: "#153646",

  // Frosted coastal-teal glass cards
  cardBg: "rgba(38, 86, 108, 0.88)",
  cardBgStrong: "rgba(46, 98, 122, 0.94)",
  cardBorder: "rgba(210, 240, 248, 0.34)",

  // Clean subtle architectural grid
  gridMinor: "rgba(205, 242, 248, 0.055)",
  gridMajor: "rgba(205, 242, 248, 0.125)",

  // Signature accents
  amber: "#FF9F43",
  amberBright: "#FFC885",
  amberSoft: "rgba(255, 159, 67, 0.24)",

  gold: "#FFD166",
  goldBright: "#FFF2AA",
  goldSoft: "rgba(255, 209, 102, 0.24)",

  mint: "#2DD4BF",
  mintBright: "#6EE7D8",
  mintSoft: "rgba(45, 212, 191, 0.22)",

  coral: "#FF6B8B",
  coralBright: "#FFA3B8",
  coralSoft: "rgba(255, 107, 139, 0.24)",

  sky: "#38BDF8",
  skyBright: "#7DD3FC",

  // Text
  white: "#FFFFFF",
  mistLight: "#EAF8FB",
  mistMuted: "#BCE0EA",
  inkDark: "#122F3D",
} as const;

export const DW_FONTS = {
  sans: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
} as const;

export type DwAccent = "amber" | "gold" | "mint" | "coral";
