// Mock Rewarded Video & Interstitial ad layer.
// Replace with AdMob / AppLovin MAX plugin when wrapping with Capacitor.

export type AdPlacement = 'heart_refill' | 'free_hint' | 'bonus_charms' | 'interstitial';

export interface ActiveAdRequest {
  placement: AdPlacement;
  title: string;
  rewardLabel: string;
  durationSec: number;
  onReward: () => void;
}

export function getAdMeta(placement: AdPlacement): Omit<ActiveAdRequest, 'onReward'> {
  switch (placement) {
    case 'heart_refill':
      return {
        placement,
        title: 'Agency Sponsor Brief',
        rewardLabel: '+1 Boarding Pass Heart',
        durationSec: 3,
      };
    case 'free_hint':
      return {
        placement,
        title: 'Field Intel Sponsor',
        rewardLabel: 'Free Hint Unlocked',
        durationSec: 3,
      };
    case 'bonus_charms':
      return {
        placement,
        title: 'Supply Drop Brief',
        rewardLabel: '+30 Soft Charms',
        durationSec: 3,
      };
    case 'interstitial':
      return {
        placement,
        title: 'Quick Break',
        rewardLabel: 'Returning to case...',
        durationSec: 2,
      };
  }
}

export function shouldShowInterstitial(adsRemoved: boolean, isVip: boolean, casesCompleted: number): boolean {
  if (adsRemoved || isVip) return false;
  return casesCompleted > 0 && casesCompleted % 2 === 0;
}
