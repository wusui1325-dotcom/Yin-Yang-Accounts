/**
 * 《陰司查賬》多層次動態音訊引擎
 * 載入經物理建模與古宅空間殘響預渲染之立體聲 MP3 音軌，
 * 支援：
 * 1. 日／夜環境聲景平滑淡入淡出
 * 2. 隨村落「帳亂度」動態疊加詭異二胡／紙燈異變聲軌（三軌混音）
 * 3. 算盤多變體隨機輪播＋欄位立體聲聲像（stereo panning）＋微幅音高變化
 * 4. 手機端（iOS Safari / Android Chrome）首次觸控自動解鎖 AudioContext
 */

export type SfxName =
  | 'abacus'
  | 'page_turn'
  | 'stamp'
  | 'lamp'
  | 'contradiction'
  | 'verify_ok'
  | 'verify_fail'
  | 'clapper'
  | 'dialogue_brush'
  | 'anomaly_shift';

export type BgmMode = 'none' | 'day' | 'night';

const AUDIO_FILES: Record<string, string> = {
  abacus_1: './audio/sfx_abacus_1.mp3',
  abacus_2: './audio/sfx_abacus_2.mp3',
  abacus_3: './audio/sfx_abacus_3.mp3',
  page_turn: './audio/sfx_page_turn.mp3',
  stamp: './audio/sfx_stamp.mp3',
  lamp: './audio/sfx_lamp.mp3',
  contradiction: './audio/sfx_contradiction.mp3',
  verify_ok: './audio/sfx_verify_ok.mp3',
  verify_fail: './audio/sfx_verify_fail.mp3',
  clapper: './audio/sfx_clapper.mp3',
  dialogue_brush: './audio/sfx_dialogue_brush.mp3',
  anomaly_shift: './audio/sfx_anomaly_shift.mp3',
  bgm_day: './audio/bgm_day.mp3',
  bgm_night: './audio/bgm_night.mp3',
  bgm_anomaly: './audio/bgm_anomaly.mp3',
};

interface LoopStem {
  source: AudioBufferSourceNode | null;
  gain: GainNode;
}

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private buffers = new Map<string, AudioBuffer>();
  private loading = new Map<string, Promise<AudioBuffer | null>>();
  private stems: Partial<Record<'day' | 'night' | 'anomaly', LoopStem>> = {};
  private bgmMode: BgmMode = 'none';
  private anomalyLevel = 0;
  private muted = false;
  private unlocked = false;
  private abacusCounter = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.88;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (!this.unlocked) {
      this.unlocked = true;
      // 預載核心常用音效與聲景
      void this.preloadCore();
    }
    if (this.bgmMode !== 'none') {
      void this.syncBgmStems();
    }
  }

  private async preloadCore(): Promise<void> {
    const priority = ['dialogue_brush', 'page_turn', 'lamp', 'bgm_day', 'bgm_night'];
    for (const k of priority) {
      await this.loadBuffer(k);
    }
    if (this.bgmMode !== 'none') {
      await this.syncBgmStems();
    }
    const rest = Object.keys(AUDIO_FILES).filter((k) => !priority.includes(k));
    for (const k of rest) {
      await this.loadBuffer(k);
    }
  }

  private async loadBuffer(key: string): Promise<AudioBuffer | null> {
    if (this.buffers.has(key)) return this.buffers.get(key)!;
    if (this.loading.has(key)) return this.loading.get(key)!;

    const url = AUDIO_FILES[key];
    if (!url) return null;

    const p = (async () => {
      try {
        const ctx = this.ensureContext();
        if (!ctx) return null;
        const resp = await fetch(url);
        if (!resp.ok) return null;
        const arr = await resp.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        this.buffers.set(key, decoded);
        return decoded;
      } catch {
        return null;
      } finally {
        this.loading.delete(key);
      }
    })();

    this.loading.set(key, p);
    return p;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.88, now, 0.06);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setSceneAudio(mode: BgmMode, anomaly: number): void {
    this.bgmMode = mode;
    this.anomalyLevel = Math.max(0, Math.min(10, anomaly));
    if (this.unlocked) {
      void this.syncBgmStems();
    }
  }

  private async startStemIfNeeded(
    stemKey: 'day' | 'night' | 'anomaly',
    bufferKey: string
  ): Promise<LoopStem | null> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return null;

    let stem = this.stems[stemKey];
    if (!stem) {
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      gain.connect(this.masterGain);
      stem = { source: null, gain };
      this.stems[stemKey] = stem;
    }

    if (!stem.source) {
      const buf = await this.loadBuffer(bufferKey);
      if (!buf || !this.ctx) return stem;
      if (stem.source) return stem;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.connect(stem.gain);
      src.start(0);
      stem.source = src;
    }
    return stem;
  }

  private async syncBgmStems(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const [dayStem, nightStem, anomalyStem] = await Promise.all([
      this.startStemIfNeeded('day', 'bgm_day'),
      this.startStemIfNeeded('night', 'bgm_night'),
      this.startStemIfNeeded('anomaly', 'bgm_anomaly'),
    ]);

    const dayVol = this.bgmMode === 'day' ? 0.42 : 0.0;
    const nightVol = this.bgmMode === 'night' ? 0.48 : 0.0;
    // 帳亂度 >= 2 時逐步喚醒二胡／紙燈異變層，越晚越詭異
    const anomRatio =
      this.bgmMode === 'none'
        ? 0
        : this.anomalyLevel <= 1
        ? 0.03
        : Math.min(0.55, 0.08 + (this.anomalyLevel / 10) * 0.46);

    if (dayStem) {
      dayStem.gain.gain.cancelScheduledValues(now);
      dayStem.gain.gain.setTargetAtTime(dayVol, now, 0.75);
    }
    if (nightStem) {
      nightStem.gain.gain.cancelScheduledValues(now);
      nightStem.gain.gain.setTargetAtTime(nightVol, now, 0.75);
    }
    if (anomalyStem) {
      anomalyStem.gain.gain.cancelScheduledValues(now);
      anomalyStem.gain.gain.setTargetAtTime(anomRatio, now, 1.1);
    }
  }

  public playSfx(
    name: SfxName,
    options?: { pan?: number; volume?: number; pitchJitter?: number }
  ): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    let key: string = name;
    if (name === 'abacus') {
      this.abacusCounter = (this.abacusCounter + 1) % 3;
      key = `abacus_${this.abacusCounter + 1}`;
    }

    void this.loadBuffer(key).then((buf) => {
      if (!buf || !this.ctx || !this.masterGain || this.muted) return;
      const src = this.ctx.createBufferSource();
      src.buffer = buf;

      const jitter = options?.pitchJitter ?? (name === 'abacus' || name === 'dialogue_brush' ? 0.04 : 0.015);
      src.playbackRate.value = 1 + (Math.random() * 2 - 1) * jitter;

      const gain = this.ctx.createGain();
      const defaultVol: Record<SfxName, number> = {
        abacus: 0.78,
        page_turn: 0.68,
        stamp: 0.95,
        lamp: 0.65,
        contradiction: 0.88,
        verify_ok: 0.85,
        verify_fail: 0.76,
        clapper: 0.88,
        dialogue_brush: 0.36,
        anomaly_shift: 0.85,
      };
      gain.gain.value = options?.volume ?? defaultVol[name];

      if (typeof this.ctx.createStereoPanner === 'function' && options?.pan !== undefined) {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = Math.max(-0.85, Math.min(0.85, options.pan));
        src.connect(gain);
        gain.connect(panner);
        panner.connect(this.masterGain);
      } else {
        src.connect(gain);
        gain.connect(this.masterGain);
      }

      src.start(0);
    });
  }
}

export const soundEngine = new SoundEngine();
