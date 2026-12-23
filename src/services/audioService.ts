// Legacy alias layer over soundService.ts so existing Wave 2 imports stay intact.
import {
  playClick,
  playNodePop,
  playPurchaseFanfare,
  playStampSlam,
  playToneLegacy,
  setMuted,
} from './soundService';

export {
  isMuted,
  playClick,
  playCorrectChime,
  playNodePop,
  playPurchaseFanfare,
  playStampSlam,
  playWrongBuzzer,
  setMuted,
} from './soundService';

export function setAudioMuted(muted: boolean): void {
  setMuted(muted);
}

export function playTap(): void {
  playClick();
}

export function playCoinClink(): void {
  playToneLegacy(1174, 0.09, 'sine', 0.06, 0);
  playToneLegacy(1568, 0.18, 'sine', 0.07, 0.06);
}

export function playStampThud(): void {
  playStampSlam();
}

export function playCharmReveal(): void {
  playPurchaseFanfare();
}

export function playCharmPop(): void {
  playNodePop();
}
