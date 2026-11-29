import math
import os
import random
import struct
import wave

SR = 48000
OUT_DIR = os.path.join("public", "spotlight", "sfx")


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


def apply_reverb(mono, decay=0.42, wet=0.32):
    n = len(mono)
    out_l = list(mono)
    out_r = list(mono)
    taps_l = [(int(0.029 * SR), 0.50), (int(0.067 * SR), 0.34), (int(0.113 * SR), 0.22)]
    taps_r = [(int(0.037 * SR), 0.48), (int(0.079 * SR), 0.32), (int(0.127 * SR), 0.21)]
    for d, g in taps_l:
        gain = g * decay * wet
        for i in range(d, n):
            out_l[i] += mono[i - d] * gain
    for d, g in taps_r:
        gain = g * decay * wet
        for i in range(d, n):
            out_r[i] += mono[i - d] * gain
    return out_l, out_r


def gen_spotlight_switch_on(dur=0.65):
    """Tactile theater spotlight heavy switch click + warm golden hum bloom."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(701)
    lp = 0.0
    for i in range(n):
        t = i / float(SR)
        # Mechanical relay clunk at t=0.005s
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.32 * (noise - lp)
        clunk = lp * math.exp(-t * 90.0) * 0.65
        snap = math.sin(2 * math.pi * 1650 * t) * math.exp(-t * 140.0) * 0.32
        # Warm harmonic lamp bloom (E4 + B4 + E5 gentle shimmer)
        bloom_env = min(1.0, t / 0.04) * math.exp(-t * 4.8)
        bloom = (
            math.sin(2 * math.pi * 329.63 * t) * 0.26
            + math.sin(2 * math.pi * 493.88 * t) * 0.20
            + math.sin(2 * math.pi * 659.25 * t) * 0.14
        ) * bloom_env
        mono[i] = (clunk + snap + bloom) * 0.85
    return apply_reverb(mono, decay=0.48, wet=0.34)


def gen_spotlight_switch_off(dur=0.55):
    """Soft, relieving spotlight power-down toggle + gentle descending sigh."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(702)
    lp = 0.0
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.22 * (noise - lp)
        click = lp * math.exp(-t * 110.0) * 0.50
        freq = 260.0 + 260.0 * math.exp(-t * 7.5)
        phase += 2 * math.pi * freq / SR
        sigh = math.sin(phase) * math.exp(-t * 6.5) * 0.28
        mono[i] = (click + sigh) * 0.82
    return apply_reverb(mono, decay=0.45, wet=0.30)


def gen_warm_reveal_chime(dur=1.20):
    """Uplifting warm major-9th bell shimmer for the god-view & healing climax."""
    n = int(SR * dur)
    mono = [0.0] * n
    freqs = [523.25, 659.25, 783.99, 987.77, 1174.66]  # Cmaj9
    for idx, f in enumerate(freqs):
        onset = idx * 0.032
        for i in range(int(onset * SR), n):
            t = i / float(SR) - onset
            env = min(1.0, t / 0.012) * math.exp(-t * (2.6 + idx * 0.35))
            mono[i] += math.sin(2 * math.pi * f * t) * env * (0.20 - idx * 0.02)
    return apply_reverb(mono, decay=0.60, wet=0.42)


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    l, r = gen_spotlight_switch_on()
    write_stereo_wav(os.path.join(OUT_DIR, "spotlight_on.wav"), l, r)
    l, r = gen_spotlight_switch_off()
    write_stereo_wav(os.path.join(OUT_DIR, "spotlight_off.wav"), l, r)
    l, r = gen_warm_reveal_chime()
    write_stereo_wav(os.path.join(OUT_DIR, "warm_chime.wav"), l, r)
    print("Generated custom spotlight SFX in", OUT_DIR)
