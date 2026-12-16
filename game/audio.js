// Procedural WebAudio sound effects for Odd One In! (zero external audio files)

class SoundEngine {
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

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, startOffset, duration, type = 'triangle', volume = 0.14, endFreq = null) {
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
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playFind(streak = 1) {
    const boost = Math.min(streak - 1, 6) * 48;
    // Crisp rubber-stamp pop + ascending marimba chime
    this.playTone(320 + boost * 0.5, 0, 0.07, 'sine', 0.16, 620 + boost);
    this.playTone(540 + boost, 0.045, 0.16, 'triangle', 0.15, 550 + boost);
    this.playTone(810 + boost * 1.2, 0.11, 0.24, 'sine', 0.13);
  }

  playMiss() {
    // Soft comical hollow woodblock bonk
    this.playTone(210, 0, 0.11, 'sawtooth', 0.09, 130);
    this.playTone(145, 0.06, 0.14, 'triangle', 0.11, 92);
  }

  playHint() {
    // Gentle radar ping
    this.playTone(680, 0, 0.14, 'sine', 0.11, 920);
    this.playTone(920, 0.12, 0.22, 'sine', 0.09);
  }

  playClick() {
    this.playTone(460, 0, 0.045, 'triangle', 0.08, 540);
  }

  playComplete(won = true) {
    if (won) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => {
        this.playTone(f, idx * 0.085, 0.28, 'triangle', 0.14);
      });
    } else {
      const notes = [392.0, 349.23, 311.13, 261.63];
      notes.forEach((f, idx) => {
        this.playTone(f, idx * 0.11, 0.24, 'triangle', 0.11);
      });
    }
  }
}

export const sound = new SoundEngine();
