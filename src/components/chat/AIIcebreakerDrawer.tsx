import React, { useState } from 'react';
import { UserProfile, DiscoverProfile } from '../../types';
import { Sparkles, Wand2, RefreshCw, X, MessageSquare, Zap, Smile } from 'lucide-react';
import { audioSynthesizer } from '../../services/audioSynthesizer';

interface AIIcebreakerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  match: DiscoverProfile;
  onSelectSuggestion: (text: string, sendImmediately?: boolean) => void;
}

export const AIIcebreakerDrawer: React.FC<AIIcebreakerDrawerProps> = ({
  isOpen,
  onClose,
  user,
  match,
  onSelectSuggestion,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationKey, setGenerationKey] = useState(0);

  if (!isOpen) return null;

  // Generate 3 contextual icebreaker suggestions based on matching tags, aura and archetype
  const generateSuggestions = () => {
    const userTags = user.aura_tags || ['Siberpunk', 'Gece Kuşu', 'Lo-Fi'];
    const matchTags = match.tags || ['Netrunner', 'Synthwave', 'Anime'];

    // Find common tags
    const commonTags = userTags.filter((t) =>
      matchTags.some((mt) => mt.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(mt.toLowerCase()))
    );

    const commonTopic = commonTags[0] || matchTags[0] || 'Siberpunk Evreni';

    const presets = [
      // 1. Comic / Roleplay Starter
      {
        type: 'Çizgi Roman / Rol Yapma',
        icon: Zap,
        color: 'from-[#571bc1] to-[#d0bcff]',
        text: `Hey ${match.name}! ${match.roleplayPrompt ? match.roleplayPrompt.split('.')[0] + '.' : 'Neo-Istanbul rıhtımında senin aura frekansını yakaladım.'} İlk görevimize hazır mısın? ⚔️`,
      },
      // 2. Common Interest Hook
      {
        type: 'Ortak İlgi Alanı',
        icon: Smile,
        color: 'from-[#ffaa00] to-[#ff5e7e]',
        text: `Profilinde ${commonTopic} gördüm, ikimizin de aynı frekansta titreştiğine eminim! En sevdiğin Lo-Fi / Synthwave parçası hangisi? 🎧`,
      },
      // 3. Witty / Flirty Cyber Banter
      {
        type: 'Eğlenceli Buzkıran',
        icon: MessageSquare,
        color: 'from-[#00f0ff] to-[#caff33]',
        text: `Aura uyumumuz %${match.compatibilityScore || 95} hesaplandı. Kuantum işlemciler bile bu kadar kusursuz bir eşleşme beklemiyordu! 😉`,
      },
      // Variant 4
      {
        type: 'Oyun & Gece Sohbeti',
        icon: Sparkles,
        color: 'from-[#ff5e7e] to-[#571bc1]',
        text: `${match.archetype || 'Kuantum Gezgini'} olarak bu gece Lounge'da hangi müzikle dinleniyorsun? Sana özel bir parça çalayım mı? 🔮`,
      },
    ];

    // Pick 3 based on generationKey rotation
    const startIndex = generationKey % (presets.length - 2);
    return presets.slice(startIndex, startIndex + 3);
  };

  const suggestions = generateSuggestions();

  const handleRegenerate = () => {
    setIsGenerating(true);
    audioSynthesizer.playClickTone();
    setTimeout(() => {
      setGenerationKey((prev) => prev + 1);
      setIsGenerating(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-lg bg-[#131314] border border-[#d0bcff]/40 rounded-t-3xl sm:rounded-3xl p-5 shadow-[0_0_50px_rgba(87,27,193,0.5)] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-[#571bc1] to-[#ffaa00] text-white shadow-[0_0_15px_rgba(255,170,0,0.4)]">
              <Wand2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-bold font-['Montserrat'] text-white flex items-center gap-1.5">
                AI Sohbet Copilot & Buzkıran 🪄
              </h3>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff]">
                {match.name} profili ve aura analizi yapıldı
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRegenerate}
              disabled={isGenerating}
              className="p-2 bg-white/5 hover:bg-white/10 text-[#c6c6cc] hover:text-white rounded-full transition-all"
              title="Yeniden Fikir Üret"
            >
              <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin text-[#d0bcff]' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-white/5 hover:bg-white/10 text-[#c6c6cc] hover:text-white rounded-full transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Match Compatibility Highlight Pill */}
        <div className="flex items-center gap-2 bg-[#571bc1]/20 border border-[#d0bcff]/30 rounded-2xl p-3 mb-4">
          <Sparkles className="w-4 h-4 text-[#ffaa00] shrink-0" />
          <p className="text-xs text-[#e5e2e2]">
            <strong className="text-white">Ortak İlgi:</strong> İkiniz de{' '}
            <span className="text-[#ffaa00] font-bold">
              {match.tags?.[0] || 'Siberpunk'}
            </span>{' '}
            ve <span className="text-[#00f0ff] font-bold">{match.aura} Aura</span> tarzını seviyorsunuz!
          </p>
        </div>

        {/* Suggestion Cards */}
        <div className="space-y-3 mb-4">
          {suggestions.map((sug, idx) => {
            const Icon = sug.icon;
            return (
              <div
                key={idx}
                className="group relative p-3.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#d0bcff]/50 transition-all cursor-pointer shadow-sm hover:shadow-[0_0_20px_rgba(208,188,255,0.15)]"
                onClick={() => {
                  audioSynthesizer.playSuccessChord();
                  onSelectSuggestion(sug.text, false);
                  onClose();
                }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="flex items-center gap-1.5 text-[10px] font-['JetBrains_Mono'] font-bold text-[#d0bcff] uppercase tracking-wider">
                    <Icon className="w-3.5 h-3.5 text-[#ffaa00]" />
                    {sug.type}
                  </span>
                  <span className="text-[9px] font-['JetBrains_Mono'] text-[#c6c6cc]/70 group-hover:text-[#caff33] transition-colors">
                    Kullanmak için tıkla ↵
                  </span>
                </div>
                <p className="text-xs text-white/95 leading-relaxed font-['Inter']">
                  "{sug.text}"
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="text-center pt-2 border-t border-white/5">
          <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]/60">
            AETHER AI Copilot • Kişiselleştirilmiş Kuantum Dil Modeli
          </span>
        </div>
      </div>
    </div>
  );
};
