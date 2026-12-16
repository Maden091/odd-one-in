// WebAudio procedural synthesizer for Odd One In (zero external audio files)

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, startOffset, duration, type = 'triangle', peakGain = 0.14, endFreq = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPopFound(streak = 1) {
    const semitoneLift = Math.min(streak - 1, 5) * 2;
    const scale = Math.pow(2, semitoneLift / 12);
    // Crisp marimba pop + rising chime
    this.playTone(440 * scale, 0, 0.09, 'sine', 0.16, 660 * scale);
    this.playTone(587.33 * scale, 0.055, 0.14, 'triangle', 0.14);
    this.playTone(880 * scale, 0.11, 0.22, 'sine', 0.12);
  }

  playMiss() {
    this.playTone(195, 0, 0.14, 'sawtooth', 0.1, 118);
    this.playTone(135, 0.07, 0.18, 'triangle', 0.11, 92);
  }

  playHint() {
    this.playTone(523.25, 0, 0.14, 'sine', 0.11);
    this.playTone(659.25, 0.09, 0.16, 'sine', 0.11);
    this.playTone(783.99, 0.18, 0.26, 'triangle', 0.1);
  }

  playClick() {
    this.playTone(520, 0, 0.05, 'triangle', 0.08, 700);
  }

  playWorldComplete() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, idx * 0.075, 0.28, idx % 2 === 0 ? 'triangle' : 'sine', 0.13);
    });
  }

  playTimeUp() {
    const notes = [392, 349.23, 311.13, 261.63];
    notes.forEach((n, idx) => {
      this.playTone(n, idx * 0.12, 0.24, 'triangle', 0.11);
    });
  }
}
