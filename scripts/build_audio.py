#!/usr/bin/env python3
"""
《陰司查賬》多層次實體建模民俗音效與環境聲景製作管線
嚴禁簡單單音合成：所有 SFX 與 BGM 皆由多組物理聲學層（木質模態共鳴、
Karplus-Strong 古琴撥弦、多顆粒宣紙摩擦、銅磬非諧波泛音、二胡共振峰拉弦、
立體聲古宅空間殘響卷積）混合渲染，並透過 FFmpeg 編碼為輕量高品質 MP3 供手機與平板流暢播放。
"""

import os
import subprocess
import wave
import numpy as np

SR = 44100
RNG = np.random.default_rng(1898)


def normalize(stereo: np.ndarray, peak: float = 0.88) -> np.ndarray:
    m = np.max(np.abs(stereo))
    if m < 1e-9:
        return stereo
    return stereo * (peak / m)


def to_stereo(mono: np.ndarray, pan: float = 0.0) -> np.ndarray:
    """pan in [-1, 1]"""
    angle = (pan + 1.0) * 0.25 * np.pi
    return np.stack([mono * np.cos(angle), mono * np.sin(angle)], axis=1)


def one_pole_lp(x: np.ndarray, cutoff: float) -> np.ndarray:
    rc = 1.0 / (2.0 * np.pi * max(cutoff, 20.0))
    dt = 1.0 / SR
    a = dt / (rc + dt)
    out = np.empty_like(x)
    y = 0.0
    for i in range(len(x)):
        y += a * (x[i] - y)
        out[i] = y
    return out


def fft_bandpass(x: np.ndarray, low_hz: float, high_hz: float, slope: float = 2.0) -> np.ndarray:
    n = len(x)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    spec = np.fft.rfft(x)
    hp = 1.0 / np.sqrt(1.0 + (low_hz / np.maximum(freqs, 1e-3)) ** (2 * slope))
    lp = 1.0 / np.sqrt(1.0 + (freqs / max(high_hz, 1.0)) ** (2 * slope))
    mask = hp * lp
    mask[0] = 0.0
    return np.fft.irfft(spec * mask, n=n)


def room_reverb(stereo: np.ndarray, decay_s: float = 1.1, wet: float = 0.34, dark_hz: float = 2600.0) -> np.ndarray:
    """古宅木構祠堂立體聲殘響（早期反射＋自然衰減立體聲尾音，透過 FFT 卷積快速計算）"""
    ir_len = int(SR * (decay_s + 0.35))
    t = np.arange(ir_len) / SR
    out = np.zeros((len(stereo) + ir_len - 1, 2), dtype=np.float64)

    # 早期木牆反射（不對稱左右延遲）
    early_taps_l = [(0.013, 0.55), (0.027, 0.40), (0.043, 0.30), (0.068, 0.22), (0.095, 0.16)]
    early_taps_r = [(0.017, 0.52), (0.031, 0.38), (0.051, 0.28), (0.074, 0.20), (0.103, 0.15)]

    for ch, taps in enumerate([early_taps_l, early_taps_r]):
        ir = RNG.standard_normal(ir_len) * np.exp(-t * (6.2 / max(decay_s, 0.2)))
        ir = fft_bandpass(ir, 110.0, dark_hz, slope=1.5)
        for sec, amp in taps:
            idx = int(sec * SR)
            if idx < ir_len:
                ir[idx] += amp
        ir /= (np.sqrt(np.sum(ir * ir)) + 1e-9)

        n_fft = 1 << int(np.ceil(np.log2(len(stereo) + ir_len - 1)))
        conv = np.fft.irfft(
            np.fft.rfft(stereo[:, ch], n_fft) * np.fft.rfft(ir, n_fft),
            n=n_fft,
        )[: len(out)]
        out[: len(stereo), ch] += stereo[:, ch] * (1.0 - wet)
        out[:, ch] += conv * wet
    return out


def modal_hit(duration: float, modes: list[tuple[float, float, float]], noise_burst_ms: float = 4.0) -> np.ndarray:
    """物理模態共鳴擊打：modes = [(freq_hz, amp, decay_rate), ...]"""
    n = int(SR * duration)
    t = np.arange(n) / SR
    sig = np.zeros(n, dtype=np.float64)
    for freq, amp, decay in modes:
        phase = RNG.uniform(0, 2 * np.pi)
        # 微小起振音高下墜模擬木／銅受擊形變
        f_inst = freq * (1.0 + 0.018 * np.exp(-t * 95.0))
        ph = phase + 2.0 * np.pi * np.cumsum(f_inst) / SR
        sig += amp * np.sin(ph) * np.exp(-t * decay)
    # 短促擊打瞬態噪音
    nb = int(SR * (noise_burst_ms / 1000.0))
    if nb > 4:
        burst = RNG.standard_normal(nb) * np.exp(-np.linspace(0, 5, nb))
        burst = fft_bandpass(burst, 900.0, 5200.0)
        sig[:nb] += burst * 0.45
    return sig


def karplus_guqin(freq: float, duration: float, brightness: float = 0.52, slide_ratio: float = 1.0) -> np.ndarray:
    """Karplus-Strong 物理建模古琴撥弦（含絲弦阻尼與微弱吟猱滑音）"""
    n = int(SR * duration)
    period = max(int(SR / freq), 16)
    buf = RNG.standard_normal(period)
    buf = fft_bandpass(buf, 120.0, 1800.0 + brightness * 2400.0)
    # 柔化撥弦指腹起音
    buf *= np.hanning(period) + 0.25
    out = np.zeros(n, dtype=np.float64)
    damp = 0.9965 if freq < 260 else 0.9945
    prev = 0.0
    for i in range(n):
        idx = i % period
        val = buf[idx]
        out[i] = val
        # 一階低通模擬絲弦高頻迅速衰減
        filtered = damp * ((1.0 - brightness) * val + brightness * prev)
        prev = val
        buf[idx] = filtered
    # 疊加琴箱木腔共鳴（210 Hz 與 460 Hz）
    t = np.arange(n) / SR
    body = fft_bandpass(out, 160.0, 580.0) * 0.45
    env = np.minimum(1.0, t / 0.008) * np.exp(-t * (1.2 / max(duration, 0.5)))
    sig = (out + body) * env
    if abs(slide_ratio - 1.0) > 0.001:
        # 微小古琴走手滑音重採樣
        curve = np.linspace(1.0, slide_ratio, n)
        pos = np.cumsum(curve)
        pos = np.clip(pos, 0, n - 1)
        sig = np.interp(pos, np.arange(n), sig)
    return sig


def bowed_erhu_swell(freq: float, duration: float, vibrato_hz: float = 4.6, vibrato_depth: float = 0.014) -> np.ndarray:
    """多層二胡／胡琴陰鬱拉弦（鋸齒泛音＋弓毛擦弦噪音＋琴筒雙共振峰濾波）"""
    n = int(SR * duration)
    t = np.arange(n) / SR
    vib = 1.0 + vibrato_depth * np.sin(2.0 * np.pi * vibrato_hz * t) * np.minimum(1.0, t / 1.2)
    drift = 1.0 - 0.015 * np.sin(2.0 * np.pi * 0.14 * t)
    ph = 2.0 * np.pi * np.cumsum(freq * vib * drift) / SR

    # 諧波疊加模擬弓弦黏滑振動
    raw = np.zeros(n, dtype=np.float64)
    for k in range(1, 10):
        raw += (1.0 / (k ** 1.18)) * np.sin(k * ph + k * 0.3)

    # 弓毛松香摩擦微噪
    rosin = fft_bandpass(RNG.standard_normal(n), 1400.0, 4200.0) * 0.14

    # 蛇皮琴筒共振峰（約 780 Hz 與 2150 Hz）
    f1 = fft_bandpass(raw + rosin, 580.0, 1080.0, slope=2.0) * 0.9
    f2 = fft_bandpass(raw + rosin, 1750.0, 2600.0, slope=2.0) * 0.45
    fund = fft_bandpass(raw, freq * 0.7, freq * 1.5, slope=2.0) * 0.75
    sig = f1 + f2 + fund

    env = np.sin(np.pi * np.clip(t / duration, 0, 1)) ** 1.4
    return sig * env


def water_drop(base_hz: float = 720.0, duration: float = 0.22) -> np.ndarray:
    """古井／更漏水滴（經典氣泡上揚滑頻＋銅盆微鳴）"""
    n = int(SR * duration)
    t = np.arange(n) / SR
    f = base_hz * (1.0 + 1.35 * (1.0 - np.exp(-t * 48.0)))
    ph = 2.0 * np.pi * np.cumsum(f) / SR
    drop = np.sin(ph) * np.exp(-t * 28.0) * np.minimum(1.0, t / 0.004)
    basin = modal_hit(duration, [(base_hz * 0.62, 0.25, 11.0), (base_hz * 1.71, 0.12, 16.0)], noise_burst_ms=2.0)
    return drop + basin * 0.35


def build_abacus(variant: int = 0) -> np.ndarray:
    pitch = 1.0 + (variant * 0.065 - 0.03)
    # 層 1+2：紫檀算珠撞擊模態共鳴
    main = modal_hit(
        0.16,
        [
            (1160 * pitch, 0.95, 42.0),
            (1820 * pitch, 0.70, 56.0),
            (2740 * pitch, 0.45, 78.0),
            (360 * pitch, 0.55, 28.0),
        ],
        noise_burst_ms=3.2,
    )
    # 層 3：竹檔微震回彈（13ms 與 24ms）
    bounce1 = modal_hit(0.08, [(1540 * pitch, 0.38, 65.0), (2420 * pitch, 0.22, 90.0)], noise_burst_ms=2.0)
    bounce2 = modal_hit(0.06, [(1960 * pitch, 0.18, 85.0)], noise_burst_ms=1.5)
    total = np.zeros(int(SR * 0.22), dtype=np.float64)
    total[: len(main)] += main
    d1 = int(0.013 * SR)
    total[d1 : d1 + len(bounce1)] += bounce1 * 0.52
    d2 = int(0.025 * SR)
    total[d2 : d2 + len(bounce2)] += bounce2 * 0.26
    stereo = to_stereo(total, pan=-0.12 + variant * 0.14)
    return normalize(room_reverb(stereo, decay_s=0.32, wet=0.22, dark_hz=3200.0))


def build_page_turn() -> np.ndarray:
    dur = 0.42
    n = int(SR * dur)
    t = np.arange(n) / SR
    noise_l = RNG.standard_normal(n)
    noise_r = RNG.standard_normal(n)
    # 層 1：指尖捻起粗宣紙邊角摩擦
    lift_env = np.exp(-((t - 0.055) / 0.032) ** 2)
    lift = fft_bandpass(noise_l, 2200.0, 5400.0) * lift_env * 0.75
    # 層 2：線裝紙頁翻過空氣的低中頻弧形風聲（左右立體聲移動）
    whoosh_env = np.exp(-((t - 0.19) / 0.085) ** 2)
    whoosh_l = fft_bandpass(noise_l, 380.0, 1450.0) * whoosh_env * np.linspace(1.0, 0.2, n)
    whoosh_r = fft_bandpass(noise_r, 420.0, 1650.0) * whoosh_env * np.linspace(0.2, 1.0, n)
    # 層 3：宣紙纖維折曲的微脆爆點
    crinkle = np.zeros(n)
    for ms in [45, 72, 115, 148, 176, 210, 245, 290, 325]:
        idx = int(ms * SR / 1000.0)
        ln = int(0.006 * SR)
        if idx + ln < n:
            crinkle[idx : idx + ln] += fft_bandpass(RNG.standard_normal(ln), 2800.0, 6800.0) * RNG.uniform(0.18, 0.42)
    # 層 4：紙頁落案輕拍
    settle = np.zeros(n)
    s_idx = int(0.31 * SR)
    thump = modal_hit(0.09, [(175.0, 0.55, 38.0), (410.0, 0.25, 55.0)], noise_burst_ms=4.5)
    settle[s_idx : min(n, s_idx + len(thump))] += thump[: max(0, n - s_idx)]

    stereo = np.stack([
        lift * 0.8 + whoosh_l + crinkle * 0.65 + settle * 0.45,
        lift * 0.4 + whoosh_r + crinkle * 0.75 + settle * 0.65,
    ], axis=1)
    return normalize(room_reverb(stereo, decay_s=0.35, wet=0.18, dark_hz=3000.0), peak=0.82)


def build_stamp() -> np.ndarray:
    dur = 1.35
    n = int(SR * dur)
    t = np.arange(n) / SR
    # 層 1：厚重官印砸落老榆木書案（低頻桌腔＋木擊）
    slam = modal_hit(
        0.38,
        [
            (66.0, 1.35, 14.0),
            (124.0, 1.05, 21.0),
            (248.0, 0.65, 32.0),
            (690.0, 0.48, 52.0),
            (1420.0, 0.25, 78.0),
        ],
        noise_burst_ms=8.0,
    )
    # 層 2：硃砂濕印泥壓紙與微抬吸黏聲（85ms 處）
    squelch_env = np.exp(-((t - 0.085) / 0.025) ** 2) + 0.55 * np.exp(-((t - 0.24) / 0.032) ** 2)
    squelch = fft_bandpass(RNG.standard_normal(n), 950.0, 2900.0) * squelch_env * 0.45
    # 層 3：陰司幽深銅磬暗鳴（因果落定）
    bell = modal_hit(
        dur,
        [
            (110.0, 0.52, 2.3),
            (165.0, 0.32, 2.9),
            (303.6, 0.24, 3.8),
            (594.0, 0.14, 5.2),
        ],
        noise_burst_ms=1.0,
    ) * (1.0 - np.exp(-t * 14.0))

    mono = np.zeros(n)
    mono[: len(slam)] += slam
    mono += squelch + bell * 0.55
    stereo = np.stack([mono, mono * 0.96], axis=1)
    return normalize(room_reverb(stereo, decay_s=1.35, wet=0.38, dark_hz=2200.0), peak=0.92)


def build_lamp() -> np.ndarray:
    dur = 0.68
    n = int(SR * dur)
    t = np.arange(n) / SR
    # 層 1：黃銅撥芯金屬輕響
    click = modal_hit(0.08, [(2850.0, 0.55, 72.0), (4320.0, 0.35, 95.0)], noise_burst_ms=2.0)
    # 層 2：火苗竄起溫熱氣流
    whoosh_env = np.exp(-((t - 0.16) / 0.09) ** 2)
    whoosh = fft_bandpass(RNG.standard_normal(n), 180.0, 920.0) * whoosh_env * 0.95
    # 層 3：燈油細碎爆裂聲
    crackle = np.zeros(n)
    for ms in [95, 140, 210, 285, 390, 510]:
        idx = int(ms * SR / 1000.0)
        ln = int(0.008 * SR)
        if idx + ln < n:
            crackle[idx : idx + ln] += fft_bandpass(RNG.standard_normal(ln), 2400.0, 6500.0) * RNG.uniform(0.25, 0.6)
    mono = whoosh + crackle
    mono[: len(click)] += click * 0.7
    stereo = to_stereo(mono, pan=0.18)
    return normalize(room_reverb(stereo, decay_s=0.45, wet=0.22, dark_hz=2800.0), peak=0.84)


def build_contradiction() -> np.ndarray:
    dur = 1.6
    n = int(SR * dur)
    t = np.arange(n) / SR
    # 層 1：硃砂狼毫劃過宣紙勾連紅線
    brush_env = np.exp(-((t - 0.12) / 0.075) ** 2)
    brush = fft_bandpass(RNG.standard_normal(n), 1400.0, 4200.0) * brush_env * 0.65
    # 層 2：古琴緊張雙音（D3 + A3 + 暗帶 Eb4 滑音）
    q1 = karplus_guqin(146.83, dur, brightness=0.58)
    q2 = karplus_guqin(220.00, dur, brightness=0.54)
    q3 = karplus_guqin(311.13, dur * 0.85, brightness=0.48, slide_ratio=0.985)
    # 層 3：清冷銅磬共鳴
    chime = modal_hit(
        dur,
        [(440.0, 0.42, 2.6), (1214.0, 0.22, 4.2), (2376.0, 0.10, 6.8)],
        noise_burst_ms=2.0,
    )
    left = brush * 0.9 + q1 * 0.85 + chime * 0.45
    right = brush * 0.55 + q2 * 0.85 + chime * 0.55
    d3 = int(0.09 * SR)
    right[d3 : d3 + len(q3)] += q3 * 0.55
    left[d3 : d3 + len(q3)] += q3 * 0.35
    stereo = np.stack([left, right], axis=1)
    return normalize(room_reverb(stereo, decay_s=1.45, wet=0.40, dark_hz=2800.0), peak=0.90)


def build_verify_ok() -> np.ndarray:
    dur = 1.9
    n = int(SR * dur)
    out = np.zeros((n, 2), dtype=np.float64)
    # 層 1：三聲連撥算盤歸位
    for i, sec in enumerate([0.0, 0.085, 0.165]):
        clack = build_abacus(i) * 0.55
        idx = int(sec * SR)
        end = min(n, idx + len(clack))
        out[idx:end] += clack[: end - idx]
    # 層 2：五聲銅磬與古琴和鳴（D3 - A3 - D4）
    for sec, freq, pan in [(0.24, 146.83, -0.25), (0.34, 220.0, 0.22), (0.48, 293.66, 0.0)]:
        idx = int(sec * SR)
        ln = n - idx
        g = karplus_guqin(freq, ln / SR, brightness=0.55)
        out[idx:] += to_stereo(g * 0.62, pan=pan)
    chime = modal_hit(1.5, [(587.33, 0.38, 2.2), (1621.0, 0.18, 3.8), (880.0, 0.20, 2.8)], noise_burst_ms=2.0)
    c_idx = int(0.36 * SR)
    out[c_idx : min(n, c_idx + len(chime))] += to_stereo(chime[: n - c_idx] * 0.5, pan=0.05)
    return normalize(room_reverb(out, decay_s=1.4, wet=0.38, dark_hz=2900.0), peak=0.88)


def build_verify_fail() -> np.ndarray:
    dur = 0.85
    n = int(SR * dur)
    out = np.zeros((n, 2), dtype=np.float64)
    # 層 1：兩下沉悶空木梆子示警
    for sec, f in [(0.0, 420.0), (0.14, 375.0)]:
        hit = modal_hit(0.22, [(f, 0.85, 28.0), (f * 1.92, 0.42, 46.0)], noise_burst_ms=4.0)
        idx = int(sec * SR)
        out[idx : min(n, idx + len(hit))] += to_stereo(hit[: n - idx], pan=-0.1)
    # 層 2：低沉不協和拉弦微顫
    erhu = bowed_erhu_swell(155.56, 0.72, vibrato_hz=6.2, vibrato_depth=0.02)
    out[int(0.08 * SR) : int(0.08 * SR) + len(erhu)] += to_stereo(erhu * 0.52, pan=0.12)
    return normalize(room_reverb(out, decay_s=0.8, wet=0.32, dark_hz=2000.0), peak=0.84)


def build_clapper() -> np.ndarray:
    """子夜打更：棗木梆子「篤——篤篤」＋遠處低鑼＋夜風"""
    dur = 2.6
    n = int(SR * dur)
    t = np.arange(n) / SR
    out = np.zeros((n, 2), dtype=np.float64)
    # 層 1：棗木打更梆子（空腔木質雙模態）
    for sec, amp, pan in [(0.08, 1.0, -0.30), (0.72, 0.92, -0.26), (0.94, 0.86, -0.22)]:
        knock = modal_hit(
            0.28,
            [(760.0, 1.0, 22.0), (1415.0, 0.68, 34.0), (2290.0, 0.30, 58.0), (310.0, 0.35, 19.0)],
            noise_burst_ms=3.5,
        ) * amp
        idx = int(sec * SR)
        out[idx : min(n, idx + len(knock))] += to_stereo(knock[: n - idx], pan=pan)
    # 層 2：遠處低沉銅鑼尾音（1.18 秒）
    g_idx = int(1.15 * SR)
    g_len = n - g_idx
    gt = np.arange(g_len) / SR
    gong = np.zeros(g_len)
    for freq, amp, dec in [(142.0, 0.8, 1.3), (208.0, 0.55, 1.7), (319.0, 0.42, 2.3), (487.0, 0.25, 3.1)]:
        bend = freq * (1.0 - 0.03 * np.exp(-gt * 5.0))
        gong += amp * np.sin(2.0 * np.pi * np.cumsum(bend) / SR) * np.exp(-gt * dec)
    gong += fft_bandpass(RNG.standard_normal(g_len), 350.0, 1400.0) * np.exp(-gt * 4.5) * 0.25
    out[g_idx:] += to_stereo(gong * 0.55, pan=0.28)
    # 層 3：穿巷陰風
    wind_env = np.sin(np.pi * np.clip(t / dur, 0, 1))
    out[:, 0] += fft_bandpass(RNG.standard_normal(n), 180.0, 620.0) * wind_env * 0.16
    out[:, 1] += fft_bandpass(RNG.standard_normal(n), 210.0, 680.0) * wind_env * 0.16
    return normalize(room_reverb(out, decay_s=1.8, wet=0.44, dark_hz=2300.0), peak=0.90)


def build_dialogue_brush() -> np.ndarray:
    dur = 0.095
    n = int(SR * dur)
    t = np.arange(n) / SR
    wood = modal_hit(dur, [(540.0, 0.6, 75.0), (1180.0, 0.32, 95.0)], noise_burst_ms=2.2)
    paper = fft_bandpass(RNG.standard_normal(n), 1800.0, 4400.0) * np.exp(-t * 48.0) * 0.35
    stereo = to_stereo(wood + paper, pan=0.04)
    return normalize(room_reverb(stereo, decay_s=0.16, wet=0.15, dark_hz=2600.0), peak=0.65)


def build_anomaly_shift() -> np.ndarray:
    dur = 2.4
    n = int(SR * dur)
    t = np.arange(n) / SR
    out = np.zeros((n, 2), dtype=np.float64)
    # 層 1：詭異胡琴下行滑音
    e1 = bowed_erhu_swell(277.18, 2.1, vibrato_hz=5.4, vibrato_depth=0.022)
    e2 = bowed_erhu_swell(293.66, 2.0, vibrato_hz=4.1, vibrato_depth=0.018)
    out[: len(e1)] += to_stereo(e1 * 0.65, pan=-0.25)
    out[int(0.18 * SR) : int(0.18 * SR) + len(e2)] += to_stereo(e2 * 0.55, pan=0.28)
    # 層 2：古井陰冷水滴回響
    for sec, hz, pan in [(0.42, 680.0, -0.35), (1.05, 810.0, 0.32), (1.58, 620.0, -0.10)]:
        d = water_drop(hz, 0.28)
        idx = int(sec * SR)
        out[idx : min(n, idx + len(d))] += to_stereo(d * 0.5, pan=pan)
    # 層 3：紙燈籠沙沙陰風
    wind = np.sin(np.pi * np.clip(t / dur, 0, 1))
    out[:, 0] += fft_bandpass(RNG.standard_normal(n), 320.0, 1300.0) * wind * 0.20
    out[:, 1] += fft_bandpass(RNG.standard_normal(n), 360.0, 1450.0) * wind * 0.20
    return normalize(room_reverb(out, decay_s=1.9, wet=0.48, dark_hz=2100.0), peak=0.88)


def make_seamless_loop(stereo: np.ndarray, fade_s: float = 2.0) -> np.ndarray:
    """無縫循環交疊淡化，避免循環接縫爆音"""
    fade_n = int(SR * fade_s)
    body_n = len(stereo) - fade_n
    out = stereo[:body_n].copy()
    w = np.linspace(0.0, 1.0, fade_n)[:, None]
    out[:fade_n] = out[:fade_n] * w + stereo[body_n:] * (1.0 - w)
    return out


def build_bgm_day() -> np.ndarray:
    total_s = 26.0
    n = int(SR * total_s)
    t = np.arange(n) / SR
    out = np.zeros((n, 2), dtype=np.float64)

    # 層 1：山村陰霧微風與屋簷細雨
    swell_l = 0.65 + 0.35 * np.sin(2.0 * np.pi * t / 12.0)
    swell_r = 0.65 + 0.35 * np.cos(2.0 * np.pi * t / 12.0 + 0.7)
    out[:, 0] += fft_bandpass(RNG.standard_normal(n), 140.0, 950.0) * swell_l * 0.12
    out[:, 1] += fft_bandpass(RNG.standard_normal(n), 160.0, 1020.0) * swell_r * 0.12
    out[:, 0] += fft_bandpass(RNG.standard_normal(n), 2200.0, 5200.0) * 0.025
    out[:, 1] += fft_bandpass(RNG.standard_normal(n), 2100.0, 5000.0) * 0.025

    # 層 2：稀疏古琴羽調散音（D 羽調：D3, F3, G3, A3, C4, D4）
    notes = [
        (1.2, 146.83, 4.2, -0.25, 0.48),
        (4.1, 220.00, 3.8, 0.22, 0.42),
        (6.8, 174.61, 4.0, -0.15, 0.45),
        (10.5, 196.00, 3.6, 0.18, 0.40),
        (13.2, 146.83, 4.6, -0.28, 0.50),
        (16.9, 261.63, 3.4, 0.25, 0.36),
        (19.4, 220.00, 4.2, -0.10, 0.44),
        (22.1, 174.61, 3.5, 0.15, 0.38),
    ]
    for sec, freq, dur, pan, amp in notes:
        g = karplus_guqin(freq, dur, brightness=0.45, slide_ratio=0.994 if freq > 200 else 1.0)
        idx = int(sec * SR)
        end = min(n, idx + len(g))
        out[idx:end] += to_stereo(g[: end - idx] * amp, pan=pan)

    # 層 3：遠處宗祠低沉銅鐘回響
    for sec in [2.5, 14.8]:
        bell = modal_hit(4.5, [(146.83, 0.30, 0.85), (405.2, 0.12, 1.4), (293.66, 0.14, 1.1)], noise_burst_ms=1.5)
        idx = int(sec * SR)
        end = min(n, idx + len(bell))
        out[idx:end] += to_stereo(bell[: end - idx] * 0.32, pan=0.35)

    out = room_reverb(out, decay_s=1.8, wet=0.42, dark_hz=2300.0)[:n]
    return normalize(make_seamless_loop(out, fade_s=2.0), peak=0.72)


def build_bgm_night() -> np.ndarray:
    total_s = 26.0
    n = int(SR * total_s)
    t = np.arange(n) / SR
    out = np.zeros((n, 2), dtype=np.float64)

    # 層 1：帳房低頻陰鬱暗湧（D2 + A2 微弱老木共振）
    drone = (
        0.16 * np.sin(2.0 * np.pi * 73.42 * t + 0.3 * np.sin(2.0 * np.pi * 0.08 * t))
        + 0.10 * np.sin(2.0 * np.pi * 110.0 * t + 0.2 * np.cos(2.0 * np.pi * 0.06 * t))
    ) * (0.75 + 0.25 * np.sin(2.0 * np.pi * t / 12.0))
    out[:, 0] += drone
    out[:, 1] += drone * 0.96

    # 層 2：窗紙夜風與油燈微弱暖雜音
    out[:, 0] += fft_bandpass(RNG.standard_normal(n), 120.0, 520.0) * (0.09 + 0.04 * np.sin(2 * np.pi * t / 8.0))
    out[:, 1] += fft_bandpass(RNG.standard_normal(n), 130.0, 560.0) * (0.09 + 0.04 * np.cos(2 * np.pi * t / 8.0))
    # 油燈細微燈芯爆裂點
    for sec in np.linspace(0.9, 24.3, 19):
        idx = int((sec + RNG.uniform(-0.2, 0.2)) * SR)
        ln = int(0.007 * SR)
        if 0 <= idx and idx + ln < n:
            pop = fft_bandpass(RNG.standard_normal(ln), 2400.0, 6200.0) * RNG.uniform(0.07, 0.16)
            out[idx : idx + ln] += to_stereo(pop, pan=0.45)

    # 層 3：銅壺更漏滴水（固定節奏帶細微起伏）
    for sec in np.arange(1.6, 24.5, 3.2):
        d = water_drop(RNG.uniform(620.0, 740.0), 0.30)
        idx = int(sec * SR)
        end = min(n, idx + len(d))
        out[idx:end] += to_stereo(d[: end - idx] * 0.26, pan=-0.42)

    # 層 4：極低沉古琴泛音點綴
    for sec, freq, pan in [(3.8, 293.66, 0.20), (11.6, 220.0, -0.22), (18.9, 261.63, 0.15)]:
        g = karplus_guqin(freq, 4.2, brightness=0.35)
        idx = int(sec * SR)
        end = min(n, idx + len(g))
        out[idx:end] += to_stereo(g[: end - idx] * 0.28, pan=pan)

    out = room_reverb(out, decay_s=2.0, wet=0.45, dark_hz=2000.0)[:n]
    return normalize(make_seamless_loop(out, fade_s=2.0), peak=0.72)


def build_bgm_anomaly() -> np.ndarray:
    """動態疊加的異變聲軌：隨帳亂度升高漸入的詭異胡琴拉弦與紙燈陰風"""
    total_s = 26.0
    n = int(SR * total_s)
    t = np.arange(n) / SR
    out = np.zeros((n, 2), dtype=np.float64)

    # 層 1：不安的長音二胡／胡琴（小二度與減五度陰森張力）
    phrases = [
        (1.0, 293.66, 7.5, -0.35, 0.36),
        (5.5, 311.13, 6.8, 0.38, 0.30),
        (12.2, 207.65, 8.2, -0.30, 0.34),
        (17.4, 220.00, 7.0, 0.32, 0.32),
    ]
    for sec, freq, dur, pan, amp in phrases:
        e = bowed_erhu_swell(freq, dur, vibrato_hz=4.8, vibrato_depth=0.016)
        idx = int(sec * SR)
        end = min(n, idx + len(e))
        out[idx:end] += to_stereo(e[: end - idx] * amp, pan=pan)

    # 層 2：紙錢與紙燈籠沙沙飄動
    flutter = 0.5 + 0.5 * np.sin(2.0 * np.pi * t * 0.42)
    out[:, 0] += fft_bandpass(RNG.standard_normal(n), 800.0, 2600.0) * flutter * 0.055
    out[:, 1] += fft_bandpass(RNG.standard_normal(n), 900.0, 2800.0) * (1.0 - flutter) * 0.055

    # 層 3：極低頻心跳／棺木悶響
    for sec in [4.0, 4.45, 13.5, 13.95, 21.0, 21.45]:
        thud = modal_hit(0.35, [(56.0, 0.85, 11.0), (112.0, 0.35, 18.0)], noise_burst_ms=3.0)
        idx = int(sec * SR)
        end = min(n, idx + len(thud))
        out[idx:end] += to_stereo(thud[: end - idx] * 0.38, pan=0.0)

    out = room_reverb(out, decay_s=2.4, wet=0.52, dark_hz=1900.0)[:n]
    return normalize(make_seamless_loop(out, fade_s=2.0), peak=0.72)


def save_mp3(stereo: np.ndarray, out_mp3: str, bitrate: str = "128k") -> None:
    os.makedirs(os.path.dirname(out_mp3), exist_ok=True)
    tmp_wav = out_mp3 + ".tmp.wav"
    pcm = np.clip(stereo, -1.0, 1.0)
    pcm16 = (pcm * 32767.0).astype(np.int16)
    with wave.open(tmp_wav, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm16.tobytes())

    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", tmp_wav, "-b:a", bitrate, out_mp3],
        check=True,
    )
    os.remove(tmp_wav)
    size_kb = os.path.getsize(out_mp3) / 1024.0
    print(f"[AUDIO OK] {os.path.basename(out_mp3)} ({size_kb:.1f} KB)")


def main() -> None:
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_dir = os.path.join(root, "public", "audio")

    sfx_jobs = [
        ("sfx_abacus_1.mp3", lambda: build_abacus(0), "128k"),
        ("sfx_abacus_2.mp3", lambda: build_abacus(1), "128k"),
        ("sfx_abacus_3.mp3", lambda: build_abacus(2), "128k"),
        ("sfx_page_turn.mp3", build_page_turn, "128k"),
        ("sfx_stamp.mp3", build_stamp, "160k"),
        ("sfx_lamp.mp3", build_lamp, "128k"),
        ("sfx_contradiction.mp3", build_contradiction, "160k"),
        ("sfx_verify_ok.mp3", build_verify_ok, "160k"),
        ("sfx_verify_fail.mp3", build_verify_fail, "128k"),
        ("sfx_clapper.mp3", build_clapper, "160k"),
        ("sfx_dialogue_brush.mp3", build_dialogue_brush, "128k"),
        ("sfx_anomaly_shift.mp3", build_anomaly_shift, "160k"),
        ("bgm_day.mp3", build_bgm_day, "128k"),
        ("bgm_night.mp3", build_bgm_night, "128k"),
        ("bgm_anomaly.mp3", build_bgm_anomaly, "128k"),
    ]

    for filename, builder, br in sfx_jobs:
        save_mp3(builder(), os.path.join(out_dir, filename), bitrate=br)

    print("All multi-layered folkloric audio assets built successfully!")


if __name__ == "__main__":
    main()
