import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const VIDEOS_DIR = path.join(OUT_DIR, "videos");
const FRAMES_DIR = path.join(OUT_DIR, "frames_spotlight");
const FINAL_MP4 = path.join(VIDEOS_DIR, "spotlight_effect.mp4");
fs.mkdirSync(VIDEOS_DIR, { recursive: true });
const BGM_JSON = path.join(ROOT, "src", "data", "bgm_beats.json");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

const bgm = JSON.parse(fs.readFileSync(BGM_JSON, "utf-8"));
const FPS = bgm.fps || 30;
const TOTAL_FRAMES = bgm.totalFrames; // 1560
const TOTAL_SEC = TOTAL_FRAMES / FPS; // 52.00s

function run(cmd, args, label) {
  console.log(`\n==> ${label}`);
  const res = spawnSync(cmd, args, { stdio: "inherit", cwd: ROOT });
  if (res.status !== 0) {
    throw new Error(`${label} failed with exit code ${res.status}`);
  }
}

// 1. Render all 1560 frames at 1x concurrency (zero-flicker on macOS 13 Chrome)
fs.rmSync(FRAMES_DIR, { recursive: true, force: true });
fs.mkdirSync(FRAMES_DIR, { recursive: true });

run(
  NPX_BIN,
  [
    "remotion",
    "render",
    "src/index.ts",
    "SpotlightEffect",
    FRAMES_DIR,
    "--sequence",
    "--image-format=jpeg",
    "--jpeg-quality=92",
    "--muted",
    "--concurrency=1",
  ],
  `Rendering ${TOTAL_FRAMES} video frames for SpotlightEffect (1x concurrency, zero-flicker)`
);

const frameFiles = fs
  .readdirSync(FRAMES_DIR)
  .filter((f) => f.endsWith(".jpeg") || f.endsWith(".jpg"))
  .sort();

if (frameFiles.length === 0) {
  throw new Error(`No rendered frames found in ${FRAMES_DIR}`);
}

// Frame integrity check
const sizes = frameFiles.map((f) => fs.statSync(path.join(FRAMES_DIR, f)).size);
const minSize = Math.min(...sizes);
const maxSize = Math.max(...sizes);
let anomalyCount = 0;
for (let i = 1; i < sizes.length - 1; i++) {
  const neighborAvg = (sizes[i - 1] + sizes[i + 1]) / 2;
  if (sizes[i] < neighborAvg * 0.78) {
    anomalyCount++;
    console.warn(
      `Warning: potential frame drop at ${frameFiles[i]} (${sizes[i]}B vs neighbor avg ${Math.round(neighborAvg)}B)`
    );
  }
}
console.log(
  `Frame integrity check: ${frameFiles.length} frames, min=${minSize}B, max=${maxSize}B, anomalies=${anomalyCount}`
);

const match = frameFiles[0].match(/^(.*?)(\d+)(\.[^.]+)$/);
if (!match) {
  throw new Error(`Unexpected frame filename format: ${frameFiles[0]}`);
}
const [, prefix, digits, ext] = match;
const framePattern = path.join(FRAMES_DIR, `${prefix}%0${digits.length}d${ext}`);
const startNumber = parseInt(digits, 10);

// 2. Build audio mix: ref 《若如初见》 BGM + cinema & spotlight SFX
const audioCues = [];

audioCues.push({
  file: path.join(ROOT, "public", "audio", "bgm_kaizhi.mp3"),
  delayMs: 0,
  volume: 0.76,
});

const addCinemaSfx = (name, frame, volume) => {
  audioCues.push({
    file: path.join(ROOT, "public", "sfx_cinema", name),
    delayMs: Math.round((frame / FPS) * 1000),
    volume,
  });
};

const addSpotlightSfx = (name, frame, volume) => {
  audioCues.push({
    file: path.join(ROOT, "public", "spotlight", "sfx", name),
    delayMs: Math.round((frame / FPS) * 1000),
    volume,
  });
};

// Act 1 SFX
addCinemaSfx("cinema_impact.wav", 1, 0.42);
addCinemaSfx("cinema_pulse.wav", 25, 0.38);
addCinemaSfx("cinema_whoosh.wav", 64, 0.34);
addCinemaSfx("cinema_tick.wav", 80, 0.46);
addCinemaSfx("cinema_slash.wav", 128, 0.54);
addCinemaSfx("cinema_whoosh.wav", 176, 0.40);
addSpotlightSfx("spotlight_on.wav", 200, 0.52);
addSpotlightSfx("spotlight_on.wav", 224, 0.56);
addSpotlightSfx("warm_chime.wav", 256, 0.60);

// Act 2 SFX
addCinemaSfx("cinema_whoosh.wav", 298, 0.38);
addCinemaSfx("cinema_pulse.wav", 320, 0.40);
addCinemaSfx("cinema_pulse.wav", 403, 0.42);
addCinemaSfx("cinema_riser.wav", 478, 0.52);

// Act 3 SFX
addCinemaSfx("cinema_impact.wav", 512, 0.52);
addCinemaSfx("cinema_impact.wav", 592, 0.48);
addSpotlightSfx("warm_chime.wav", 719, 0.54);
addCinemaSfx("cinema_riser.wav", 814, 0.54);

// Act 4 SFX: God-view Zoom-Out + Personal Spotlights Turning On
addCinemaSfx("cinema_impact.wav", 847, 0.54);
addCinemaSfx("cinema_whoosh.wav", 958, 0.44);
[1046, 1094, 1150, 1173, 1202, 1232, 1277].forEach((f, i) => {
  addSpotlightSfx("spotlight_on.wav", f, 0.34 + i * 0.025);
});
addSpotlightSfx("warm_chime.wav", 1300, 0.62);

// Act 5 SFX: Healing Switch-Off & Final Stamp
addCinemaSfx("cinema_whoosh.wav", 1347, 0.40);
addSpotlightSfx("spotlight_off.wav", 1380, 0.58);
addCinemaSfx("cinema_slash.wav", 1404, 0.34);
addCinemaSfx("cinema_impact.wav", 1459, 0.50);
addSpotlightSfx("warm_chime.wav", 1460, 0.62);

// 3. Encode final MP4 with ffmpeg-static
const ffmpegArgs = [
  "-y",
  "-framerate",
  String(FPS),
  "-start_number",
  String(startNumber),
  "-i",
  framePattern,
];

for (const cue of audioCues) {
  ffmpegArgs.push("-i", cue.file);
}

const filterParts = [];
const mixInputs = [];

audioCues.forEach((cue, idx) => {
  const inputIdx = idx + 1;
  const label = `a${idx}`;
  filterParts.push(
    `[${inputIdx}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=${cue.volume.toFixed(
      3
    )},adelay=${cue.delayMs}|${cue.delayMs}[${label}]`
  );
  mixInputs.push(`[${label}]`);
});

filterParts.push(
  `${mixInputs.join("")}amix=inputs=${audioCues.length}:duration=longest:dropout_transition=0:normalize=0,alimiter=limit=0.94,atrim=0:${TOTAL_SEC.toFixed(
    3
  )}[aout]`
);

ffmpegArgs.push(
  "-filter_complex",
  filterParts.join(";"),
  "-map",
  "0:v:0",
  "-map",
  "[aout]",
  "-c:v",
  "libx264",
  "-preset",
  "medium",
  "-crf",
  "18",
  "-pix_fmt",
  "yuv420p",
  "-movflags",
  "+faststart",
  "-c:a",
  "aac",
  "-b:a",
  "256k",
  "-ar",
  "48000",
  "-t",
  TOTAL_SEC.toFixed(3),
  FINAL_MP4
);

if (!ffmpegPath) {
  throw new Error("ffmpeg-static binary path not found");
}

run(
  ffmpegPath,
  ffmpegArgs,
  "Encoding final H.264 MP4 + mixing 《若如初见》 BGM & spotlight SFX"
);

fs.rmSync(FRAMES_DIR, { recursive: true, force: true });

const stats = fs.statSync(FINAL_MP4);
console.log(
  `\nSUCCESS! Spotlight Effect video saved to ${FINAL_MP4} (${(stats.size / (1024 * 1024)).toFixed(2)} MB, ${TOTAL_SEC.toFixed(2)}s)`
);
