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
 * Bright Nordic Glacier Sky + Playful Coral Pink + Pure Polar Snow palette.
 * Airy, luminous, zero murky black, distinct visual identity for White Bear Effect.
 */
export const WB_COLORS = {
  // Bright clear glacial sky-blue canvas
  bgTop: "#284A73",
  bgMid: "#203D61",
  bgBottom: "#1A3252",

  // Frosted ice-glass cards
  cardBg: "rgba(44, 78, 120, 0.86)",
  cardBgStrong: "rgba(52, 90, 136, 0.92)",
  cardBorder: "rgba(214, 236, 255, 0.34)",

  // Clean subtle ice grid
  gridMinor: "rgba(205, 232, 255, 0.055)",
  gridMajor: "rgba(205, 232, 255, 0.125)",

  // Signature accents
  pink: "#FF6B93",
  pinkBright: "#FFA3BD",
  pinkSoft: "rgba(255, 107, 147, 0.24)",

  ice: "#38BDF8",
  iceBright: "#7DD3FC",
  iceSoft: "rgba(56, 189, 248, 0.22)",

  gold: "#FFD166",
  goldBright: "#FFF1A8",
  goldSoft: "rgba(255, 209, 102, 0.24)",

  mint: "#34D399",
  mintBright: "#6EE7B7",
  mintSoft: "rgba(52, 211, 153, 0.22)",

  coralRed: "#FF5C77",

  // Text
  white: "#FFFFFF",
  snowLight: "#EDF6FF",
  snowMuted: "#C2D9F2",
  inkDark: "#142742",
} as const;

export const WB_FONTS = {
  sans: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
} as const;

export type WbAccent = "pink" | "ice" | "gold" | "mint";
