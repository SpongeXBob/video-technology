import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out", "preview_sunkcost");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

fs.mkdirSync(OUT_DIR, { recursive: true });

const frames = [
  { f: 40, name: "01_hook_title.jpg" },
  { f: 148, name: "02_cinema_chain_gag.jpg" },
  { f: 274, name: "03_sunkcost_stamp.jpg" },
  { f: 468, name: "04_ski_tickets_exp.jpg" },
  { f: 745, name: "05_logic_compare.jpg" },
  { f: 1090, name: "06_loss_aversion_scale.jpg" },
  { f: 1320, name: "07_daily_traps.jpg" },
  { f: 1386, name: "08_scissors_snip.jpg" },
  { f: 1495, name: "09_outro_stamp.jpg" },
];

for (const item of frames) {
  const outPath = path.join(OUT_DIR, item.name);
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    console.log(
      `Rendering SunkCost preview frame ${item.f} -> ${item.name} (attempt ${attempt})`
    );
    const res = spawnSync(
      NPX_BIN,
      [
        "remotion",
        "still",
        "src/index.ts",
        "SunkCostEffect",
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
console.log("All SunkCost preview stills rendered successfully!");
