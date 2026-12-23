import type { BillingProduct, PlayerProgress } from '../types/game';
import { MAX_HEARTS } from './heartsService';

// TODO: Replace with Google Play Billing / RevenueCat before production release

export const BILLING_CATALOG: BillingProduct[] = [
  {
    id: 'vip_pass_monthly',
    kind: 'vip_sub',
    title: 'Detective VIP Pass',
    subtitle: 'All-access agency clearance for relentless globetrotters',
    priceLabel: '$4.99 / mo',
    badge: 'BEST VALUE',
    perks: [
      'Zero ads everywhere',
      'Unlimited Boarding Pass Hearts (∞)',
      '+10 Daily Gold Charms',
      'Monthly Streak Freeze + Golden Globe unlocked',
    ],
  },
  {
    id: 'remove_ads_once',
    kind: 'remove_ads',
    title: 'Remove Ads',
    subtitle: 'One-time clearance to banish interstitial breaks forever',
    priceLabel: '$2.99 once',
    badge: 'POPULAR',
    perks: [
      'No pop-up interstitial ads',
      'Optional rewarded hints remain available',
    ],
  },
  {
    id: 'gold_pack_starter',
    kind: 'gold_pack',
    title: 'Starter Pouch',
    subtitle: 'Quick stash for Streak Freezes & Vault unlocks',
    priceLabel: '$1.99',
    goldAmount: 50,
    perks: ['+50 Gold Charms immediately'],
  },
  {
    id: 'gold_pack_agent',
    kind: 'gold_pack',
    title: 'Agent Satchel',
    subtitle: 'Favorite bundle for serious passport hunters',
    priceLabel: '$4.99',
    badge: '+20% BONUS',
    goldAmount: 150,
    perks: ['+150 Gold Charms immediately'],
  },
  {
    id: 'gold_pack_master',
    kind: 'gold_pack',
    title: 'Master Vault',
    subtitle: 'Unlock the Golden Spinning Globe & every freeze you need',
    priceLabel: '$9.99',
    badge: 'MAX HAUL',
    goldAmount: 380,
    perks: ['+380 Gold Charms immediately'],
  },
];

export interface PurchaseReceipt {
  productId: string;
  title: string;
  summary: string;
  grantedGold: number;
  mock: true;
}

export function purchaseProduct(
  productId: string,
  state: PlayerProgress,
): { nextState: PlayerProgress; receipt: PurchaseReceipt } {
  const product = BILLING_CATALOG.find((item) => item.id === productId);
  if (!product) {
    throw new Error(`Unknown product id: ${productId}`);
  }

  let nextState: PlayerProgress = { ...state };
  let summary = '';
  let grantedGold = 0;

  if (product.kind === 'vip_sub') {
    const owned = new Set([...state.ownedProductIds, product.id]);
    const charms = new Set([...state.unlockedCharms, 'golden_spinning_globe']);
    nextState = {
      ...state,
      isVip: true,
      adsRemoved: true,
      hearts: MAX_HEARTS,
      goldCharms: state.goldCharms + 25,
      streakFreezes: state.streakFreezes + 1,
      ownedProductIds: Array.from(owned),
      unlockedCharms: Array.from(charms),
    };
    grantedGold = 25;
    summary = 'VIP Pass activated! Unlimited Hearts, No Ads, +25 Gold & Golden Globe unlocked.';
  } else if (product.kind === 'remove_ads') {
    const owned = new Set([...state.ownedProductIds, product.id]);
    nextState = {
      ...state,
      adsRemoved: true,
      ownedProductIds: Array.from(owned),
    };
    summary = 'Ads removed permanently on this device.';
  } else {
    const amount = product.goldAmount ?? 0;
    grantedGold = amount;
    nextState = {
      ...state,
      goldCharms: state.goldCharms + amount,
    };
    summary = `+${amount} Gold Charms added to your vault.`;
  }

  return {
    nextState,
    receipt: {
      productId: product.id,
      title: product.title,
      summary,
      grantedGold,
      mock: true,
    },
  };
}
