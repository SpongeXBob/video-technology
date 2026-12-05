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
 * Luminous Warm Velvet Cinema-Plum & Ticket Gold palette.
 * Rich, airy, high-contrast, distinct from all 5 previous blue/teal/purple episodes.
 */
export const SC_COLORS = {
  // Bright luminous warm cinema plum-rose gradient (never murky black)
  bgTop: "#4E2740",
  bgMid: "#3E1E34",
  bgBottom: "#301729",

  // Frosted rose-plum glass cards
  cardBg: "rgba(88, 44, 72, 0.88)",
  cardBgStrong: "rgba(102, 52, 84, 0.94)",
  cardBorder: "rgba(255, 224, 214, 0.34)",

  // Clean subtle architectural grid
  gridMinor: "rgba(255, 232, 220, 0.055)",
  gridMajor: "rgba(255, 232, 220, 0.125)",

  // Signature accents
  gold: "#FFD166",
  goldBright: "#FFF2AA",
  goldSoft: "rgba(255, 209, 102, 0.24)",

  coral: "#FF6B7A",
  coralBright: "#FFA8B2",
  coralSoft: "rgba(255, 107, 122, 0.24)",

  mint: "#34D399",
  mintBright: "#86F3CA",
  mintSoft: "rgba(52, 211, 153, 0.22)",

  amber: "#FF9F5A",
  amberBright: "#FFD0A8",
  amberSoft: "rgba(255, 159, 90, 0.24)",

  sky: "#60C5FA",
  skyBright: "#A5E0FF",

  // Text
  white: "#FFFFFF",
  creamLight: "#FFF5EE",
  creamMuted: "#E8C8D4",
  inkDark: "#2A1222",
} as const;

export const SC_FONTS = {
  sans: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
} as const;

export type ScAccent = "gold" | "coral" | "mint" | "amber";
