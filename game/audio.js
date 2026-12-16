/**
 * Procedural WebAudio synthesizer for Odd One In.
 * Produces tactile marimba/chime feedback with zero external audio assets.
 */

const PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 987.77, 1046.5, 1174.66];

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, { type = "sine", start = 0, duration = 0.16, gain = 0.14, slideTo = null } = {}) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + start;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playFound(streak = 1) {
    const idx = Math.min(Math.max(0, streak - 1), PENTATONIC_HZ.length - 1);
    const root = PENTATONIC_HZ[idx];
    this.playTone(root, { type: "triangle", start: 0, duration: 0.15, gain: 0.16 });
    this.playTone(root * 1.25, { type: "sine", start: 0.065, duration: 0.22, gain: 0.13 });
  }

  playMiss() {
    this.playTone(215, { type: "triangle", start: 0, duration: 0.14, gain: 0.14, slideTo: 130 });
    this.playTone(150, { type: "sine", start: 0.07, duration: 0.14, gain: 0.11, slideTo: 98 });
  }

  playHint() {
    this.playTone(659.25, { type: "sine", start: 0, duration: 0.18, gain: 0.1 });
    this.playTone(987.77, { type: "sine", start: 0.09, duration: 0.26, gain: 0.11 });
  }

  playComplete() {
    const chord = [523.25, 659.25, 783.99, 1046.5, 1174.66];
    chord.forEach((hz, i) => {
      this.playTone(hz, { type: "triangle", start: i * 0.075, duration: 0.34, gain: 0.13 });
    });
  }

  playClick() {
    this.playTone(460, { type: "sine", start: 0, duration: 0.045, gain: 0.06, slideTo: 380 });
  }
}
