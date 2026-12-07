// Lamplight — tiny synthesized sounds (WebAudio only, no audio files):
// a soft pluck on pickup, a low click on use, a warm chime when the lamp
// lights, a distant foghorn at the end. Everything is guarded, so the game
// plays fully with sound unavailable.

export class SoundBank {
  constructor() {
    this.context = null;
  }

  // ensure() creates the audio context on the first user gesture; it is a
  // no-op (and never throws) when audio is unavailable.
  ensure() {
    if (this.context) {
      if (this.context.state === 'suspended') this.context.resume().catch(() => {});
      return;
    }
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      this.context = new AudioContext();
    } catch {
      this.context = null;
    }
  }

  // play(name) sounds one named event; unknown names and missing audio are silent.
  play(name) {
    if (!this.context) return;
    try {
      if (name === 'pickup') this.tone(660, 0.12, 'sine', 0.12);
      else if (name === 'use') this.tone(220, 0.08, 'square', 0.08);
      else if (name === 'select') this.tone(440, 0.05, 'sine', 0.06);
      else if (name === 'light') {
        this.tone(523, 0.35, 'sine', 0.12);
        this.tone(784, 0.45, 'sine', 0.1);
        this.foghorn();
      }
    } catch {
      // Sound is garnish: a failure here must never break the game.
    }
  }

  tone(frequency, seconds, type, volume) {
    const ctx = this.context;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + seconds);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + seconds);
  }

  foghorn() {
    const ctx = this.context;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(98, ctx.currentTime + 0.9);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.0);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.0);
  }
}
