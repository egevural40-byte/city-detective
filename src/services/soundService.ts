// Lightweight Web Audio API synthesizer — zero external MP3 downloads required.
// Mute state is synced from persisted PlayerProgress via setMuted().

let ctx: AudioContext | null = null;
let mutedFlag = false;

function ensureContext(): AudioContext | null {
  if (mutedFlag || typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  if (ctx.state === 'suspended') {
    void ctx.resume();
  }
  return ctx;
}

export function isMuted(): boolean {
  return mutedFlag;
}

export function setMuted(muted: boolean): void {
  mutedFlag = muted;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0,
  endFreq?: number,
): void {
  const audio = ensureContext();
  if (!audio) return;
  const now = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Chunky tactile button press tick. */
export function playClick(): void {
  playTone(560, 0.045, 'triangle', 0.04, 0, 400);
}

export function playCorrectChime(combo = 1): void {
  const shift = 1 + Math.min(combo - 1, 6) * 0.08;
  playTone(523.25 * shift, 0.14, 'triangle', 0.075, 0);
  playTone(659.25 * shift, 0.16, 'triangle', 0.075, 0.07);
  playTone(783.99 * shift, 0.24, 'sine', 0.085, 0.14);
}

export function playWrongBuzzer(): void {
  playTone(190, 0.18, 'sawtooth', 0.055, 0, 125);
  playTone(145, 0.22, 'sawtooth', 0.05, 0.11, 95);
}

/** Heavy rubber-stamp thud for passport ink slam. */
export function playStampSlam(): void {
  playTone(135, 0.16, 'triangle', 0.16, 0, 42);
  playTone(280, 0.07, 'square', 0.035, 0.01, 90);
}

/** Bright ascending chord for charm unlocks / store purchases. */
export function playPurchaseFanfare(): void {
  playTone(523.25, 0.18, 'sine', 0.07, 0);
  playTone(659.25, 0.18, 'sine', 0.07, 0.08);
  playTone(783.99, 0.18, 'sine', 0.07, 0.16);
  playTone(1046.5, 0.35, 'triangle', 0.09, 0.24);
}

/** Soft bubbly pop for tapping a journey node. */
export function playNodePop(): void {
  playTone(420, 0.09, 'sine', 0.07, 0, 720);
  playTone(880, 0.08, 'triangle', 0.04, 0.045);
}

/** Bright sparkling ascending arpeggio for chest openings. */
export function playChestOpen(): void {
  playTone(1046.5, 0.1, 'sine', 0.06, 0);
  playTone(1318.52, 0.1, 'sine', 0.06, 0.05);
  playTone(1567.98, 0.1, 'sine', 0.06, 0.10);
  playTone(2093.00, 0.2, 'triangle', 0.08, 0.15);
}

/** Exposed for legacy alias compositions in audioService.ts only. */
export { playTone as playToneLegacy };
