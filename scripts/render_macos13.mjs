import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const FRAMES_DIR = path.join(OUT_DIR, "frames");
const FINAL_MP4 = path.join(OUT_DIR, "dopamine_slot_machine.mp4");
const VOICEOVER_JSON = path.join(ROOT, "src", "data", "voiceover.json");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

const voiceover = JSON.parse(fs.readFileSync(VOICEOVER_JSON, "utf-8"));
const FPS = voiceover.fps || 30;
const TOTAL_FRAMES = voiceover.totalFrames;
const TOTAL_SEC = TOTAL_FRAMES / FPS;

function run(cmd, args, label) {
  console.log(`\n==> ${label}`);
  const res = spawnSync(cmd, args, { stdio: "inherit", cwd: ROOT });
  if (res.status !== 0) {
    throw new Error(`${label} failed with exit code ${res.status}`);
  }
}

// 1. Render JPEG frame sequence using Remotion + local Chrome (bypasses macOS 15 compositor binary)
fs.rmSync(FRAMES_DIR, { recursive: true, force: true });
fs.mkdirSync(FRAMES_DIR, { recursive: true });

run(
  NPX_BIN,
  [
    "remotion",
    "render",
    "src/index.ts",
    "DopamineSlotMachine",
    FRAMES_DIR,
    "--sequence",
    "--image-format=jpeg",
    "--jpeg-quality=92",
    "--muted",
    "--concurrency=1",
  ],
  `Rendering ${TOTAL_FRAMES} video frames via Remotion + Chrome (1x foreground tab, zero-flicker)`
);

// Detect frame filename pattern (e.g. element-0000.jpeg)
const frameFiles = fs
  .readdirSync(FRAMES_DIR)
  .filter((f) => f.endsWith(".jpeg") || f.endsWith(".jpg"))
  .sort();

if (frameFiles.length === 0) {
  throw new Error(`No rendered frames found in ${FRAMES_DIR}`);
}
console.log(`Rendered ${frameFiles.length} frames (first: ${frameFiles[0]}, last: ${frameFiles[frameFiles.length - 1]})`);

// Sanity check for any abnormally small (dropped/occluded) frames
const sizes = frameFiles.map((f) => fs.statSync(path.join(FRAMES_DIR, f)).size);
const minSize = Math.min(...sizes);
const maxSize = Math.max(...sizes);
let anomalyCount = 0;
for (let i = 1; i < sizes.length - 1; i++) {
  const neighborAvg = (sizes[i - 1] + sizes[i + 1]) / 2;
  if (sizes[i] < neighborAvg * 0.78) {
    anomalyCount++;
    console.warn(`Warning: potential frame drop at ${frameFiles[i]} (${sizes[i]}B vs neighbor avg ${Math.round(neighborAvg)}B)`);
  }
}
console.log(`Frame integrity check: ${frameFiles.length} frames, min=${minSize}B, max=${maxSize}B, anomalies=${anomalyCount}`);

// Determine printf pattern from first frame filename (e.g. element-0000.jpeg -> element-%04d.jpeg)
const match = frameFiles[0].match(/^(.*?)(\d+)(\.[^.]+)$/);
if (!match) {
  throw new Error(`Unexpected frame filename format: ${frameFiles[0]}`);
}
const [, prefix, digits, ext] = match;
const framePattern = path.join(FRAMES_DIR, `${prefix}%0${digits.length}d${ext}`);
const startNumber = parseInt(digits, 10);

// 2. Build sample-accurate audio cue list matching src/DopamineVideo.tsx
const audioCues = [];

// Ambient background bed
audioCues.push({
  file: path.join(ROOT, "public", "sfx", "ambient_bed.wav"),
  delayMs: 0,
  volume: 0.14,
});

// Xiaoxiao voiceover beats
for (const beat of voiceover.beats) {
  audioCues.push({
    file: path.join(ROOT, "public", beat.audioFile),
    delayMs: Math.round((beat.startFrame / FPS) * 1000),
    volume: 1.0,
  });
}

// Micro-SFX synchronized to exact keyframes
const addSfx = (name, frame, volume) => {
  audioCues.push({
    file: path.join(ROOT, "public", "sfx", name),
    delayMs: Math.round((frame / FPS) * 1000),
    volume,
  });
};

// Scene 1: Slot machine reel spin & lock
addSfx("slot_lever.wav", 186, 0.34);
addSfx("gold_jackpot.wav", 208, 0.22);

// Scene transitions
addSfx("transition_whoosh.wav", 244, 0.24);
addSfx("transition_whoosh.wav", 502, 0.24);
addSfx("transition_whoosh.wav", 838, 0.30);
addSfx("transition_whoosh.wav", 1384, 0.24);

// Scene 2: Pigeon pecking button
addSfx("dull_pop.wav", 422, 0.32);

// Scene 3: Fixed reward attenuating dull pops
const fixedFrames = [536, 586, 636, 686, 736, 786];
fixedFrames.forEach((f, i) => {
  addSfx("dull_pop.wav", f, Math.max(0.06, 0.28 * Math.pow(0.74, i)));
});

// Scene 4: Variable ratio swipes, pre-swipe anticipation pulses & gold jackpots
const varEvents = [
  { frame: 897, kind: "gold", boost: 1.05 },
  { frame: 1018, kind: "gray", boost: 0.9 },
  { frame: 1052, kind: "gray", boost: 0.95 },
  { frame: 1084, kind: "gray", boost: 1.05 },
  { frame: 1121, kind: "gold", boost: 1.2 },
  { frame: 1208, kind: "gray", boost: 1.1 },
  { frame: 1248, kind: "gray", boost: 1.15 },
  { frame: 1288, kind: "gray", boost: 1.38 },
  { frame: 1340, kind: "gold", boost: 1.45 },
];

for (const ev of varEvents) {
  addSfx("dopamine_pulse.wav", ev.frame - 12, ev.boost > 1.2 ? 0.24 : 0.13);
  addSfx("swipe_up.wav", ev.frame - 3, 0.22);
  if (ev.kind === "gold") {
    addSfx("gold_jackpot.wav", ev.frame + 2, 0.32);
  }
}

// Scene 5: Stamp accent on "赌徒错觉"
addSfx("dopamine_pulse.wav", 1604, 0.32);

// 3. Encode final MP4 with ffmpeg-static (1080x1920, 30fps, H.264 yuv420p + AAC 192k)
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
  const inputIdx = idx + 1; // 0 is video frames
  const label = `a${idx}`;
  filterParts.push(
    `[${inputIdx}:a]aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo,volume=${cue.volume.toFixed(
      3
    )},adelay=${cue.delayMs}|${cue.delayMs}[${label}]`
  );
  mixInputs.push(`[${label}]`);
});

filterParts.push(
  `${mixInputs.join("")}amix=inputs=${audioCues.length}:duration=longest:dropout_transition=0:normalize=0,alimiter=limit=0.95,atrim=0:${TOTAL_SEC.toFixed(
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
  "192k",
  "-ar",
  "48000",
  "-t",
  TOTAL_SEC.toFixed(3),
  FINAL_MP4
);

if (!ffmpegPath) {
  throw new Error("ffmpeg-static binary path not found");
}

run(ffmpegPath, ffmpegArgs, "Encoding final H.264 MP4 + mixing voiceover & SFX");

// Clean up temporary frame directory
fs.rmSync(FRAMES_DIR, { recursive: true, force: true });

const stats = fs.statSync(FINAL_MP4);
console.log(
  `\nSUCCESS! Final video saved to ${FINAL_MP4} (${(stats.size / (1024 * 1024)).toFixed(2)} MB, ${TOTAL_SEC.toFixed(2)}s)`
);
