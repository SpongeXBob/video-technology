import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out", "preview_spotlight");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

fs.mkdirSync(OUT_DIR, { recursive: true });

const frames = [
  { f: 40, name: "01_hook_title.jpg" },
  { f: 270, name: "02_spotlight_rig.jpg" },
  { f: 455, name: "03_tshirt_experiment.jpg" },
  { f: 798, name: "04_compare_50_vs_23.jpg" },
  { f: 1318, name: "05_godview_climax.jpg" },
  { f: 1495, name: "06_healing_outro.jpg" },
];

for (const item of frames) {
  const outPath = path.join(OUT_DIR, item.name);
  console.log(`Rendering preview frame ${item.f} -> ${item.name}`);
  const res = spawnSync(
    NPX_BIN,
    [
      "remotion",
      "still",
      "src/index.ts",
      "SpotlightEffect",
      outPath,
      `--frame=${item.f}`,
      "--image-format=jpeg",
      "--jpeg-quality=88",
    ],
    { stdio: "inherit", cwd: ROOT }
  );
  if (res.status !== 0) {
    throw new Error(`Failed rendering frame ${item.f}`);
  }
}
console.log("All preview stills rendered successfully!");
