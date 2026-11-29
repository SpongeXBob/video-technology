import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out", "preview_dopamine");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

fs.mkdirSync(OUT_DIR, { recursive: true });

const frames = [
  { f: 268, name: "01_slot_machine.jpg" },
  { f: 455, name: "02_skinner_box.jpg" },
  { f: 745, name: "03_fixed_flatline.jpg" },
  { f: 1265, name: "04_variable_climax.jpg" },
  { f: 1495, name: "05_outro_gambler.jpg" },
];

for (const item of frames) {
  const outPath = path.join(OUT_DIR, item.name);
  console.log(`Rendering dopamine preview frame ${item.f} -> ${item.name}`);
  const res = spawnSync(
    NPX_BIN,
    [
      "remotion",
      "still",
      "src/index.ts",
      "DopamineBgmEdition",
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
console.log("All dopamine preview stills rendered successfully!");
