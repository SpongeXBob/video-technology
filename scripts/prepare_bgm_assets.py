import json
import math
import os
import struct
import subprocess
import wave

FFMPEG = os.path.join("node_modules", "ffmpeg-static", "ffmpeg")
SRC_MP3 = os.path.join("ref", "配乐.mp3")
OUT_BGM = os.path.join("public", "audio", "bgm_kaizhi.mp3")
TMP_WAV = os.path.join("out", "_bgm_52s.wav")
OUT_JSON = os.path.join("src", "data", "bgm_beats.json")

DURATION = 52.0
FPS = 30
TOTAL_FRAMES = int(DURATION * FPS)  # 1560 frames

os.makedirs(os.path.dirname(OUT_BGM), exist_ok=True)
os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
os.makedirs("out", exist_ok=True)

# 1. Trim clean 52.0s musical arc with smooth intro & graceful 2.4s outro fade
subprocess.run(
    [
        FFMPEG,
        "-y",
        "-i",
        SRC_MP3,
        "-t",
        str(DURATION),
        "-af",
        "afade=t=in:st=0:d=0.06,afade=t=out:st=49.5:d=2.5:curve=exp",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "192k",
        OUT_BGM,
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

# 2. Decode trimmed 52s clip to mono 22050Hz WAV for exact per-frame energy & transient timestamps
subprocess.run(
    [FFMPEG, "-y", "-i", OUT_BGM, "-ac", "1", "-ar", "22050", TMP_WAV],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

with wave.open(TMP_WAV, "rb") as wf:
    sr = wf.getframerate()
    nframes = wf.getnframes()
    raw = wf.readframes(nframes)

samples = struct.unpack("<" + "h" * nframes, raw)

# Per-frame (30fps) RMS energy normalized to [0..1]
spf = sr / float(FPS)
frame_energy = []
max_e = 1e-6
raw_e = []
for f in range(TOTAL_FRAMES):
    s0 = int(f * spf)
    s1 = min(nframes, int((f + 1) * spf))
    if s1 <= s0:
        raw_e.append(0.0)
        continue
    seg = samples[s0:s1]
    e = math.sqrt(sum(x * x for x in seg) / float(len(seg))) / 32768.0
    raw_e.append(e)
    if e > max_e:
        max_e = e

for e in raw_e:
    frame_energy.append(round(min(1.0, e / max_e), 4))

# Compute onset peaks across 0..52s at 10ms resolution
hop = int(sr / 100)
env = []
for i in range(0, nframes - hop, hop):
    seg = samples[i : i + hop]
    env.append(math.sqrt(sum(x * x for x in seg) / float(len(seg))) / 32768.0)

flux = [0.0] + [max(0.0, env[i] - env[i - 1]) for i in range(1, len(env))]
peaks = []
for i in range(2, len(flux) - 2):
    if flux[i] > 0.04 and flux[i] == max(flux[i - 2 : i + 3]):
        t = i * 0.01
        if not peaks or t - peaks[-1]["sec"] >= 0.38:
            peaks.append({"sec": round(t, 3), "frame": int(round(t * FPS)), "strength": round(flux[i], 4)})
        elif flux[i] > peaks[-1]["strength"]:
            peaks[-1] = {"sec": round(t, 3), "frame": int(round(t * FPS)), "strength": round(flux[i], 4)}

os.remove(TMP_WAV)

data = {
    "title": "若如初见（开智小曲）",
    "artist": "秋成",
    "audioFile": "audio/bgm_kaizhi.mp3",
    "fps": FPS,
    "durationSec": DURATION,
    "totalFrames": TOTAL_FRAMES,
    "peaks": peaks,
    "frameEnergy": frame_energy,
}

with open(OUT_JSON, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False)

print("Saved trimmed BGM:", OUT_BGM)
print("Saved beat analysis:", OUT_JSON, "with", len(peaks), "strong peaks")
print("\nKey peaks in 28s..52s (Climax & Outro):")
for p in peaks:
    if p["sec"] >= 27.5:
        print("  {:5.2f}s (f={:4d})  strength={:.4f}".format(p["sec"], p["frame"], p["strength"]))
