import React, { useState, useEffect } from 'react';
import { DailyQuest } from '../../types';
import { gamificationService } from '../../services/gamificationService';
import { audioSynthesizer } from '../../services/audioSynthesizer';
import { CheckCircle2, Flame, MessageSquare, Sparkles, Trophy, Award, Gift, ArrowRight } from 'lucide-react';

interface DailyQuestsPanelProps {
  userUid: string;
  onQuestClaimed?: (coinsGranted: number) => void;
  onNavigateAction?: (category: 'swipe' | 'story' | 'chat') => void;
}

export const DailyQuestsPanel: React.FC<DailyQuestsPanelProps> = ({
  userUid,
  onQuestClaimed,
  onNavigateAction,
}) => {
  const [quests, setQuests] = useState<DailyQuest[]>([]);
  const [claimingId, setClaimingId] = useState<string | null>(null);

  useEffect(() => {
    const initial = gamificationService.getDailyQuests(userUid);
    setQuests(initial);

    const unsubscribe = gamificationService.subscribeQuests((updated) => {
      setQuests(updated);
    });

    return () => unsubscribe();
  }, [userUid]);

  const handleClaimQuest = (quest: DailyQuest) => {
    if (!quest.completed || quest.claimed) return;
    setClaimingId(quest.id);
    audioSynthesizer.playSuccessChord();

    setTimeout(() => {
      const result = gamificationService.claimQuestReward(quest.id);
      setClaimingId(null);
      if (result.success && onQuestClaimed) {
        onQuestClaimed(result.coinsGranted);
      }
    }, 450);
  };

  const getQuestIcon = (category: string) => {
    switch (category) {
      case 'swipe':
        return <Flame className="w-4 h-4 text-[#ff5e7e]" />;
      case 'story':
        return <Sparkles className="w-4 h-4 text-[#00f0ff]" />;
      case 'chat':
        return <MessageSquare className="w-4 h-4 text-[#d0bcff]" />;
      default:
        return <Award className="w-4 h-4 text-[#ffaa00]" />;
    }
  };

  const completedCount = quests.filter((q) => q.claimed).length;

  return (
    <div className="bg-[#131314]/90 border border-white/10 rounded-3xl p-5 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.5)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[#571bc1] to-[#d0bcff]/40 text-white shadow-[0_0_15px_rgba(87,27,193,0.4)]">
            <Trophy className="w-4 h-4 text-[#ffaa00]" />
          </div>
          <div>
            <h4 className="text-sm font-bold font-['Montserrat'] text-white">
              Günlük Siber Görevler
            </h4>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">
              {completedCount} / {quests.length} Tamamlandı
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 bg-[#ffaa00]/15 border border-[#ffaa00]/30 rounded-full">
          <Gift className="w-3.5 h-3.5 text-[#ffaa00]" />
          <span className="text-[11px] font-['JetBrains_Mono'] font-bold text-[#ffaa00]">
            +225 NC Toplam
          </span>
        </div>
      </div>

      {/* Progress Bar overall */}
      <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-4">
        <div
          className="h-full bg-gradient-to-r from-[#571bc1] via-[#d0bcff] to-[#ffaa00] transition-all duration-500 rounded-full"
          style={{ width: `${(completedCount / Math.max(1, quests.length)) * 100}%` }}
        />
      </div>

      {/* Quests List */}
      <div className="space-y-3">
        {quests.map((quest) => {
          const progressPercent = Math.min(100, (quest.currentCount / quest.targetCount) * 100);
          const isClaiming = claimingId === quest.id;

          return (
            <div
              key={quest.id}
              className={`p-3.5 rounded-2xl border transition-all ${
                quest.claimed
                  ? 'bg-white/[0.02] border-white/5 opacity-60'
                  : quest.completed
                  ? 'bg-[#571bc1]/20 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                  : 'bg-white/[0.04] border-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-black/40 border border-white/10">
                    {getQuestIcon(quest.category)}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white font-['Montserrat']">
                      {quest.title}
                    </h5>
                    <p className="text-[10px] text-[#c6c6cc] mt-0.5">
                      {quest.description}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-['JetBrains_Mono'] font-bold text-[#ffaa00] shrink-0 ml-2">
                  +{quest.rewardCoins} NC
                </span>
              </div>

              {/* Progress & Action */}
              <div className="flex items-center justify-between gap-3 mt-2.5 pt-2 border-t border-white/5">
                <div className="flex-1">
                  <div className="flex justify-between text-[9px] font-['JetBrains_Mono'] text-[#c6c6cc] mb-1">
                    <span>İlerleme</span>
                    <span>
                      {quest.currentCount} / {quest.targetCount}
                    </span>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        quest.completed ? 'bg-emerald-400' : 'bg-[#d0bcff]'
                      }`}
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Claim or Go button */}
                {quest.claimed ? (
                  <span className="flex items-center gap-1 text-[10px] font-['JetBrains_Mono'] text-emerald-400 font-bold px-2.5 py-1 bg-emerald-950/40 rounded-full border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" />
                    Alındı
                  </span>
                ) : quest.completed ? (
                  <button
                    onClick={() => handleClaimQuest(quest)}
                    disabled={isClaiming}
                    className="px-3 py-1 bg-gradient-to-r from-emerald-600 to-emerald-400 hover:opacity-90 text-black text-[10px] font-bold font-['JetBrains_Mono'] rounded-full shadow-[0_0_12px_rgba(52,211,153,0.5)] flex items-center gap-1 transition-all animate-pulse"
                  >
                    {isClaiming ? (
                      <div className="w-3 h-3 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Sparkles className="w-3 h-3" />
                        Ödülü Al
                      </>
                    )}
                  </button>
                ) : (
                  onNavigateAction && (
                    <button
                      onClick={() => onNavigateAction(quest.category as any)}
                      className="px-2.5 py-1 bg-white/5 hover:bg-white/10 text-white text-[10px] font-['JetBrains_Mono'] rounded-full border border-white/10 flex items-center gap-1 transition-all"
                    >
                      <span>Yap</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </button>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
