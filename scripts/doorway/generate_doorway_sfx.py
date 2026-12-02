import math
import os
import random
import struct
import wave

SR = 48000
OUT_DIR = os.path.join("public", "doorway", "sfx")


def write_stereo_wav(path, left, right):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    n = min(len(left), len(right))
    with wave.open(path, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        buf = bytearray()
        for i in range(n):
            l = max(-0.96, min(0.96, left[i]))
            r = max(-0.96, min(0.96, right[i]))
            buf.extend(struct.pack("<hh", int(l * 32767), int(r * 32767)))
        wf.writeframes(bytes(buf))


def apply_reverb(mono, decay=0.40, wet=0.30):
    n = len(mono)
    out_l = list(mono)
    out_r = list(mono)
    taps_l = [(int(0.024 * SR), 0.46), (int(0.058 * SR), 0.30), (int(0.098 * SR), 0.18)]
    taps_r = [(int(0.030 * SR), 0.44), (int(0.068 * SR), 0.28), (int(0.114 * SR), 0.16)]
    for d, g in taps_l:
        gain = g * decay * wet
        for i in range(d, n):
            out_l[i] += mono[i - d] * gain
    for d, g in taps_r:
        gain = g * decay * wet
        for i in range(d, n):
            out_r[i] += mono[i - d] * gain
    return out_l, out_r


def gen_door_pass(dur=0.40):
    """Smooth warm airy threshold whoosh when stepping through a doorway."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(501)
    lp = 0.0
    for i in range(n):
        t = i / float(SR)
        p = t / dur
        noise = rng.uniform(-1.0, 1.0)
        alpha = 0.04 + 0.22 * math.sin(math.pi * p)
        lp = lp + alpha * (noise - lp)
        env = math.sin(math.pi * p) ** 1.5
        warm = math.sin(2.0 * math.pi * (220.0 + 180.0 * p) * t) * 0.18 * env
        mono[i] = (lp * 0.72 * env + warm) * 0.9
    return apply_reverb(mono, decay=0.38, wet=0.28)


def gen_memory_wipe(dur=0.46):
    """Playful downward 'poof/blank' slide when thought bubble gets wiped."""
    n = int(SR * dur)
    mono = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        freq = 180.0 + 520.0 * math.exp(-t * 11.0)
        phase += 2.0 * math.pi * freq / SR
        env = min(1.0, t / 0.008) * math.exp(-t * 8.5)
        mono[i] = (math.sin(phase) * 0.65 + math.sin(phase * 2.0) * 0.16) * env * 0.88
    return apply_reverb(mono, decay=0.40, wet=0.30)


def gen_folder_click(dur=0.32):
    """Crisp tactile 'folder archive snap' sound."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(502)
    lp = 0.0
    for i in range(n):
        t = i / float(SR)
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.35 * (noise - lp)
        click = lp * math.exp(-t * 95.0) * 0.55
        tone = math.sin(2.0 * math.pi * 740.0 * t) * math.exp(-t * 28.0) * 0.36
        mono[i] = (click + tone) * min(1.0, t / 0.003) * 0.88
    return apply_reverb(mono, decay=0.32, wet=0.24)


def gen_eureka_chime(dur=1.22):
    """Bright warm 'Aha! Remembered!' ascending major-9th bell shimmer."""
    n = int(SR * dur)
    mono = [0.0] * n
    freqs = [523.25, 659.25, 783.99, 1046.5, 1318.51]
    for idx, f in enumerate(freqs):
        onset = idx * 0.026
        for i in range(int(onset * SR), n):
            t = i / float(SR) - onset
            env = min(1.0, t / 0.008) * math.exp(-t * (2.6 + idx * 0.32))
            mono[i] += math.sin(2.0 * math.pi * f * t) * env * (0.21 - idx * 0.02)
    return apply_reverb(mono, decay=0.58, wet=0.40)


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    for name, fn in [
        ("door_pass.wav", gen_door_pass),
        ("memory_wipe.wav", gen_memory_wipe),
        ("folder_click.wav", gen_folder_click),
        ("eureka_chime.wav", gen_eureka_chime),
    ]:
        l, r = fn()
        write_stereo_wav(os.path.join(OUT_DIR, name), l, r)
    print("Generated Doorway SFX in", OUT_DIR)
