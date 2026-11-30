import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out", "preview_whitebear");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

fs.mkdirSync(OUT_DIR, { recursive: true });

const frames = [
  { f: 40, name: "01_hook_challenge.jpg" },
  { f: 158, name: "02_pink_elephant_pop.jpg" },
  { f: 274, name: "03_polar_bear_stamp.jpg" },
  { f: 478, name: "04_harvard_bell.jpg" },
  { f: 745, name: "05_rebound_compare.jpg" },
  { f: 1162, name: "06_brain_radar_loop.jpg" },
  { f: 1318, name: "07_everyday_echoes.jpg" },
  { f: 1495, name: "08_red_car_outro.jpg" },
];

for (const item of frames) {
  const outPath = path.join(OUT_DIR, item.name);
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    console.log(
      `Rendering White Bear preview frame ${item.f} -> ${item.name} (attempt ${attempt})`
    );
    const res = spawnSync(
      NPX_BIN,
      [
        "remotion",
        "still",
        "src/index.ts",
        "WhiteBearEffect",
        outPath,
        `--frame=${item.f}`,
        "--image-format=jpeg",
        "--jpeg-quality=88",
        "--timeout=60000",
      ],
      { stdio: "inherit", cwd: ROOT }
    );
    if (res.status === 0) ok = true;
  }
  if (!ok) {
    throw new Error(`Failed rendering frame ${item.f}`);
  }
}
console.log("All White Bear preview stills rendered successfully!");
