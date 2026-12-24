import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { CheckCircle2, Crown, Gem, ShieldOff, Snowflake, Sparkles, Tv } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { BILLING_CATALOG } from '../../services/billingService';
import { TactileButton } from '../ui/TactileButton';
import { UnlockModal } from './UnlockModal';

export const ShopTab: React.FC = () => {
  const { progress, t, buyStoreProduct, buyStreakFreeze, triggerAd, grantCharms, lastReceipt, clearReceipt, showToast } = useGame();
  const vip = BILLING_CATALOG.find((p) => p.kind === 'vip_sub')!;
  const noAds = BILLING_CATALOG.find((p) => p.kind === 'remove_ads')!;
  const packs = BILLING_CATALOG.filter((p) => p.kind === 'gold_pack');

  return (
    <div className="space-y-4 pb-28">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-800">{t('shopTitle')}</h2>
      </div>

      <div className="surface-card-warm bg-[#FFFDF7] border border-amber-200 rounded-3xl p-5 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-700">
              <Crown className="h-3 w-3" /> {vip.badge}
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-slate-800">{vip.title}</h3>
            <p className="text-xs text-slate-600">{vip.subtitle}</p>
          </div>
          <Gem className="h-8 w-8 text-amber-500" />
        </div>
        <ul className="mt-3 space-y-1 text-xs text-slate-600">
          {vip.perks.map((perk) => (
            <li key={perk} className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> {perk}</li>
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
          {progress.isVip ? t('vipActive') : `${t('unlockVip')} — ${vip.priceLabel}`}
        </TactileButton>
      </div>

      <div className="surface-card bg-white border border-stone-200 flex items-center justify-between rounded-2xl p-4 shadow-card-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 border border-sky-200">
            <ShieldOff className="h-5 w-5 text-sky-600" />
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-slate-800">{noAds.title}</h4>
            <p className="text-[11px] text-slate-500">Ban a few interstitials forever</p>
          </div>
        </div>
        <TactileButton
          variant="teal"
          size="sm"
          disabled={progress.adsRemoved}
          onClick={() => buyStoreProduct(noAds.id)}
        >
          {progress.adsRemoved ? t('owned') : noAds.priceLabel.split(' ')[0]}
        </TactileButton>
      </div>

      <div className="space-y-2">
        <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">{t('goldVaults')}</h3>
        <div className="grid grid-cols-3 gap-2">
          {packs.map((pack) => (
            <div key={pack.id} className="surface-card bg-white border border-stone-200 relative flex flex-col items-center rounded-2xl p-3 text-center shadow-card-sm">
              {pack.badge && <span className="absolute -top-2 rounded-full bg-amber-400 px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">{pack.badge}</span>}
              <Gem className="mt-1 h-6 w-6 text-amber-500" />
              <p className="mt-1 font-mono text-sm font-bold text-slate-800">+{pack.goldAmount}</p>
              <p className="text-[10px] text-slate-500 mb-2">{pack.title.split(' ')[0]}</p>
              <TactileButton variant="gold" size="sm" fullWidth onClick={() => buyStoreProduct(pack.id)} className="py-1 text-[10px]">
                {pack.priceLabel}
              </TactileButton>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button onClick={buyStreakFreeze} className="surface-card bg-white border border-stone-200 flex flex-col items-start rounded-2xl p-3.5 shadow-card-sm active:scale-95 transition-all">
          <Snowflake className="h-5 w-5 text-sky-400" />
          <p className="mt-1.5 font-display text-xs font-bold text-slate-800">{t('streakFreeze')}</p>
          <p className="font-mono text-[10px] text-amber-600">20 {t('goldLabel')} • {t('owned')} {progress.streakFreezes}</p>
        </button>
        <button onClick={() => triggerAd('bonus_charms', () => { grantCharms(30, 0); showToast(`+30 ${t('charmsLabel')}!`, 'teal'); })} className="surface-card bg-white border border-stone-200 flex flex-col items-start rounded-2xl p-3.5 shadow-card-sm active:scale-95 transition-all">
          <Tv className="h-5 w-5 text-teal-500" />
          <p className="mt-1.5 font-display text-xs font-bold text-slate-800">{t('freeSupplyAd')}</p>
          <p className="font-mono text-[10px] text-teal-600 flex items-center gap-0.5"><Sparkles className="h-2.5 w-2.5" /> +30 {t('charmsLabel')}</p>
        </button>
      </div>

      <p className="text-[11px] text-slate-400 text-center py-2">{t('offlineNote')}</p>
      <AnimatePresence><UnlockModal receipt={lastReceipt} onClose={clearReceipt} /></AnimatePresence>
    </div>
  );
};
