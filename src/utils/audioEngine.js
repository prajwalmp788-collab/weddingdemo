/**
 * Gentle Web Audio API ambient soundtrack inspired by Indian Raga Yaman.
 * Plays a warm tanpura drone (D - A - D) with soft plucked harp/sitar-like notes
 * when no external MP3 file is configured in weddingConfig.music.src.
 */
class AmbientRagaEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.droneOscs = [];
    this.noteTimer = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.targetVolume = 0.42;
    this.step = 0;

    // Raga Yaman notes in D (Hz): Sa, Ga, Pa, Ma#, Dha, Ni, Sa', Ni, Dha, Pa, Ma#, Ga, Re, Sa
    this.scale = [
      293.66, // D4 (Sa)
      329.63, // E4 (Re)
      369.99, // F#4 (Ga)
      415.30, // G#4 (Ma# / Tivra Ma)
      440.00, // A4 (Pa)
      493.88, // B4 (Dha)
      554.37, // C#5 (Ni)
      587.33, // D5 (Sa')
    ];

    this.phrase = [0, 2, 4, 3, 4, 6, 7, 6, 4, 3, 2, 1, 0, 2, 3, 4, 5, 4, 2, 0];
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Warm low-pass filter to keep timbre silky and intimate
    const warmFilter = this.ctx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.setValueAtTime(1650, this.ctx.currentTime);
    warmFilter.Q.setValueAtTime(0.6, this.ctx.currentTime);

    // Soft feedback delay for serene courtyard resonance
    this.delay = this.ctx.createDelay(1.2);
    this.delay.delayTime.setValueAtTime(0.48, this.ctx.currentTime);
    this.delayFeedback = this.ctx.createGain();
    this.delayFeedback.gain.setValueAtTime(0.32, this.ctx.currentTime);
    this.delayWet = this.ctx.createGain();
    this.delayWet.gain.setValueAtTime(0.26, this.ctx.currentTime);

    this.masterGain.connect(warmFilter);
    warmFilter.connect(this.ctx.destination);
    warmFilter.connect(this.delay);
    this.delay.connect(this.delayFeedback);
    this.delayFeedback.connect(this.delay);
    this.delay.connect(this.delayWet);
    this.delayWet.connect(this.ctx.destination);
  }

  startDrone() {
    if (!this.ctx || this.droneOscs.length > 0) return;
    const now = this.ctx.currentTime;
    const droneNotes = [
      { freq: 146.83, type: 'sine', gain: 0.09 },     // Low Sa (D3)
      { freq: 220.00, type: 'triangle', gain: 0.045 }, // Pa (A3)
      { freq: 293.66, type: 'sine', gain: 0.032 },     // Middle Sa (D4)
    ];

    droneNotes.forEach(({ freq, type, gain }, idx) => {
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const g = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      // Gentle pitch breathing for tanpura shimmer
      lfo.frequency.setValueAtTime(0.11 + idx * 0.04, now);
      lfoGain.gain.setValueAtTime(0.35, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      g.gain.setValueAtTime(gain, now);
      osc.connect(g);
      g.connect(this.masterGain);

      osc.start(now);
      lfo.start(now);
      this.droneOscs.push({ osc, lfo, g });
    });
  }

  pluckMelodyNote() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const idx = this.phrase[this.step % this.phrase.length];
    const freq = this.scale[idx];
    this.step += 1;

    // Gentle sitar/santoor-inspired harmonic pluck
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const h2Gain = this.ctx.createGain();
    h2Gain.gain.setValueAtTime(0.22, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.14, now + 0.09);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    osc1.connect(env);
    osc2.connect(h2Gain);
    h2Gain.connect(env);
    env.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 3.3);
    osc2.stop(now + 3.3);

    // Subtle organic rhythmic spacing
    const nextDelay = 1900 + ((this.step * 430) % 1300);
    this.noteTimer = window.setTimeout(() => this.pluckMelodyNote(), nextDelay);
  }

  async play(volume = 0.42) {
    this.targetVolume = volume;
    this.initContext();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    this.startDrone();
    this.isPlaying = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(
      this.isMuted ? 0.0001 : Math.max(this.targetVolume, 0.05),
      now + 1.1
    );

    if (!this.noteTimer) {
      this.noteTimer = window.setTimeout(() => this.pluckMelodyNote(), 450);
    }
    return true;
  }

  pause() {
    this.isPlaying = false;
    if (this.noteTimer) {
      window.clearTimeout(this.noteTimer);
      this.noteTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now
      );
      this.masterGain.gain.exponentialRampToValueAtTime(
        muted ? 0.0001 : Math.max(this.targetVolume, 0.05),
        now + 0.3
      );
    }
  }
}

export const ambientRagaEngine = new AmbientRagaEngine();
