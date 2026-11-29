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
 * Luminous Twilight Indigo & Warm Stage Amber palette.
 * Deliberately brighter, cleaner, and airier than deep-black/dark-green themes,
 * while retaining crisp contrast for golden spotlight cones and white typography.
 */
export const SPOTLIGHT_COLORS = {
  // Brighter luminous twilight-blue canvas (never near-black, zero murky green)
  bgTop: "#243B61",
  bgMid: "#1B2E4E",
  bgBottom: "#162540",

  // Elevated frosted twilight-blue cards
  cardBg: "rgba(35, 56, 92, 0.88)",
  cardBgStrong: "rgba(42, 67, 108, 0.94)",
  cardBgSoft: "rgba(50, 79, 125, 0.52)",
  cardBorder: "rgba(186, 214, 255, 0.28)",

  // Clean subtle ice-blue editorial grid
  gridMinor: "rgba(165, 208, 255, 0.055)",
  gridMajor: "rgba(165, 208, 255, 0.125)",

  // Signature accents
  gold: "#FFD166",
  goldBright: "#FFF0A6",
  goldWarm: "#FBBF24",
  goldGlow: "rgba(255, 209, 102, 0.36)",

  sky: "#38BDF8",
  skyBright: "#7DD3FC",
  skySoft: "rgba(56, 189, 248, 0.22)",

  coral: "#FF6B8B",
  coralBright: "#FF8FA8",
  coralSoft: "rgba(255, 107, 139, 0.24)",

  mint: "#34D399",
  mintBright: "#6EE7B7",
  mintSoft: "rgba(52, 211, 153, 0.22)",

  // High-legibility text tones
  white: "#FFFFFF",
  iceLight: "#E6F0FF",
  iceMuted: "#B8CCE8",
  slateDim: "#89A4C7",
  inkDark: "#14233C",
} as const;

export const SPOTLIGHT_FONTS = {
  sans: '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", monospace',
} as const;
