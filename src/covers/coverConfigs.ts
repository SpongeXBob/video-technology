export type CoverTopicId =
  | "dopamine"
  | "spotlight"
  | "whitebear"
  | "barnum"
  | "doorway"
  | "sunkcost";

export interface CoverConfig {
  id: CoverTopicId;
  outputName: string;
  seriesTag: string;
  titleLine1: string;
  titleLine2: string;
  stampLabel: string;
  subHook: string;
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  auraColor: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
}

export const COVER_CONFIGS: Record<CoverTopicId, CoverConfig> = {
  dopamine: {
    id: "dopamine",
    outputName: "dopamine_cover.png",
    seriesTag: "大脑冷知识",
    titleLine1: "刷手机为什么",
    titleLine2: "根本停不下来？",
    stampLabel: "赌 徒 错 觉",
    subHook: "揭秘大脑里的老虎机",
    bgTop: "#1B3B4B",
    bgMid: "#142D3C",
    bgBottom: "#0F2330",
    auraColor: "rgba(0, 245, 160, 0.24)",
    accent: "#00F5A0",
    accentSoft: "rgba(0, 245, 160, 0.18)",
    accentBorder: "rgba(0, 245, 160, 0.62)",
  },
  spotlight: {
    id: "spotlight",
    outputName: "spotlight_cover.png",
    seriesTag: "心理冷知识",
    titleLine1: "出门出了点糗",
    titleLine2: "全地铁都在笑你？",
    stampLabel: "聚 光 灯 效 应",
    subHook: "其实根本没人在意你",
    bgTop: "#27416B",
    bgMid: "#1E3357",
    bgBottom: "#172845",
    auraColor: "rgba(255, 209, 102, 0.26)",
    accent: "#FFE899",
    accentSoft: "rgba(255, 209, 102, 0.20)",
    accentBorder: "rgba(255, 224, 130, 0.65)",
  },
  whitebear: {
    id: "whitebear",
    outputName: "whitebear_cover.png",
    seriesTag: "心理冷知识",
    titleLine1: "越逼自己别想",
    titleLine2: "脑子越反复放？",
    stampLabel: "白 熊 效 应",
    subHook: "千万别想粉红大象",
    bgTop: "#2A4F7B",
    bgMid: "#214066",
    bgBottom: "#1A3354",
    auraColor: "rgba(255, 117, 151, 0.26)",
    accent: "#FFA3BD",
    accentSoft: "rgba(255, 107, 147, 0.22)",
    accentBorder: "rgba(255, 163, 189, 0.68)",
  },
  barnum: {
    id: "barnum",
    outputName: "barnum_cover.png",
    seriesTag: "心理冷知识",
    titleLine1: "星座测试凭啥",
    titleLine2: "准得这么离谱？",
    stampLabel: "巴 纳 姆 效 应",
    subHook: "全班拿的竟是同一张纸",
    bgTop: "#38397E",
    bgMid: "#2C2E6B",
    bgBottom: "#222458",
    auraColor: "rgba(192, 132, 252, 0.28)",
    accent: "#E5C6FF",
    accentSoft: "rgba(192, 132, 252, 0.22)",
    accentBorder: "rgba(229, 198, 255, 0.65)",
  },
  doorway: {
    id: "doorway",
    outputName: "doorway_cover.png",
    seriesTag: "大脑冷知识",
    titleLine1: "一走进房间",
    titleLine2: "秒忘要干嘛？",
    stampLabel: "门 口 效 应",
    subHook: "那扇门帮你按了清屏键",
    bgTop: "#24576D",
    bgMid: "#1C4659",
    bgBottom: "#153747",
    auraColor: "rgba(255, 159, 67, 0.26)",
    accent: "#FFC885",
    accentSoft: "rgba(255, 159, 67, 0.22)",
    accentBorder: "rgba(255, 200, 133, 0.68)",
  },
  sunkcost: {
    id: "sunkcost",
    outputName: "sunkcost_cover.png",
    seriesTag: "心理冷知识",
    titleLine1: "明知电影超烂",
    titleLine2: "为啥硬撑看完？",
    stampLabel: "沉 没 成 本",
    subHook: "别用未来给过去陪葬",
    bgTop: "#542A44",
    bgMid: "#422036",
    bgBottom: "#321729",
    auraColor: "rgba(255, 107, 122, 0.28)",
    accent: "#FFA8B2",
    accentSoft: "rgba(255, 107, 122, 0.22)",
    accentBorder: "rgba(255, 168, 178, 0.68)",
  },
};

export const ALL_COVER_IDS: CoverTopicId[] = [
  "dopamine",
  "spotlight",
  "whitebear",
  "barnum",
  "doorway",
  "sunkcost",
];
