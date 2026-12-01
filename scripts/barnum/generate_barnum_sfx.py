import math
import os
import random
import struct
import wave

SR = 48000
OUT_DIR = os.path.join("public", "barnum", "sfx")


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


def apply_reverb(mono, decay=0.44, wet=0.34):
    n = len(mono)
    out_l = list(mono)
    out_r = list(mono)
    taps_l = [(int(0.027 * SR), 0.48), (int(0.063 * SR), 0.34), (int(0.111 * SR), 0.20)]
    taps_r = [(int(0.033 * SR), 0.46), (int(0.075 * SR), 0.32), (int(0.125 * SR), 0.19)]
    for d, g in taps_l:
        gain = g * decay * wet
        for i in range(d, n):
            out_l[i] += mono[i - d] * gain
    for d, g in taps_r:
        gain = g * decay * wet
        for i in range(d, n):
            out_r[i] += mono[i - d] * gain
    return out_l, out_r


def gen_star_twinkle(dur=0.45):
    """Crisp magical star bell twinkle for rating stars & constellation reveal."""
    n = int(SR * dur)
    mono = [0.0] * n
    freqs = [1046.5, 1567.98, 2093.0]
    for idx, f in enumerate(freqs):
        onset = idx * 0.018
        for i in range(int(onset * SR), n):
            t = i / float(SR) - onset
            env = min(1.0, t / 0.004) * math.exp(-t * (8.5 + idx * 2.0))
            mono[i] += math.sin(2.0 * math.pi * f * t) * env * (0.36 - idx * 0.08)
    return apply_reverb(mono, decay=0.48, wet=0.36)


def gen_card_stack(dur=0.42):
    """Silky crisp paper-deck swoosh + clean snap when 6 cards stack into 1."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(808)
    lp = 0.0
    for i in range(n):
        t = i / float(SR)
        # Airy paper slide up to t=0.14s, then crisp snap
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + (0.08 + 0.30 * min(1.0, t / 0.14)) * (noise - lp)
        slide = lp * math.exp(-((t - 0.11) / 0.065) ** 2) * 0.55
        snap_t = max(0.0, t - 0.14)
        snap = (
            (math.sin(2.0 * math.pi * 140.0 * snap_t) * 0.6 + lp * 0.4)
            * math.exp(-snap_t * 36.0)
            * (1.0 if t >= 0.14 else 0.0)
        )
        mono[i] = (slide + snap) * 0.88
    return apply_reverb(mono, decay=0.35, wet=0.25)


def gen_stamp_hit(dur=0.55):
    """Satisfying punchy rubber-stamp thump for '一字不差 · 全班同款!'."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(809)
    lp = 0.0
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        freq = 52.0 + 98.0 * math.exp(-t * 18.0)
        phase += 2.0 * math.pi * freq / SR
        thump = math.sin(phase) * math.exp(-t * 9.0) * 0.78
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.28 * (noise - lp)
        slap = lp * math.exp(-t * 65.0) * 0.58
        mono[i] = (thump + slap) * min(1.0, t / 0.003) * 0.88
    return apply_reverb(mono, decay=0.40, wet=0.26)


def gen_celestial_chime(dur=1.25):
    """Warm starlight Fmaj9 chord shimmer for big revelations & outro."""
    n = int(SR * dur)
    mono = [0.0] * n
    freqs = [523.25, 659.25, 783.99, 987.77, 1318.51]
    for idx, f in enumerate(freqs):
        onset = idx * 0.028
        for i in range(int(onset * SR), n):
            t = i / float(SR) - onset
            env = min(1.0, t / 0.010) * math.exp(-t * (2.6 + idx * 0.32))
            mono[i] += math.sin(2.0 * math.pi * f * t) * env * (0.20 - idx * 0.02)
    return apply_reverb(mono, decay=0.60, wet=0.42)


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    for name, fn in [
        ("star_twinkle.wav", gen_star_twinkle),
        ("card_stack.wav", gen_card_stack),
        ("stamp_hit.wav", gen_stamp_hit),
        ("celestial_chime.wav", gen_celestial_chime),
    ]:
        l, r = fn()
        write_stereo_wav(os.path.join(OUT_DIR, name), l, r)
    print("Generated Barnum SFX in", OUT_DIR)
