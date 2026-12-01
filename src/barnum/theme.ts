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
 * Luminous Starlight Indigo-Violet & Celestial Gold palette.
 * Bright, dreamy, clean constellation-card feel — distinct from all prior videos.
 */
export const BN_COLORS = {
  // Bright starlight periwinkle-violet gradient (never black or dark green)
  bgTop: "#333475",
  bgMid: "#272961",
  bgBottom: "#202252",

  // Frosted starlight glass cards
  cardBg: "rgba(56, 58, 122, 0.86)",
  cardBgStrong: "rgba(66, 68, 138, 0.92)",
  cardBorder: "rgba(226, 214, 255, 0.34)",

  // Clean subtle starlight grid
  gridMinor: "rgba(222, 210, 255, 0.055)",
  gridMajor: "rgba(222, 210, 255, 0.125)",

  // Signature accents
  gold: "#FFD166",
  goldBright: "#FFF2AA",
  goldSoft: "rgba(255, 209, 102, 0.24)",

  lilac: "#C084FC",
  lilacBright: "#E5C6FF",
  lilacSoft: "rgba(192, 132, 252, 0.24)",

  sky: "#38BDF8",
  skyBright: "#7DD3FC",
  skySoft: "rgba(56, 189, 248, 0.22)",

  coral: "#FF6B93",
  coralBright: "#FFA3BD",
  coralSoft: "rgba(255, 107, 147, 0.24)",

  mint: "#34D399",
  mintBright: "#6EE7B7",
  mintSoft: "rgba(52, 211, 153, 0.22)",

  // High-legibility text
  white: "#FFFFFF",
  lavenderLight: "#F0EBFF",
  lavenderMuted: "#CBC4EA",
  inkDark: "#1B1C42",
} as const;

export const BN_FONTS = {
  sans: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
} as const;

export type BnAccent = "gold" | "lilac" | "sky" | "coral" | "mint";
