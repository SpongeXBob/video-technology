import asyncio
import json
import math
import os
import struct
import edge_tts

VOICE = "zh-CN-XiaoxiaoNeural"
RATE = "+6%"
FPS = 30

# Each beat is one crisp spoken line with controlled pause after it (in seconds).
# Total target duration: ~46-50 seconds (well within Douyin 35-60s sweet spot).
BEATS = [
    {
        "id": "b01_hook_a",
        "scene": "hook",
        "text": "你刷短视频停不下来，根本不是意志力差，",
        "pause_after": 0.20,
        "highlights": ["停不下来", "意志力差"],
    },
    {
        "id": "b02_hook_b",
        "scene": "hook",
        "text": "而是你的大脑，被装进了一台老虎机里。",
        "pause_after": 0.45,
        "highlights": ["大脑", "老虎机"],
    },
    {
        "id": "b03_skinner_a",
        "scene": "skinner",
        "text": "心理学家斯金纳做过一个著名实验：",
        "pause_after": 0.18,
        "highlights": ["斯金纳", "著名实验"],
    },
    {
        "id": "b04_skinner_b",
        "scene": "skinner",
        "text": "把两只鸽子放进箱子，啄一下按钮，就会掉出食物。",
        "pause_after": 0.35,
        "highlights": ["两只鸽子", "按钮", "食物"],
    },
    {
        "id": "b05_fixed_a",
        "scene": "fixed",
        "text": "第一组是每次啄都给糖。结果很快，鸽子就无聊了。",
        "pause_after": 0.22,
        "highlights": ["每次啄都给糖", "无聊"],
    },
    {
        "id": "b06_fixed_b",
        "scene": "fixed",
        "text": "看上面这条波形，每次都给奖励，多巴胺波峰会迅速变平。",
        "pause_after": 0.45,
        "highlights": ["波形", "每次都给奖励", "迅速变平"],
    },
    {
        "id": "b07_variable_a",
        "scene": "variable",
        "text": "但第二组改成了随机掉大奖，这就是变比率强化。",
        "pause_after": 0.30,
        "highlights": ["随机掉大奖", "变比率强化"],
    },
    {
        "id": "b08_variable_b",
        "scene": "variable",
        "text": "就像你刷手机：划过几条普通灰色内容，突然撞上一条金色爆款。",
        "pause_after": 0.25,
        "highlights": ["灰色内容", "金色爆款"],
    },
    {
        "id": "b09_variable_c",
        "scene": "variable",
        "text": "多巴胺不是看到大奖才分泌，而是在手指上滑前的那一秒，就已经疯狂飙升！",
        "pause_after": 0.50,
        "highlights": ["手指上滑前", "疯狂飙升"],
    },
    {
        "id": "b10_outro_a",
        "scene": "outro",
        "text": "所以，真正让你停不下来的，从来不是视频有多好看，",
        "pause_after": 0.22,
        "highlights": ["停不下来", "有多好看"],
    },
    {
        "id": "b11_outro_b",
        "scene": "outro",
        "text": "而是“下一条说不定很好看”的赌徒错觉。",
        "pause_after": 1.20,
        "highlights": ["下一条说不定很好看", "赌徒错觉"],
    },
]


def mp3_duration_seconds(mp3_bytes: bytes) -> float:
    """Compute exact MP3 duration by parsing MPEG audio frames (Edge TTS uses MPEG2 Layer3 24kHz 48kbps CBR)."""
    # MPEG frame parser
    bitrates_v1_l3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0]
    bitrates_v2_l3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0]
    sr_v1 = [44100, 48000, 32000, 0]
    sr_v2 = [22050, 24000, 16000, 0]
    sr_v25 = [11025, 12000, 8000, 0]

    i = 0
    n = len(mp3_bytes)
    # Skip ID3v2 header if present
    if n >= 10 and mp3_bytes[:3] == b"ID3":
        size = (
            ((mp3_bytes[6] & 0x7F) << 21)
            | ((mp3_bytes[7] & 0x7F) << 14)
            | ((mp3_bytes[8] & 0x7F) << 7)
            | (mp3_bytes[9] & 0x7F)
        )
        i = 10 + size

    total_duration = 0.0
    while i + 4 <= n:
        if mp3_bytes[i] == 0xFF and (mp3_bytes[i + 1] & 0xE0) == 0xE0:
            header = struct.unpack(">I", mp3_bytes[i : i + 4])[0]
            version_id = (header >> 19) & 0x03
            layer = (header >> 17) & 0x03
            bitrate_idx = (header >> 12) & 0x0F
            sr_idx = (header >> 10) & 0x03
            padding = (header >> 9) & 0x01

            if version_id == 1 or layer != 1 or bitrate_idx in (0, 15) or sr_idx == 3:
                i += 1
                continue

            if version_id == 3:  # MPEG 1
                bitrate = bitrates_v1_l3[bitrate_idx] * 1000
                sample_rate = sr_v1[sr_idx]
                samples_per_frame = 1152
                frame_len = int(144 * bitrate / sample_rate) + padding
            else:  # MPEG 2 or 2.5
                bitrate = bitrates_v2_l3[bitrate_idx] * 1000
                sample_rate = sr_v2[sr_idx] if version_id == 2 else sr_v25[sr_idx]
                samples_per_frame = 576
                frame_len = int(72 * bitrate / sample_rate) + padding

            if frame_len <= 0 or i + frame_len > n:
                break
            total_duration += samples_per_frame / sample_rate
            i += frame_len
        else:
            i += 1

    return total_duration


async def main():
    out_audio_dir = os.path.join("public", "audio")
    out_data_dir = os.path.join("src", "data")
    os.makedirs(out_audio_dir, exist_ok=True)
    os.makedirs(out_data_dir, exist_ok=True)

    lead_in_sec = 0.30
    cursor_sec = lead_in_sec
    timeline = []

    for beat in BEATS:
        communicate = edge_tts.Communicate(
            beat["text"],
            voice=VOICE,
            rate=RATE,
            boundary="WordBoundary",
        )
        audio_chunks = bytearray()
        words = []
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_chunks.extend(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                words.append(
                    {
                        "text": chunk["text"],
                        "offsetSec": round(chunk["offset"] / 10_000_000, 4),
                        "durationSec": round(chunk["duration"] / 10_000_000, 4),
                    }
                )

        mp3_bytes = bytes(audio_chunks)
        audio_file = f"{beat['id']}.mp3"
        audio_path = os.path.join(out_audio_dir, audio_file)
        with open(audio_path, "wb") as f:
            f.write(mp3_bytes)

        dur_sec = mp3_duration_seconds(mp3_bytes)
        if dur_sec <= 0 and words:
            last = words[-1]
            dur_sec = last["offsetSec"] + last["durationSec"] + 0.15

        start_sec = round(cursor_sec, 4)
        end_sec = round(cursor_sec + dur_sec, 4)
        start_frame = round(start_sec * FPS)
        duration_frames = max(1, math.ceil(dur_sec * FPS))
        end_frame = start_frame + duration_frames

        # Map word timings to global timeline seconds & frames
        mapped_words = []
        for w in words:
            w_start = round(start_sec + w["offsetSec"], 4)
            w_end = round(w_start + w["durationSec"], 4)
            mapped_words.append(
                {
                    "text": w["text"],
                    "startSec": w_start,
                    "endSec": w_end,
                    "startFrame": round(w_start * FPS),
                    "endFrame": round(w_end * FPS),
                }
            )

        timeline.append(
            {
                "id": beat["id"],
                "scene": beat["scene"],
                "text": beat["text"],
                "highlights": beat["highlights"],
                "audioFile": f"audio/{audio_file}",
                "startSec": start_sec,
                "endSec": end_sec,
                "durationSec": round(dur_sec, 4),
                "startFrame": start_frame,
                "endFrame": end_frame,
                "durationFrames": duration_frames,
                "words": mapped_words,
            }
        )

        cursor_sec = end_sec + beat["pause_after"]
        print(
            f"{beat['id']}: {start_sec:.2f}s - {end_sec:.2f}s ({dur_sec:.2f}s, {len(mapped_words)} words) | {beat['text']}"
        )

    total_sec = round(cursor_sec, 3)
    total_frames = math.ceil(total_sec * FPS)

    # Compute scene boundaries cleanly
    scenes = {}
    scene_order = ["hook", "skinner", "fixed", "variable", "outro"]
    for idx, sc in enumerate(scene_order):
        sc_beats = [b for b in timeline if b["scene"] == sc]
        sc_start = 0 if idx == 0 else sc_beats[0]["startFrame"] - 4
        if idx < len(scene_order) - 1:
            next_beats = [b for b in timeline if b["scene"] == scene_order[idx + 1]]
            sc_end = next_beats[0]["startFrame"] - 4
        else:
            sc_end = total_frames
        scenes[sc] = {
            "startFrame": sc_start,
            "endFrame": sc_end,
            "durationFrames": sc_end - sc_start,
        }

    manifest = {
        "fps": FPS,
        "width": 1080,
        "height": 1920,
        "voice": VOICE,
        "rate": RATE,
        "totalSec": total_sec,
        "totalFrames": total_frames,
        "scenes": scenes,
        "beats": timeline,
    }

    manifest_path = os.path.join(out_data_dir, "voiceover.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(f"\nDONE! Total duration: {total_sec:.2f}s ({total_frames} frames @ {FPS}fps)")
    print("Scenes:", json.dumps(scenes, indent=2))


if __name__ == "__main__":
    asyncio.run(main())
