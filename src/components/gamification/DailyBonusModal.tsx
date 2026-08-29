import React, { useState } from 'react';
import { DailyStreakData } from '../../types';
import { gamificationService } from '../../services/gamificationService';
import { audioSynthesizer } from '../../services/audioSynthesizer';
import { Flame, CheckCircle2, Sparkles, X, Gift, Award } from 'lucide-react';

interface DailyBonusModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakData: DailyStreakData;
  onBonusClaimed: (coinsGranted: number) => void;
}

export const DailyBonusModal: React.FC<DailyBonusModalProps> = ({
  isOpen,
  onClose,
  streakData,
  onBonusClaimed,
}) => {
  const [isClaiming, setIsClaiming] = useState(false);
  const [claimedSuccess, setClaimedSuccess] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleClaim = () => {
    setIsClaiming(true);
    audioSynthesizer.playSuccessChord();

    setTimeout(() => {
      const result = gamificationService.claimDailyBonus();
      setIsClaiming(false);
      if (result.success) {
        setClaimedSuccess(result.coins);
        onBonusClaimed(result.coins);
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-[#131314] border border-[#d0bcff]/40 rounded-3xl p-6 shadow-[0_0_50px_rgba(87,27,193,0.5)] overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-[#571bc1]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-[#ffaa00]/25 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#c6c6cc] hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#571bc1] to-[#ffaa00] flex items-center justify-center shadow-[0_0_25px_rgba(255,170,0,0.4)] mb-3 animate-pulse">
            <Flame className="w-9 h-9 text-white" />
          </div>
          <span className="text-[11px] font-['JetBrains_Mono'] tracking-widest text-[#ffaa00] uppercase font-bold">
            Seri Ödül Protokolü
          </span>
          <h3 className="text-xl font-bold font-['Montserrat'] text-white mt-1">
            Günlük Giriş Bonusu ⚡
          </h3>
          <p className="text-xs text-[#c6c6cc] mt-1 max-w-xs">
            Her gün giriş yaparak seriyi koru, artan miktarda Nebula Jetonu ve 7. günde Genesis Rozeti kazan!
          </p>
        </div>

        {/* 7 Days Grid */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {streakData.rewards.map((reward) => {
            const isClaimed = streakData.claimedDays.includes(reward.day);
            const isToday = streakData.currentStreak === reward.day && streakData.canClaimToday;
            const isSpecial7 = reward.day === 7;

            return (
              <div
                key={reward.day}
                className={`relative flex flex-col items-center justify-center p-2.5 rounded-2xl border transition-all ${
                  isSpecial7 ? 'col-span-2' : ''
                } ${
                  isClaimed
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    : isToday
                    ? 'bg-[#571bc1]/30 border-[#ffaa00] text-white shadow-[0_0_15px_rgba(255,170,0,0.3)] animate-pulse'
                    : 'bg-white/5 border-white/10 text-[#c6c6cc]/70'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="text-[9px] font-['JetBrains_Mono'] font-bold uppercase opacity-80">
                    Gün {reward.day}
                  </span>
                  {isClaimed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : isSpecial7 ? (
                    <Award className="w-3.5 h-3.5 text-[#ffaa00]" />
                  ) : (
                    <Gift className="w-3.5 h-3.5 opacity-60" />
                  )}
                </div>

                <span className="text-xs font-['JetBrains_Mono'] font-bold text-white mt-0.5">
                  {reward.label}
                </span>

                {isSpecial7 && reward.badge && (
                  <span className="text-[8px] font-['JetBrains_Mono'] text-[#ffaa00] font-semibold tracking-tighter mt-1">
                    👑 {reward.badge}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Claim Action */}
        {claimedSuccess ? (
          <div className="flex flex-col items-center bg-emerald-950/40 border border-emerald-500/50 rounded-2xl p-4 text-center">
            <Sparkles className="w-6 h-6 text-emerald-400 mb-1" />
            <span className="text-sm font-bold text-emerald-300">
              +{claimedSuccess} Nebula Jetonu Bakiyene Eklendi!
            </span>
            <span className="text-xs text-[#c6c6cc] mt-1">
              Yarınki giriş ödülü için geri gelmeyi unutma.
            </span>
            <button
              onClick={onClose}
              className="mt-3 px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-xs font-bold font-['JetBrains_Mono']"
            >
              Tamamla
            </button>
          </div>
        ) : (
          <button
            onClick={handleClaim}
            disabled={!streakData.canClaimToday || isClaiming}
            className={`w-full py-3.5 px-4 rounded-2xl font-['Montserrat'] font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
              streakData.canClaimToday
                ? 'bg-gradient-to-r from-[#571bc1] via-[#d0bcff] to-[#ffaa00] text-black hover:opacity-90 shadow-[0_0_25px_rgba(208,188,255,0.4)]'
                : 'bg-white/10 text-[#c6c6cc]/50 cursor-not-allowed border border-white/5'
            }`}
          >
            {isClaiming ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : streakData.canClaimToday ? (
              <>
                <Sparkles className="w-4 h-4 text-black" />
                Bugünün Ödülünü Al ({streakData.rewards[streakData.currentStreak - 1]?.label || '+50 NC'})
              </>
            ) : (
              'Bugünün Bonusu Zaten Alındı ✓'
            )}
          </button>
        )}
      </div>
    </div>
  );
};
