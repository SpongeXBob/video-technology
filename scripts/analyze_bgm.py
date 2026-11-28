import json
import math
import os
import struct
import subprocess
import wave

FFMPEG = os.path.join("node_modules", "ffmpeg-static", "ffmpeg")
MP3_PATH = os.path.join("ref", "配乐.mp3")
TMP_WAV = os.path.join("out", "_bgm_mono.wav")

os.makedirs("out", exist_ok=True)
subprocess.run(
    [FFMPEG, "-y", "-i", MP3_PATH, "-ac", "1", "-ar", "22050", TMP_WAV],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

with wave.open(TMP_WAV, "rb") as wf:
    sr = wf.getframerate()
    nframes = wf.getnframes()
    raw = wf.readframes(nframes)

samples = struct.unpack("<" + "h" * nframes, raw)
dur = nframes / float(sr)
print("Decoded:", round(dur, 2), "s @", sr, "Hz")

# Compute RMS energy per 1.0s bin across the whole song to see intro / build / climax sections
win = sr  # 1 sec
print("\n=== 1-SECOND ENERGY MAP (0..90s) ===")
rms_1s = []
for s in range(0, min(int(dur), 120)):
    seg = samples[s * win : (s + 1) * win]
    rms = math.sqrt(sum(x * x for x in seg) / float(len(seg))) / 32768.0
    rms_1s.append(rms)
    bar = "#" * int(rms * 120)
    print("{:3d}s | {:.4f} | {}".format(s, rms, bar))

# Estimate BPM on the main energetic region (first 65s) using onset envelope autocorrelation
hop = int(sr / 100)  # 10ms hop -> 100 Hz envelope
env = []
for i in range(0, min(nframes, int(70 * sr)) - hop, hop):
    seg = samples[i : i + hop]
    e = math.sqrt(sum(x * x for x in seg) / float(len(seg))) / 32768.0
    env.append(e)

# Positive flux (onset strength)
flux = [0.0] + [max(0.0, env[i] - env[i - 1]) for i in range(1, len(env))]

best_bpm = 120.0
best_score = -1.0
for bpm_x2 in range(140, 320):  # 70..160 BPM in 0.5 BPM steps
    bpm = bpm_x2 / 2.0
    lag = int(round(6000.0 / bpm))  # in 10ms frames
    if lag >= len(flux) // 2:
        continue
    score = 0.0
    for i in range(0, len(flux) - lag):
        score += flux[i] * flux[i + lag]
    if score > best_score:
        best_score = score
        best_bpm = bpm

print("\nEstimated BPM:", best_bpm)

# Find strongest onset peaks in 0..65s (top peaks spaced >= 0.35s)
peaks = []
for i in range(2, len(flux) - 2):
    if flux[i] > 0.025 and flux[i] == max(flux[i - 2 : i + 3]):
        t = i * 0.01
        if not peaks or t - peaks[-1][0] >= 0.35:
            peaks.append((round(t, 2), round(flux[i], 4)))
        elif flux[i] > peaks[-1][1]:
            peaks[-1] = (round(t, 2), round(flux[i], 4))

print("\nTop strong transients (0..65s):")
for t, val in peaks[:45]:
    print("  {:5.2f}s  strength={:.4f}".format(t, val))

os.remove(TMP_WAV)
