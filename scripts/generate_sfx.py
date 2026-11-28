import math
import os
import random
import struct
import wave

SR = 44100


def write_wav(path, samples):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        frames = bytearray()
        for s in samples:
            clamped = max(-0.98, min(0.98, s))
            frames.extend(struct.pack("<h", int(clamped * 32767)))
        wf.writeframes(bytes(frames))


def gen_swipe_up(dur=0.22):
    """Crisp modern UI upward swipe whoosh."""
    n = int(SR * dur)
    out = []
    rng = random.Random(42)
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        env = math.sin(math.pi * p) ** 1.4
        # Rising pitch subtle sine + filtered noise
        freq = 280 + 780 * (p ** 1.6)
        tone = math.sin(2 * math.pi * freq * t) * 0.22
        noise = rng.uniform(-1, 1)
        alpha = 0.08 + 0.25 * p
        lp = lp + alpha * (noise - lp)
        out.append((tone + lp * 0.45) * env * 0.65)
    return out


def gen_gold_jackpot(dur=0.65):
    """Bright shimmering golden reward chime (C6-E6-G6-C7 arpeggio sparkle)."""
    n = int(SR * dur)
    out = [0.0] * n
    notes = [
        (1046.50, 0.00, 0.45, 0.34),  # C6
        (1318.51, 0.045, 0.48, 0.32),  # E6
        (1567.98, 0.09, 0.50, 0.30),  # G6
        (2093.00, 0.135, 0.50, 0.26),  # C7
    ]
    for freq, start, ndur, amp in notes:
        s0 = int(start * SR)
        for j in range(int(ndur * SR)):
            idx = s0 + j
            if idx >= n:
                break
            t = j / SR
            attack = min(1.0, t / 0.006)
            decay = math.exp(-t * 7.5)
            val = (
                math.sin(2 * math.pi * freq * t)
                + 0.35 * math.sin(2 * math.pi * freq * 2 * t) * math.exp(-t * 14)
            )
            out[idx] += val * attack * decay * amp
    return out


def gen_dull_pop(dur=0.14):
    """Soft muted button tap / dull fixed reward pop."""
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        freq = 320 * math.exp(-t * 18) + 120
        env = min(1.0, t / 0.004) * math.exp(-t * 28)
        out.append(math.sin(2 * math.pi * freq * t) * env * 0.55)
    return out


def gen_slot_lever(dur=0.45):
    """Mechanical slot machine latch + quick reel tick cascade."""
    n = int(SR * dur)
    out = [0.0] * n
    clicks = [0.0, 0.06, 0.11, 0.16, 0.21, 0.27, 0.34]
    rng = random.Random(7)
    for ci, ctime in enumerate(clicks):
        s0 = int(ctime * SR)
        clen = int(0.032 * SR)
        base_f = 520 + ci * 95
        for j in range(clen):
            idx = s0 + j
            if idx >= n:
                break
            t = j / SR
            env = math.exp(-t * 95)
            body = math.sin(2 * math.pi * base_f * t) * 0.5
            metallic = math.sin(2 * math.pi * base_f * 2.7 * t) * 0.28
            snap = rng.uniform(-1, 1) * math.exp(-t * 240) * 0.4
            out[idx] += (body + metallic + snap) * env * 0.55
    return out


def gen_dopamine_pulse(dur=0.16):
    """Crisp high-tech oscilloscope spike blip."""
    n = int(SR * dur)
    out = []
    for i in range(n):
        t = i / SR
        p = t / dur
        freq = 640 + 620 * p
        env = min(1.0, t / 0.008) * math.exp(-t * 22)
        out.append(math.sin(2 * math.pi * freq * t) * env * 0.38)
    return out


def gen_transition_whoosh(dur=0.35):
    """Smooth low-end tech scene transition sweep."""
    n = int(SR * dur)
    out = []
    rng = random.Random(99)
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        env = math.sin(math.pi * p) ** 1.6
        sub = math.sin(2 * math.pi * (95 + 110 * math.sin(math.pi * p)) * t) * 0.35
        noise = rng.uniform(-1, 1)
        alpha = 0.04 + 0.16 * math.sin(math.pi * p)
        lp = lp + alpha * (noise - lp)
        out.append((sub + lp * 0.5) * env * 0.6)
    return out


def gen_ambient_bed(dur=56.0):
    """Subtle dark-tech minimal pulse & warm sub-pad background bed (very quiet so voice shines)."""
    n = int(SR * dur)
    out = [0.0] * n
    # Soft dark chord: D2 (73.42), A2 (110.0), F3 (174.61), C4 (261.63)
    freqs = [(73.42, 0.30), (110.0, 0.22), (174.61, 0.12), (261.63, 0.06)]
    bpm = 112.0
    beat_sec = 60.0 / bpm
    for i in range(n):
        t = i / SR
        # Gentle slow breathing pad
        pad = 0.0
        for f, amp in freqs:
            lfo = 0.78 + 0.22 * math.sin(2 * math.pi * 0.11 * t + f * 0.03)
            pad += math.sin(2 * math.pi * f * t) * amp * lfo
        # Subtle soft eighth-note tech pulse
        bpos = (t % (beat_sec / 2)) / (beat_sec / 2)
        pulse_env = math.exp(-bpos * 14.0)
        step = int(t / (beat_sec / 2)) % 8
        pulse_f = [293.66, 349.23, 440.0, 349.23, 293.66, 329.63, 392.0, 329.63][step]
        pulse = math.sin(2 * math.pi * pulse_f * t) * pulse_env * 0.055
        # Soft fade in/out
        fade_in = min(1.0, t / 1.5)
        fade_out = min(1.0, (dur - t) / 2.0)
        out[i] = (pad * 0.16 + pulse) * fade_in * fade_out
    return out


def main():
    sfx_dir = os.path.join("public", "sfx")
    os.makedirs(sfx_dir, exist_ok=True)
    items = {
        "swipe_up.wav": gen_swipe_up(),
        "gold_jackpot.wav": gen_gold_jackpot(),
        "dull_pop.wav": gen_dull_pop(),
        "slot_lever.wav": gen_slot_lever(),
        "dopamine_pulse.wav": gen_dopamine_pulse(),
        "transition_whoosh.wav": gen_transition_whoosh(),
        "ambient_bed.wav": gen_ambient_bed(),
    }
    for name, samples in items.items():
        path = os.path.join(sfx_dir, name)
        write_wav(path, samples)
        print(f"Generated {path} ({len(samples)/SR:.2f}s)")


if __name__ == "__main__":
    main()
