import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out", "preview_barnum");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

fs.mkdirSync(OUT_DIR, { recursive: true });

const frames = [
  { f: 40, name: "01_hook_question.jpg" },
  { f: 154, name: "02_personality_card.jpg" },
  { f: 274, name: "03_90pct_barnum_stamp.jpg" },
  { f: 472, name: "04_class_rating_4_3.jpg" },
  { f: 560, name: "05_six_reports_fan.jpg" },
  { f: 745, name: "06_merged_same_paper.jpg" },
  { f: 1120, name: "07_three_tricks.jpg" },
  { f: 1318, name: "08_self_fill_climax.jpg" },
  { f: 1495, name: "09_peel_label_outro.jpg" },
];

for (const item of frames) {
  const outPath = path.join(OUT_DIR, item.name);
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    console.log(
      `Rendering Barnum preview frame ${item.f} -> ${item.name} (attempt ${attempt})`
    );
    const res = spawnSync(
      NPX_BIN,
      [
        "remotion",
        "still",
        "src/index.ts",
        "BarnumEffect",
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
console.log("All Barnum preview stills rendered successfully!");
