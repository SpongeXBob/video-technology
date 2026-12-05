import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const COVERS_DIR = path.join(ROOT, "out", "covers");
const NPX_BIN = "/Users/zhangxiangyu/.local/node/bin/npx";

fs.mkdirSync(COVERS_DIR, { recursive: true });

const ALL_TOPICS = [
  { id: "dopamine", file: "dopamine_cover.png" },
  { id: "spotlight", file: "spotlight_cover.png" },
  { id: "whitebear", file: "whitebear_cover.png" },
  { id: "barnum", file: "barnum_cover.png" },
  { id: "doorway", file: "doorway_cover.png" },
  { id: "sunkcost", file: "sunkcost_cover.png" },
];

const requested = process.argv.slice(2);
const targets =
  requested.length > 0
    ? ALL_TOPICS.filter((t) => requested.includes(t.id))
    : ALL_TOPICS;

if (targets.length === 0) {
  throw new Error(
    `Unknown cover topic(s): ${requested.join(", ")}. Available: ${ALL_TOPICS.map((t) => t.id).join(", ")}`
  );
}

for (const item of targets) {
  const outPath = path.join(COVERS_DIR, item.file);
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    console.log(`Rendering Douyin cover [${item.id}] -> ${item.file} (attempt ${attempt})`);
    const res = spawnSync(
      NPX_BIN,
      [
        "remotion",
        "still",
        "src/index.ts",
        "DouyinCover",
        outPath,
        "--frame=0",
        "--image-format=png",
        `--props=${JSON.stringify({ topic: item.id })}`,
        "--timeout=60000",
      ],
      { stdio: "inherit", cwd: ROOT }
    );
    if (res.status === 0) ok = true;
  }
  if (!ok) {
    throw new Error(`Failed rendering cover for ${item.id}`);
  }
}

console.log("\nAll requested Douyin covers saved to", COVERS_DIR);
