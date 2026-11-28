import math
import os
import random
import struct
import wave

SR = 48000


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


def apply_lush_reverb(mono, decay=0.42, wet=0.35):
    """Lightweight stereo Schroeder-style comb+tap reverb for cinema polish."""
    n = len(mono)
    out_l = list(mono)
    out_r = list(mono)
    taps_l = [(int(0.029 * SR), 0.50), (int(0.067 * SR), 0.34), (int(0.113 * SR), 0.22), (int(0.181 * SR), 0.14)]
    taps_r = [(int(0.037 * SR), 0.48), (int(0.079 * SR), 0.32), (int(0.127 * SR), 0.21), (int(0.197 * SR), 0.13)]
    for d, g in taps_l:
        gain = g * decay * wet
        for i in range(d, n):
            out_l[i] += mono[i - d] * gain
    for d, g in taps_r:
        gain = g * decay * wet
        for i in range(d, n):
            out_r[i] += mono[i - d] * gain
    return out_l, out_r


def gen_cinema_impact(dur=1.15):
    """Deep luxury trailer sub-bass impact + crisp high-frequency transient + smooth tail."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(101)
    lp = 0.0
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        # Pitch drops smoothly 105Hz -> 36Hz
        freq = 36.0 + 69.0 * math.exp(-t * 9.5)
        phase += 2.0 * math.pi * freq / SR
        sub = math.sin(phase) * math.exp(-t * 3.4) * min(1.0, t / 0.004)
        # Warm second harmonic punch
        punch = math.sin(phase * 2.0) * math.exp(-t * 14.0) * 0.28
        # Filtered air thump transient
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.16 * (noise - lp)
        thump = lp * math.exp(-t * 38.0) * 0.55
        # Soft high crystalline snap at onset
        snap = math.sin(2 * math.pi * 2400 * t) * math.exp(-t * 110.0) * 0.14
        mono[i] = (sub * 0.78 + punch + thump + snap) * 0.85
    return apply_lush_reverb(mono, decay=0.55, wet=0.32)


def gen_cinema_riser(dur=1.10):
    """Silky airy cinematic riser + ascending harmonic glow leading into a drop."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(202)
    lp = 0.0
    lp2 = 0.0
    phase1 = 0.0
    phase2 = 0.0
    for i in range(n):
        t = i / float(SR)
        p = t / dur
        env = (p ** 2.2) * (1.0 - max(0.0, (p - 0.94) / 0.06))
        # Sweeping pink-like air
        noise = rng.uniform(-1.0, 1.0)
        alpha = 0.015 + 0.24 * (p ** 2.0)
        lp = lp + alpha * (noise - lp)
        lp2 = lp2 + (alpha * 0.7) * (lp - lp2)
        # Warm harmonic shimmer rising an octave
        f1 = 220.0 * (2.0 ** (p * 1.0))
        f2 = 330.0 * (2.0 ** (p * 1.0))
        phase1 += 2.0 * math.pi * f1 / SR
        phase2 += 2.0 * math.pi * f2 / SR
        tone = (math.sin(phase1) * 0.22 + math.sin(phase2) * 0.14)
        mono[i] = (lp2 * 0.65 + tone) * env * 0.72
    return apply_lush_reverb(mono, decay=0.45, wet=0.35)


def gen_cinema_whoosh(dur=0.44):
    """Silky low-mid airy motion transition sweep."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(303)
    lp = 0.0
    hp = 0.0
    prev = 0.0
    for i in range(n):
        t = i / float(SR)
        p = t / dur
        env = math.sin(math.pi * p) ** 1.7
        noise = rng.uniform(-1.0, 1.0)
        # Bandpass feel sweeping gently upward
        alpha_l = 0.03 + 0.16 * math.sin(math.pi * p)
        lp = lp + alpha_l * (noise - lp)
        hp = 0.94 * (hp + lp - prev)
        prev = lp
        sub = math.sin(2 * math.pi * (82.0 + 75.0 * math.sin(math.pi * p)) * t) * 0.22
        mono[i] = (hp * 0.75 + sub) * env * 0.62
    return apply_lush_reverb(mono, decay=0.4, wet=0.28)


def gen_cinema_slash(dur=0.36):
    """Crisp refined glass/blade slash for crossing out '意志力差'."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(404)
    lp = 0.0
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        p = t / dur
        freq = 1650.0 * math.exp(-t * 8.0) + 320.0
        phase += 2.0 * math.pi * freq / SR
        metallic = math.sin(phase) * math.exp(-t * 14.0) * 0.34
        overtone = math.sin(phase * 2.41) * math.exp(-t * 24.0) * 0.18
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + (0.28 * (1.0 - p * 0.7)) * (noise - lp)
        air = lp * math.sin(math.pi * p) * math.exp(-t * 8.0) * 0.45
        mono[i] = (metallic + overtone + air) * 0.75
    return apply_lush_reverb(mono, decay=0.45, wet=0.30)


def gen_cinema_tick(dur=0.14):
    """Luxury Swiss-watch ceramic/glass precision click."""
    n = int(SR * dur)
    mono = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        body = math.sin(2 * math.pi * 1480.0 * t) * math.exp(-t * 68.0) * 0.42
        glass = math.sin(2 * math.pi * 3920.0 * t) * math.exp(-t * 95.0) * 0.26
        sub = math.sin(2 * math.pi * 240.0 * t) * math.exp(-t * 55.0) * 0.22
        mono[i] = (body + glass + sub) * min(1.0, t / 0.0012) * 0.75
    return apply_lush_reverb(mono, decay=0.32, wet=0.22)


def gen_cinema_swipe(dur=0.24):
    """Refined tactile glass-glide card swipe (Apple/luxury UI aesthetic)."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(505)
    lp = 0.0
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        p = t / dur
        env = math.sin(math.pi * p) ** 1.4
        freq = 360.0 + 540.0 * (p ** 1.4)
        phase += 2.0 * math.pi * freq / SR
        tone = math.sin(phase) * 0.18
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + (0.06 + 0.18 * p) * (noise - lp)
        mono[i] = (tone + lp * 0.40) * env * 0.58
    return apply_lush_reverb(mono, decay=0.30, wet=0.22)


def gen_cinema_gold_chord(dur=1.25):
    """Lush cinematic golden bell-harp shimmer chord (D5-A5-E6-F#6-A6) with reverb."""
    n = int(SR * dur)
    mono = [0.0] * n
    # Warm D major9 voicing — uplifting, refined, luxury "epiphany" feel
    notes = [
        (587.33, 0.000, 1.10, 0.24),  # D5
        (880.00, 0.032, 1.12, 0.22),  # A5
        (1318.51, 0.064, 1.10, 0.20), # E6
        (1479.98, 0.096, 1.08, 0.18), # F#6
        (1760.00, 0.128, 1.05, 0.15), # A6
    ]
    for freq, start, ndur, amp in notes:
        s0 = int(start * SR)
        for j in range(int(ndur * SR)):
            idx = s0 + j
            if idx >= n:
                break
            t = j / float(SR)
            attack = min(1.0, t / 0.008)
            decay = math.exp(-t * 3.6)
            bell = (
                math.sin(2 * math.pi * freq * t)
                + 0.24 * math.sin(2 * math.pi * freq * 2.0 * t) * math.exp(-t * 9.0)
                + 0.08 * math.sin(2 * math.pi * freq * 3.0 * t) * math.exp(-t * 16.0)
            )
            mono[idx] += bell * attack * decay * amp
    return apply_lush_reverb(mono, decay=0.65, wet=0.45)


def gen_cinema_pulse(dur=0.42):
    """Refined crystal sonar resonance for pre-swipe dopamine surge."""
    n = int(SR * dur)
    mono = [0.0] * n
    for i in range(n):
        t = i / float(SR)
        attack = min(1.0, t / 0.006)
        decay = math.exp(-t * 8.5)
        f1 = 880.0
        f2 = 1318.51
        val = (
            math.sin(2 * math.pi * f1 * t) * 0.42
            + math.sin(2 * math.pi * f2 * t) * 0.24 * math.exp(-t * 6.0)
        )
        mono[i] = val * attack * decay * 0.62
    return apply_lush_reverb(mono, decay=0.50, wet=0.38)


def main():
    sfx_dir = os.path.join("public", "sfx_cinema")
    os.makedirs(sfx_dir, exist_ok=True)
    items = {
        "cinema_impact.wav": gen_cinema_impact(),
        "cinema_riser.wav": gen_cinema_riser(),
        "cinema_whoosh.wav": gen_cinema_whoosh(),
        "cinema_slash.wav": gen_cinema_slash(),
        "cinema_tick.wav": gen_cinema_tick(),
        "cinema_swipe.wav": gen_cinema_swipe(),
        "cinema_gold_chord.wav": gen_cinema_gold_chord(),
        "cinema_pulse.wav": gen_cinema_pulse(),
    }
    for name, (l, r) in items.items():
        path = os.path.join(sfx_dir, name)
        write_stereo_wav(path, l, r)
        print("Generated stereo cinema SFX:", path)


if __name__ == "__main__":
    main()
