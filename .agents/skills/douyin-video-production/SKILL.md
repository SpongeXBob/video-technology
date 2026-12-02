---
name: douyin-video-production
description: >-
  End-to-end Remotion build, visual QA, and zero-flicker MP4 rendering workflow
  for 9:16 Douyin science explainer videos in this workspace. Use whenever
  typechecking, rendering preview stills, or exporting final MP4 videos with
  Remotion and ffmpeg-static on this macOS machine.
---

# 抖音科普视频 Remotion 渲染与质检流程

## 1. 运行环境（必读）
- 系统默认 `/usr/local/bin/node` 为旧版 Node v14，无法运行本项目 TypeScript 与 Remotion。
- 执行 TypeScript 检查、预览帧渲染与成片导出时，必须显式使用：
  - `/Users/zhangxiangyu/.local/node/bin/node`
  - `/Users/zhangxiangyu/.local/node/bin/npx`

## 2. 渲染前视觉质检（先看图再全量渲染）
1. 先运行类型检查：`/Users/zhangxiangyu/.local/node/bin/npx tsc --noEmit`
2. 抽取每一幕的关键帧，用 `remotion still` 输出至 `out/preview_<topic>/` 并逐张用 `read_file` 目视检查：
   - 确认亮度通透、无英文残留、无步骤编号残留、无文字换行截断或元素遮挡。
   - 确认所有主要元素位于抖音安全区内且同一时刻只有一个视觉焦点。
   - 确认进度条与平滑位移使用连续浮点值，无取整步进卡顿。
3. 修复全部排版与节奏细节后，再进入全量渲染。

## 3. macOS 13 零闪烁成片导出流程
1. **单线程序列帧渲染**（避免 macOS 13 Chrome 并发渲染闪烁）：
   ```bash
   /Users/zhangxiangyu/.local/node/bin/npx remotion render src/index.ts <CompositionId> out/frames_<topic> \
     --sequence --image-format=jpeg --jpeg-quality=92 --muted --concurrency=1
   ```
2. **帧完整性校验**：遍历所有生成帧，检查文件数等于总帧数且不存在相邻帧体积骤降（`< 78%` 邻帧均值，确认 `anomalies=0`）。
3. **音画混流编码**：使用 `ffmpeg-static` 将序列帧 + `public/audio/bgm_kaizhi.mp3` + 卡点音效合成 H.264（`-crf 18 -pix_fmt yuv420p -movflags +faststart`）与 48kHz 256k 立体声 AAC，输出至 `out/videos/<topic>.mp4`。
4. **配套统一风格封面生成与质检**：
   - 在 `src/covers/coverConfigs.ts` 中登记新主题封面配置（纯中文两行大字钩子 + 主题插画 + 主题色板），运行 `/Users/zhangxiangyu/.local/node/bin/node scripts/render_covers.mjs <topic>` 输出至 `out/covers/<topic>_cover.png`。
   - 用 `read_file` 目视检查封面，确保在抖音主页 3:4 居中裁切框内构图居中、缩略图级大字清晰、与其他主题封面风格高度统一。
5. 导出成功后清理临时帧目录（`out/frames_<topic>` 与 `out/preview_<topic>`）。
