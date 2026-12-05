import math
import os
import random
import struct
import wave

SR = 48000
OUT_DIR = os.path.join("public", "sunkcost", "sfx")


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


def apply_reverb(mono, decay=0.42, wet=0.30):
    n = len(mono)
    out_l = list(mono)
    out_r = list(mono)
    taps_l = [(int(0.022 * SR), 0.48), (int(0.054 * SR), 0.30), (int(0.094 * SR), 0.18)]
    taps_r = [(int(0.029 * SR), 0.45), (int(0.064 * SR), 0.28), (int(0.108 * SR), 0.16)]
    for d, g in taps_l:
        gain = g * decay * wet
        for i in range(d, n):
            out_l[i] += mono[i - d] * gain
    for d, g in taps_r:
        gain = g * decay * wet
        for i in range(d, n):
            out_r[i] += mono[i - d] * gain
    return out_l, out_r


def gen_chain_clank(dur=0.48):
    """Heavy metallic chain/anchor yank when sunk cost pulls you back."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(601)
    lp = 0.0
    for i in range(n):
        t = i / float(SR)
        noise = rng.uniform(-1.0, 1.0)
        lp = lp + 0.30 * (noise - lp)
        # Double metallic strike (0.00s and 0.09s) + low thud
        hit1 = math.exp(-t * 28.0) * (
            math.sin(2 * math.pi * 620 * t) * 0.35
            + math.sin(2 * math.pi * 1190 * t) * 0.28
            + lp * 0.45
        )
        t2 = max(0.0, t - 0.085)
        hit2 = (
            math.exp(-t2 * 20.0)
            * (
                math.sin(2 * math.pi * 510 * t2) * 0.32
                + math.sin(2 * math.pi * 980 * t2) * 0.24
            )
            if t >= 0.085
            else 0.0
        )
        thud = math.sin(2 * math.pi * (120 * math.exp(-t * 6.5)) * t) * math.exp(-t * 10.0) * 0.50
        mono[i] = (hit1 + hit2 + thud) * min(1.0, t / 0.004) * 0.85
    return apply_reverb(mono, decay=0.40, wet=0.28)


def gen_coin_sink(dur=0.55):
    """Resonant downward 'plop & sink' when spent money drops below the waterline."""
    n = int(SR * dur)
    mono = [0.0] * n
    phase = 0.0
    for i in range(n):
        t = i / float(SR)
        # Coin clink at onset then muffled underwater downward sweep
        clink = (
            math.sin(2 * math.pi * 1920 * t) * 0.22
            + math.sin(2 * math.pi * 2760 * t) * 0.14
        ) * math.exp(-t * 24.0)
        freq = 140.0 + 360.0 * math.exp(-t * 7.8)
        phase += 2.0 * math.pi * freq / SR
        plop = math.sin(phase) * math.exp(-t * 6.2) * 0.62
        mono[i] = (clink + plop) * min(1.0, t / 0.006) * 0.86
    return apply_reverb(mono, decay=0.46, wet=0.34)


def gen_snip_free(dur=0.52):
    """Crisp metallic scissors 'ka-cha!' snip + airy liberation shimmer."""
    n = int(SR * dur)
    mono = [0.0] * n
    rng = random.Random(603)
    hp_prev = 0.0
    for i in range(n):
        t = i / float(SR)
        noise = rng.uniform(-1.0, 1.0)
        hp = noise - 0.85 * hp_prev
        hp_prev = noise
        # Blade scrape + crisp snap at t=0.055s
        blade = hp * math.exp(-t * 48.0) * 0.35
        t_snap = max(0.0, t - 0.055)
        snap = (
            (
                hp * 0.55
                + math.sin(2 * math.pi * 1840 * t_snap) * 0.34
                + math.sin(2 * math.pi * 3120 * t_snap) * 0.24
            )
            * math.exp(-t_snap * 42.0)
            if t >= 0.055
            else 0.0
        )
        # Upward relief chime after snap
        t_air = max(0.0, t - 0.075)
        air = (
            (
                math.sin(2 * math.pi * 659.25 * t_air) * 0.22
                + math.sin(2 * math.pi * 987.77 * t_air) * 0.18
            )
            * math.exp(-t_air * 6.5)
            if t >= 0.075
            else 0.0
        )
        mono[i] = (blade + snap + air) * min(1.0, t / 0.003) * 0.90
    return apply_reverb(mono, decay=0.44, wet=0.30)


def gen_clarity_chime(dur=1.22):
    """Warm radiant major-9th bell shimmer for stamps and breakout takeaways."""
    n = int(SR * dur)
    mono = [0.0] * n
    freqs = [523.25, 659.25, 783.99, 987.77, 1318.51]
    for idx, f in enumerate(freqs):
        onset = idx * 0.024
        for i in range(int(onset * SR), n):
            t = i / float(SR) - onset
            env = min(1.0, t / 0.008) * math.exp(-t * (2.5 + idx * 0.30))
            mono[i] += math.sin(2.0 * math.pi * f * t) * env * (0.21 - idx * 0.02)
    return apply_reverb(mono, decay=0.58, wet=0.40)


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    for name, fn in [
        ("chain_clank.wav", gen_chain_clank),
        ("coin_sink.wav", gen_coin_sink),
        ("snip_free.wav", gen_snip_free),
        ("clarity_chime.wav", gen_clarity_chime),
    ]:
        l, r = fn()
        write_stereo_wav(os.path.join(OUT_DIR, name), l, r)
    print("Generated Sunk Cost SFX in", OUT_DIR)
