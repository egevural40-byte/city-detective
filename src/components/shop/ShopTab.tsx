import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { CheckCircle2, Crown, Gem, ShieldOff, Snowflake, Sparkles, Tv } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { BILLING_CATALOG } from '../../services/billingService';
import { TactileButton } from '../ui/TactileButton';
import { UnlockModal } from './UnlockModal';

export const ShopTab: React.FC = () => {
  const { progress, buyStoreProduct, buyStreakFreeze, triggerAd, grantCharms, lastReceipt, clearReceipt, showToast } = useGame();
  const vip = BILLING_CATALOG.find((p) => p.kind === 'vip_sub')!;
  const noAds = BILLING_CATALOG.find((p) => p.kind === 'remove_ads')!;
  const packs = BILLING_CATALOG.filter((p) => p.kind === 'gold_pack');

  return (
    <div className="space-y-4 pb-24">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-gold-light">Mock Store • Instant Test Unlock</p>
        <h2 className="font-display text-2xl font-bold text-white">Supply Counter</h2>
      </div>

      <div className="tactile-card-gold rounded-3xl p-5">
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-gold/20 px-2 py-0.5 font-mono text-[9px] font-bold text-gold-light">
              <Crown className="h-3 w-3" /> {vip.badge}
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-white">{vip.title}</h3>
            <p className="text-xs text-slate-300">{vip.subtitle}</p>
          </div>
          <Gem className="h-8 w-8 text-gold" />
        </div>
        <ul className="mt-3 space-y-1 text-xs text-slate-200">
          {vip.perks.map((perk) => (
            <li key={perk} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-teal" /> {perk}</li>
          ))}
        </ul>
        <TactileButton
          variant={progress.isVip ? 'emerald' : 'gold'}
          size="lg"
          fullWidth
          disabled={progress.isVip}
          onClick={() => buyStoreProduct(vip.id)}
          className="mt-4"
        >
          {progress.isVip ? 'PASS ACTIVE' : `UNLOCK VIP — ${vip.priceLabel}`}
        </TactileButton>
      </div>

      <div className="tactile-card flex items-center justify-between rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 border border-teal/30">
            <ShieldOff className="h-5 w-5 text-teal-light" />
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-white">{noAds.title}</h4>
            <p className="text-[11px] text-slate-400">Ban a few interstitials forever</p>
          </div>
        </div>
        <TactileButton
          variant="teal"
          size="sm"
          disabled={progress.adsRemoved}
          onClick={() => buyStoreProduct(noAds.id)}
        >
          {progress.adsRemoved ? 'OWNED' : noAds.priceLabel.split(' ')[0]}
        </TactileButton>
      </div>

      <div className="space-y-2">
        <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">Gold Charm Vaults</h3>
        <div className="grid grid-cols-3 gap-2">
          {packs.map((pack) => (
            <div key={pack.id} className="tactile-card relative flex flex-col items-center rounded-2xl p-3 text-center border-2 border-b-4">
              {pack.badge && <span className="absolute -top-2 rounded-full bg-gold px-1.5 py-0.5 font-mono text-[8px] font-bold text-navy-950">{pack.badge}</span>}
              <Gem className="mt-1 h-6 w-6 text-gold" />
              <p className="mt-1 font-mono text-sm font-bold text-white">+{pack.goldAmount}</p>
              <p className="text-[10px] text-slate-400 mb-2">{pack.title.split(' ')[0]}</p>
              <TactileButton variant="gold" size="sm" fullWidth onClick={() => buyStoreProduct(pack.id)} className="py-1 text-[10px]">
                {pack.priceLabel}
              </TactileButton>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button onClick={buyStreakFreeze} className="tactile-card flex flex-col items-start rounded-2xl p-3.5 border-2 border-b-4 active:translate-y-1 active:border-b-0 transition-all">
          <Snowflake className="h-5 w-5 text-sky-300" />
          <p className="mt-1.5 font-display text-xs font-bold text-white">Streak Freeze</p>
          <p className="font-mono text-[10px] text-gold-light">20 Gold • Own {progress.streakFreezes}</p>
        </button>
        <button onClick={() => triggerAd('bonus_charms', () => { grantCharms(30, 0); showToast('+30 Soft Charms dropped!', 'teal'); })} className="tactile-card flex flex-col items-start rounded-2xl p-3.5 border-2 border-b-4 active:translate-y-1 active:border-b-0 transition-all">
          <Tv className="h-5 w-5 text-teal-light" />
          <p className="mt-1.5 font-display text-xs font-bold text-white">Free Supply Ad</p>
          <p className="font-mono text-[10px] text-teal-light flex items-center gap-0.5"><Sparkles className="h-2.5 w-2.5" /> +30 Charms</p>
        </button>
      </div>

      <AnimatePresence><UnlockModal receipt={lastReceipt} onClose={clearReceipt} /></AnimatePresence>
    </div>
  );
};
