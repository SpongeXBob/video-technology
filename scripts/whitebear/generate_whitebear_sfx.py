import math
import os
import random
import struct
import wave

SR = 48000
OUT_DIR = os.path.join("public", "whitebear", "sfx")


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
    taps_l = [(int(0.025 * SR), 0.48), (int(0.059 * SR), 0.32), (int(0.101 * SR), 0.18)]
    taps_r = [(int(0.031 * SR), 0.46), (int(0.071 * SR), 0.30), (int(0.119 * SR), 0.17)]
    for d, g in taps_l:
        gain = g * decay * wet
        for i in range(d, n):
            out_l[i] += mono[i - d] * gain
    for d, g in taps_r:
        gain = g * decay * wet
        for i in range(d, n):
            out_r[i] += mono[i - d] * gain
    return out_l, out_r


def gen_playful_pop(dur=0.38):
    """Playful bubbly upward pop when pink elephant or white bear sneaks into mind."""
    n = int(SR * dur)
    mono = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        freq = 280.0 + 460.0 * (1.0 - math.exp(-t * 28.0))
        phase += 2.0 * math.pi * freq / SR
        env = min(1.0, t / 0.008) * math.exp(-t * 14.0)
        body = math.sin(phase) * 0.68 + math.sin(phase * 2.0) * 0.18
        mono[i] = body * env * 0.9
    return apply_reverb(mono, decay=0.36, wet=0.26)


def gen_desk_bell(dur=0.75):
    """Crisp metallic experiment desk bell 'DING!' for Harvard White Bear test."""
    n = int(SR * dur)
    mono = [0.0] * n
    # Bright bell partials
    partials = [
        (1318.5, 0.45, 4.2),
        (2637.0, 0.28, 6.0),
        (3951.1, 0.16, 8.5),
        (5274.0, 0.08, 12.0),
    ]
    rng = random.Random(901)
    for i in range(n):
        t = i / float(SR)
        val = 0.0
        for f, amp, dec in partials:
            val += math.sin(2.0 * math.pi * f * t) * amp * math.exp(-t * dec)
        # Tiny metal striker click
        click = rng.uniform(-1.0, 1.0) * math.exp(-t * 160.0) * 0.25
        mono[i] = (val + click) * min(1.0, t / 0.002) * 0.85
    return apply_reverb(mono, decay=0.50, wet=0.34)


def gen_radar_ping(dur=0.52):
    """Clean futuristic brain-monitor sonar ping."""
    n = int(SR * dur)
    mono = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        env = min(1.0, t / 0.006) * math.exp(-t * 7.5)
        val = (
            math.sin(2.0 * math.pi * 880.0 * t) * 0.55
            + math.sin(2.0 * math.pi * 1760.0 * t) * 0.18 * math.exp(-t * 12.0)
        )
        mono[i] = val * env * 0.85
    return apply_reverb(mono, decay=0.55, wet=0.38)


def gen_calm_chime(dur=1.25):
    """Bright airy polar aurora major-9th chime for finale & anchor switch."""
    n = int(SR * dur)
    mono = [0.0] * n
    freqs = [587.33, 739.99, 880.0, 1108.73, 1318.51]  # Dmaj9 bright & uplifting
    for idx, f in enumerate(freqs):
        onset = idx * 0.030
        for i in range(int(onset * SR), n):
            t = i / float(SR) - onset
            env = min(1.0, t / 0.012) * math.exp(-t * (2.5 + idx * 0.35))
            mono[i] += math.sin(2.0 * math.pi * f * t) * env * (0.20 - idx * 0.02)
    return apply_reverb(mono, decay=0.60, wet=0.40)


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    for name, fn in [
        ("playful_pop.wav", gen_playful_pop),
        ("desk_bell.wav", gen_desk_bell),
        ("radar_ping.wav", gen_radar_ping),
        ("calm_chime.wav", gen_calm_chime),
    ]:
        l, r = fn()
        write_stereo_wav(os.path.join(OUT_DIR, name), l, r)
    print("Generated White Bear SFX in", OUT_DIR)
