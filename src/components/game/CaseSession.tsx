import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Sparkles } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { confettiService } from '../../services/confettiService';
import { loadLocalizedQuestions } from '../../services/i18nService';
import { playCorrectChime, playWrongBuzzer } from '../../services/soundService';
import { buildCaseSession, haversineKm, scorePinDrop } from '../../services/gameEngine';
import type { CaseSummaryResult, DifficultyTier, HintConfig, HintId, PinDropScore } from '../../types/game';
import type { LocalizedQuestionFields } from '../../types/i18n';
import { COUNTRY_BY_CODE } from '../../utils/worldMapData';
import { CaseSummaryModal } from './CaseSummaryModal';
import { HintBar } from './HintBar';
import { QuestionVisual } from './QuestionVisual';
import { StampSlamOverlay } from './StampSlamOverlay';
import { CaseHeader } from './CaseHeader';
import { FeedbackDrawer } from './FeedbackDrawer';
import { OptionGrid } from './OptionGrid';

export const CaseSession: React.FC<{ tier: DifficultyTier }> = ({ tier }) => {
  const { progress, locale, t, recordCombo, exitCase, spendOneHeart, spendCharms, triggerAd, showToast, applyQuestionResult, finalizeCase, openCharmInspector, setOutOfHeartsOpen } = useGame();
  const baseQuestions = useMemo(() => buildCaseSession(tier, progress.solvedQuestionIds), [tier]);
  const [localizedMap, setLocalizedMap] = useState<Record<string, LocalizedQuestionFields>>({});
  const [index, setIndex] = useState(0);
  const [combo, setCombo] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [droppedPin, setDroppedPin] = useState<{ lat: number; lng: number } | null>(null);
  const [pinScore, setPinScore] = useState<PinDropScore | null>(null);
  const [usedHints, setUsedHints] = useState<Set<HintId>>(new Set());
  const [hiddenOpts, setHiddenOpts] = useState<Set<number>>(new Set());
  const [clueVisible, setClueVisible] = useState(false);
  const [shieldActive, setShieldActive] = useState(false);
  const [shieldSaved, setShieldSaved] = useState(false);
  const [shake, setShake] = useState(false);
  const [stampOverlay, setStampOverlay] = useState<{ name: string; code: string; color: string } | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [stats, setStats] = useState({ correct: 0, xp: 0, charms: 0, gold: 0, newStamps: [] as string[] });
  const [summary, setSummary] = useState<CaseSummaryResult | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (locale === 'en') { setLocalizedMap({}); return; }
    loadLocalizedQuestions(locale).then((data) => { if (!cancelled) setLocalizedMap(data); });
    return () => { cancelled = true; };
  }, [locale]);

  const questions = useMemo(() => baseQuestions.map((bq) => {
    const ov = localizedMap[bq.id];
    if (!ov) return bq;
    return { ...bq, ...ov, options: ov.options && bq.options && ov.options.length === bq.options.length ? ov.options : bq.options };
  }), [baseQuestions, localizedMap]);
  const q = questions[index];
  const country = COUNTRY_BY_CODE.get(q.countryCode);

  useEffect(() => {
    setRevealed(false); setWasCorrect(false); setSelectedOpt(null); setSelectedCountry(null);
    setDroppedPin(null); setPinScore(null); setUsedHints(new Set()); setHiddenOpts(new Set());
    setClueVisible(false); setShieldActive(false); setShieldSaved(false); setTimeLeft(q.timerSec ?? null);
  }, [q.id, q.timerSec]);

  useEffect(() => {
    if (revealed || timeLeft === null) return;
    if (timeLeft <= 0) { resolveAnswer(false); return; }
    const id = window.setTimeout(() => setTimeLeft((val) => (val !== null ? val - 1 : null)), 1000);
    return () => window.clearTimeout(id);
  }, [timeLeft, revealed]);

  const resolveAnswer = (correct: boolean, mult = 1) => {
    if (revealed) return;
    setRevealed(true); setWasCorrect(correct);
    const earnedCharms = correct ? Math.round(q.rewardCharms * mult) : 0;
    const earnedGold = correct ? q.rewardGoldCharms : 0;
    const earnedXp = correct ? Math.round(q.xp * mult) : 5;
    if (correct) {
      const nextCombo = combo + 1;
      setCombo(nextCombo); recordCombo(nextCombo); confettiService.fireCorrectConfetti(nextCombo); playCorrectChime(nextCombo);
      const { isNewStamp } = applyQuestionResult({ countryCode: q.countryCode, questionId: q.id, tier, isCorrect: true, charmsEarned: earnedCharms, goldEarned: earnedGold, xpEarned: earnedXp });
      if (country) { setStampOverlay({ name: country.name, code: country.passportCode, color: country.stampColor }); window.setTimeout(() => setStampOverlay(null), 950); }
      setStats((s) => ({ correct: s.correct + 1, xp: s.xp + earnedXp, charms: s.charms + earnedCharms, gold: s.gold + earnedGold, newStamps: isNewStamp ? [...s.newStamps, q.countryCode] : s.newStamps }));
    } else {
      setCombo(0); playWrongBuzzer(); setShake(true); window.setTimeout(() => setShake(false), 400);
      applyQuestionResult({ countryCode: q.countryCode, questionId: q.id, tier, isCorrect: false, charmsEarned: 0, goldEarned: 0, xpEarned: earnedXp });
      if (shieldActive) { setShieldSaved(true); setShieldActive(false); showToast(t('shieldSaved'), 'gold'); }
      else if (!spendOneHeart()) setOutOfHeartsOpen(true);
      setStats((s) => ({ ...s, xp: s.xp + earnedXp }));
    }
  };

  const handleUseHint = (hint: HintConfig) => {
    const apply = () => {
      if (hint.id === 'fifty_fifty' && q.options && q.correctIndex !== undefined) {
        const wrongIdxs = q.options.map((_, i) => i).filter((i) => i !== q.correctIndex).sort(() => Math.random() - 0.5);
        setHiddenOpts(new Set(wrongIdxs.slice(0, 2)));
      } else if (hint.id === 'detective_clue') setClueVisible(true);
      else if (hint.id === 'second_chance') { setShieldActive(true); showToast('Agent Hoot: Shield armed. Next miss won’t cost a Heart!', 'gold'); }
      setUsedHints((prev) => new Set(prev).add(hint.id));
    };
    spendCharms(hint.charmCost) ? apply() : triggerAd('free_hint', apply);
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) setSummary(finalizeCase(tier, stats.correct, questions.length, stats.xp, stats.charms, stats.gold, stats.newStamps));
    else setIndex((i) => i + 1);
  };

  return (
    <div className={`space-y-3.5 ${revealed ? 'pb-40' : 'pb-10'} ${shake ? 'animate-shake' : ''}`}>
      <CaseHeader index={index} total={questions.length} revealed={revealed} timeLeft={timeLeft} onExit={exitCase} />
      <AnimatePresence>
        {combo >= 2 && (
          <motion.div key={`combo-${combo}`} initial={{ scale: 0.7, opacity: 0, y: -6 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ type: 'spring', stiffness: 520, damping: 20 }} className="flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-gradient-to-r from-amber-400 to-orange-500 px-3.5 py-1 font-display text-xs font-extrabold text-white shadow-sm">
              <Flame className="h-3.5 w-3.5 fill-white" /> {t('comboLabel', { n: combo })}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">
        <motion.div key={q.id} initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -28 }} transition={{ type: 'spring', stiffness: 420, damping: 28 }} className="surface-card bg-white shadow-sm border border-stone-100 rounded-3xl p-5 space-y-3.5">
          <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
            <span className="bg-sky-50 text-sky-700 px-2.5 py-0.5 rounded-full">{q.type.replace('_', ' ')}</span>
            <span className="flex items-center gap-1 text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full"><Sparkles className="h-3 w-3" /> +{q.rewardCharms} {q.rewardGoldCharms > 0 ? `+ ${q.rewardGoldCharms}G` : ''}</span>
          </div>
          <p className="font-display text-lg font-bold leading-snug text-slate-800">{q.prompt}</p>
          {clueVisible && <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl px-3.5 py-2.5 text-xs"><strong>Clue:</strong> {q.clue}</div>}
          <QuestionVisual question={q} revealed={revealed} selectedCountryCode={selectedCountry} droppedPin={droppedPin} onSelectCountry={(code) => { if (!revealed) { setSelectedCountry(code); resolveAnswer(code === q.countryCode); } }} onDropPin={(coords) => { setDroppedPin(coords); if (q.targetCoords) { const km = haversineKm(coords.lat, coords.lng, q.targetCoords.lat, q.targetCoords.lng); const scored = scorePinDrop(km); setPinScore(scored); resolveAnswer(scored.isCorrect, scored.multiplier); } }} />
        </motion.div>
      </AnimatePresence>
      {q.options && <OptionGrid options={q.options} correctIndex={q.correctIndex!} selectedOpt={selectedOpt} revealed={revealed} hiddenOpts={hiddenOpts} onSelect={(i) => { setSelectedOpt(i); resolveAnswer(i === q.correctIndex); }} />}
      {!revealed && (q.type === 'map_tap' || q.type === 'pin_drop') && <p className="text-center text-xs text-slate-500">{q.type === 'map_tap' ? 'Zoom & tap the target country directly on the map.' : 'Zoom & tap to drop your tracking pin near the target city.'}</p>}
      <HintBar hasMultipleChoice={Boolean(q.options)} usedHints={usedHints} shieldActive={shieldActive} disabled={revealed} onUseHint={handleUseHint} />
      <FeedbackDrawer open={revealed} wasCorrect={wasCorrect} title={pinScore ? `${pinScore.label} (${pinScore.distanceKm} km)` : wasCorrect ? t('caseCracked') : t('touristTrap')} explanation={q.explanation} charmsEarned={wasCorrect ? Math.round(q.rewardCharms) : 0} goldEarned={wasCorrect ? q.rewardGoldCharms : 0} shieldSaved={shieldSaved} isLast={index + 1 >= questions.length} onNext={handleNext} />
      <StampSlamOverlay countryName={stampOverlay?.name ?? null} passportCode={stampOverlay?.code ?? null} color={stampOverlay?.color} />
      {summary && <CaseSummaryModal summary={summary} onInspectCharm={(id) => { setSummary(null); exitCase(); openCharmInspector(id); }} onClose={() => { setSummary(null); exitCase(); }} />}
    </div>
  );
};
