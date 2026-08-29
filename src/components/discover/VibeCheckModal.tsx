import React, { useState, useEffect } from 'react';
import { VibeCheckQuestion, VibeCheckMatchResult, DiscoverProfile, UserProfile } from '../../types';
import { DISCOVER_PROFILES } from '../../data/mockData';
import { useChatStore } from '../../stores/chatStore';
import { telemetryService } from '../../services/telemetryService';
import {
  Sparkles,
  Zap,
  Clock,
  Skull,
  Coffee,
  ShieldAlert,
  Cpu,
  Eye,
  Coins,
  Rocket,
  Flame,
  X,
  HeartHandshake,
} from 'lucide-react';

const VIBE_QUESTIONS: VibeCheckQuestion[] = [
  {
    id: 'vq_1',
    question: 'Siberpunk şehirde Zombi İstilası başladı. Yanına alacağın ilk eşya:',
    category: 'Hayatta Kalma',
    timeLimitSec: 10,
    optionA: {
      text: 'Titanyum Kırma Levyesi & EMP Bombası',
      vibeTag: '#SavaşçıRuhu',
      icon: 'Skull',
    },
    optionB: {
      text: 'Nespresso Kapsüllü Kahve Makinesi',
      vibeTag: '#ÖnceKeyif',
      icon: 'Coffee',
    },
  },
  {
    id: 'vq_2',
    question: 'Yapay Zeka (AI) dünyayı ele geçirdi ve kontrolü aldı. İlk tepkin ne olur?',
    category: 'Siber Distopya',
    timeLimitSec: 10,
    optionA: {
      text: 'Yeraltı siber direnişine katıl ve hackle!',
      vibeTag: '#NeoDireniş',
      icon: 'ShieldAlert',
    },
    optionB: {
      text: 'Robotlara hızlı şarj ve kahve istasyonu aç!',
      vibeTag: '#AkıllıFırsatçı',
      icon: 'Cpu',
    },
  },
  {
    id: 'vq_3',
    question: 'Siber uzayda sana tek bir süper güç verilecek olsaydı:',
    category: 'Kuantum Güç',
    timeLimitSec: 10,
    optionA: {
      text: 'İnsanların gerçek auralarını ve yalanlarını okuma',
      vibeTag: '#AuraKâhini',
      icon: 'Eye',
    },
    optionB: {
      text: 'Saniyede 10.000 Nebula Coin basma gücü',
      vibeTag: '#KriptoBaronu',
      icon: 'Coins',
    },
  },
  {
    id: 'vq_4',
    question: 'İlk buluşmada karşındaki kişi 3D avatarıyla değil gerçek yüzüyle geldi:',
    category: 'Sosyal İkilem',
    timeLimitSec: 10,
    optionA: {
      text: 'Hemen kaç! Biyometrik güvenlik protokolü ihlali!',
      vibeTag: '#Sanalcı',
      icon: 'ShieldAlert',
    },
    optionB: {
      text: 'Cesaretine 10/10 ver ve oturup kahve ısmarla!',
      vibeTag: '#ÖzgüvenAşığı',
      icon: 'HeartHandshake',
    },
  },
  {
    id: 'vq_5',
    question: 'Mars Siber Kolonisi’ne tek yönlü VIP bilet kazandın:',
    category: 'Gelecek Vizyonu',
    timeLimitSec: 10,
    optionA: {
      text: 'Kıyafetlerimi topladım bile, ışınla beni!',
      vibeTag: '#KozmikGezgin',
      icon: 'Rocket',
    },
    optionB: {
      text: 'Dünya’nın gece kulüpleri ve sokak lezzetleri bırakılmaz!',
      vibeTag: '#DünyaAşığı',
      icon: 'Flame',
    },
  },
];

interface VibeCheckModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onMatchFound: (result: VibeCheckMatchResult) => void;
}

export const VibeCheckModal: React.FC<VibeCheckModalProps> = ({
  isOpen,
  onClose,
  user,
  onMatchFound,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(10);
  const [selectedChoice, setSelectedChoice] = useState<'A' | 'B' | null>(null);
  const [isSearchingMatch, setIsSearchingMatch] = useState(false);
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const { recordSwipe } = useChatStore();

  const currentQuestion = VIBE_QUESTIONS[currentQuestionIndex % VIBE_QUESTIONS.length];

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      const randomIndex = Math.floor(Math.random() * VIBE_QUESTIONS.length);
      setCurrentQuestionIndex(randomIndex);
      setTimeLeft(10);
      setSelectedChoice(null);
      setIsSearchingMatch(false);
      setQuestionStartTime(Date.now());
      telemetryService.logScreenView('vibe_check_minigame');
    }
  }, [isOpen]);

  // 10-second countdown timer
  useEffect(() => {
    if (!isOpen || selectedChoice !== null || isSearchingMatch) return;

    if (timeLeft <= 0) {
      // Auto-pick random if timed out
      handleSelect('A');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, timeLeft, selectedChoice, isSearchingMatch]);

  if (!isOpen) return null;

  const handleSelect = async (choice: 'A' | 'B') => {
    if (selectedChoice !== null) return;
    setSelectedChoice(choice);
    setIsSearchingMatch(true);

    const reactionTime = Math.max(0.8, (Date.now() - questionStartTime) / 1000);
    const chosenOptionText =
      choice === 'A' ? currentQuestion.optionA.text : currentQuestion.optionB.text;
    const vibeTag =
      choice === 'A' ? currentQuestion.optionA.vibeTag : currentQuestion.optionB.vibeTag;

    // Simulate real-time online matchmaking with compatible profile
    setTimeout(async () => {
      // Pick a random available discover profile
      const candidateProfiles = DISCOVER_PROFILES.filter((p) => p.id !== user.uid);
      const matchedProfile =
        candidateProfiles[Math.floor(Math.random() * candidateProfiles.length)] ||
        DISCOVER_PROFILES[0];

      // Auto-record like in chat store
      await recordSwipe(user.uid, matchedProfile.id, 'like');

      const matchResult: VibeCheckMatchResult = {
        matchedProfile,
        compatibilityScore: Math.floor(Math.random() * 8) + 92, // 92% to 99%
        chosenOption: choice,
        chosenOptionText,
        reactionTimeSeconds: parseFloat(reactionTime.toFixed(1)),
        vibeSynergy: vibeTag,
        isDestinyMatch: true,
      };

      setIsSearchingMatch(false);
      onMatchFound(matchResult);
    }, 1800);
  };

  const getOptionIcon = (iconName: string) => {
    switch (iconName) {
      case 'Skull':
        return <Skull className="w-6 h-6 text-[#ff5e7e]" />;
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-[#caff33]" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-[#00f0ff]" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-[#ffd700]" />;
      case 'Eye':
        return <Eye className="w-6 h-6 text-[#d0bcff]" />;
      case 'Coins':
        return <Coins className="w-6 h-6 text-[#ffd700]" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-[#ffaa00]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#ff5e7e]" />;
      default:
        return <HeartHandshake className="w-6 h-6 text-[#00f0ff]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn font-['Inter']">
      {/* Background Neon Grid */}
      <div className="relative w-full max-w-lg bg-[#131314] border-2 border-[#d0bcff]/40 rounded-3xl p-6 shadow-[0_0_60px_rgba(208,188,255,0.35)] flex flex-col gap-5 overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gradient-to-b from-[#571bc1]/40 to-transparent blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#571bc1] flex items-center justify-center text-white shadow-[0_0_15px_#571bc1]">
              <Zap className="w-4 h-4 text-[#caff33]" />
            </div>
            <div>
              <h2 className="font-['Montserrat'] text-base font-bold text-white flex items-center gap-2">
                <span>VIBE CHECK</span>
                <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full bg-[#caff33]/20 border border-[#caff33]/40 text-[#caff33] font-bold">
                  KADER EŞLEŞMESİ
                </span>
              </h2>
              <span className="text-xs text-[#c6c6cc]">
                Aynı şıkkı aynı hızda seçtiğin ruh ikizinle anında eşleş!
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Central Timer & Question */}
        <div className="relative z-10 flex flex-col items-center text-center gap-3">
          {/* Circular Countdown Progress */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-16 h-16 transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeWidth="4"
                className="text-white/10"
                fill="transparent"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="currentColor"
                strokeWidth="4"
                className={`transition-all duration-1000 ${
                  timeLeft <= 3 ? 'text-red-500' : 'text-[#caff33]'
                }`}
                fill="transparent"
                strokeDasharray={163.36}
                strokeDashoffset={163.36 - (163.36 * timeLeft) / 10}
              />
            </svg>
            <span
              className={`absolute text-lg font-bold font-['JetBrains_Mono'] ${
                timeLeft <= 3 ? 'text-red-400 animate-ping' : 'text-white'
              }`}
            >
              {timeLeft}s
            </span>
          </div>

          <span className="text-[11px] font-['JetBrains_Mono'] px-3 py-1 rounded-full bg-[#571bc1]/30 border border-[#d0bcff]/30 text-[#d0bcff] font-semibold uppercase tracking-wider">
            {currentQuestion.category}
          </span>

          <h3 className="font-['Montserrat'] text-base sm:text-lg font-bold text-white leading-snug px-2">
            "{currentQuestion.question}"
          </h3>
        </div>

        {/* Searching Animation Overlay or Option Cards */}
        {isSearchingMatch ? (
          <div className="relative z-10 py-10 flex flex-col items-center justify-center text-center gap-4 bg-black/40 rounded-2xl border border-white/10">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-2 border-[#00f0ff] border-t-transparent animate-spin" />
              <div className="absolute inset-2 rounded-full border-2 border-[#d0bcff] border-b-transparent animate-spin" style={{ animationDirection: 'reverse' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-[#caff33] animate-pulse" />
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-['Montserrat']">
                Aura Frekansları Taranıyor...
              </h4>
              <p className="text-xs text-[#c6c6cc] mt-1 font-['JetBrains_Mono']">
                Seninle aynı şıkkı seçen kullanıcı aranıyor ⚡
              </p>
            </div>
          </div>
        ) : (
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Option A */}
            <button
              onClick={() => handleSelect('A')}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-3 group relative overflow-hidden ${
                selectedChoice === 'A'
                  ? 'bg-[#571bc1]/40 border-[#d0bcff] shadow-[0_0_25px_rgba(87,27,193,0.6)]'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-[#d0bcff]/50 active:scale-95'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="w-7 h-7 rounded-xl bg-[#571bc1]/50 border border-[#d0bcff]/40 text-[#d0bcff] font-['JetBrains_Mono'] font-bold text-xs flex items-center justify-center shadow-sm">
                  A
                </span>
                {getOptionIcon(currentQuestion.optionA.icon)}
              </div>
              <p className="text-xs sm:text-sm font-bold text-white font-['Montserrat'] leading-snug">
                {currentQuestion.optionA.text}
              </p>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff] font-semibold">
                {currentQuestion.optionA.vibeTag}
              </span>
            </button>

            {/* Option B */}
            <button
              onClick={() => handleSelect('B')}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between gap-3 group relative overflow-hidden ${
                selectedChoice === 'B'
                  ? 'bg-[#caff33]/20 border-[#caff33] shadow-[0_0_25px_rgba(202,255,51,0.5)]'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-[#caff33]/50 active:scale-95'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <span className="w-7 h-7 rounded-xl bg-[#caff33]/20 border border-[#caff33]/40 text-[#caff33] font-['JetBrains_Mono'] font-bold text-xs flex items-center justify-center shadow-sm">
                  B
                </span>
                {getOptionIcon(currentQuestion.optionB.icon)}
              </div>
              <p className="text-xs sm:text-sm font-bold text-white font-['Montserrat'] leading-snug">
                {currentQuestion.optionB.text}
              </p>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33] font-semibold">
                {currentQuestion.optionB.vibeTag}
              </span>
            </button>
          </div>
        )}

        {/* Footer info */}
        <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-[#c6c6cc] font-['JetBrains_Mono']">
          <span>⚡ Günlük Hak: 1 / 1 (VIP: Sınırsız)</span>
          <span className="text-[#00f0ff]">{VIBE_QUESTIONS.length} Soru Havuzu</span>
        </div>
      </div>
    </div>
  );
};
