import React from 'react';
import { VibeCheckMatchResult, UserProfile } from '../../types';
import { Sparkles, Zap, MessageSquare, Heart, Check, X, ShieldCheck } from 'lucide-react';

interface VibeMatchSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  matchResult: VibeCheckMatchResult | null;
  user: UserProfile;
  onGoToChat: (matchId: string) => void;
}

export const VibeMatchSuccessModal: React.FC<VibeMatchSuccessModalProps> = ({
  isOpen,
  onClose,
  matchResult,
  user,
  onGoToChat,
}) => {
  if (!isOpen || !matchResult) return null;

  const { matchedProfile, compatibilityScore, chosenOptionText, reactionTimeSeconds, vibeSynergy } =
    matchResult;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-md bg-[#131314] border-2 border-[#ffd700] rounded-3xl p-6 shadow-[0_0_80px_rgba(255,215,0,0.4),0_0_30px_rgba(202,255,51,0.3)] flex flex-col items-center text-center gap-5 overflow-hidden">
        {/* Ambient Cosmic Particle Glow */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 h-72 bg-gradient-to-b from-[#ffd700]/30 via-[#571bc1]/20 to-transparent rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Badge */}
        <div className="relative z-10 flex flex-col items-center gap-1.5">
          <div className="px-4 py-1 rounded-full bg-gradient-to-r from-[#ffd700]/30 via-[#caff33]/25 to-[#ffd700]/30 border border-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.5)] flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#ffd700] animate-bounce" />
            <span className="font-['Montserrat'] font-extrabold text-xs tracking-wider text-[#ffd700] uppercase">
              VIBE MATCH! KADER EŞLEŞMESİ
            </span>
          </div>

          <h2 className="font-['Montserrat'] text-2xl font-black text-white mt-1 drop-shadow-md">
            Ruh İkizin Bulundu! ⚡
          </h2>
          <p className="text-xs text-[#c6c6cc]">
            Aynı soruda saniyeler içinde aynı tercihi yaptınız.
          </p>
        </div>

        {/* Dual Avatar Interlock Display */}
        <div className="relative z-10 flex items-center justify-center gap-2 my-1">
          {/* User Avatar */}
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#d0bcff] shadow-[0_0_20px_rgba(208,188,255,0.4)] flex items-center justify-center bg-gray-900">
              {(user.photoURL || user.avatar_url)?.trim() ? (
                <img
                  src={(user.photoURL || user.avatar_url)!.trim()}
                  alt={user.displayName || 'Kullanıcı'}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-cyan-400 font-bold text-2xl font-['Montserrat']">
                  {user.displayName?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              )}
            </div>
            <span className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-[#571bc1] border border-white/40 flex items-center justify-center text-[10px] text-white font-bold">
              Sen
            </span>
          </div>

          {/* Glowing Synergy Orb */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#ffd700] to-[#caff33] flex items-center justify-center shadow-[0_0_25px_#ffd700] animate-pulse">
            <Heart className="w-6 h-6 fill-black text-black" />
          </div>

          {/* Matched Avatar */}
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.5)] flex items-center justify-center bg-gray-900">
              {matchedProfile.avatarImg?.trim() ? (
                <img
                  src={matchedProfile.avatarImg.trim()}
                  alt={matchedProfile.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="text-cyan-400 font-bold text-2xl font-['Montserrat']">
                  {matchedProfile.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <span className="absolute -bottom-2 -left-2 w-6 h-6 rounded-full bg-[#ffd700] border border-white/40 flex items-center justify-center text-[10px] text-black font-bold">
              {matchedProfile.name[0]}
            </span>
          </div>
        </div>

        {/* Compatibility Metrics Panel */}
        <div className="relative z-10 w-full p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#c6c6cc] font-['JetBrains_Mono']">Vibe Rezonansı:</span>
            <span className="font-['Montserrat'] font-bold text-[#caff33] text-sm shadow-sm">
              %{compatibilityScore} Uyum
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-[#c6c6cc] font-['JetBrains_Mono']">Reaksiyon Hızı:</span>
            <span className="font-['JetBrains_Mono'] font-bold text-[#ffd700]">
              ⚡ {reactionTimeSeconds}s rekor süre
            </span>
          </div>

          <div className="pt-2 border-t border-white/10 text-left">
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff] block">
              Ortak Tercih:
            </span>
            <p className="text-xs font-semibold text-white mt-0.5 line-clamp-2">
              "{chosenOptionText}"
            </p>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33] font-bold mt-1 inline-block">
              {vibeSynergy}
            </span>
          </div>
        </div>

        {/* Actions: Start Chat vs Keep Browsing */}
        <div className="relative z-10 w-full flex flex-col gap-2">
          <button
            onClick={() => onGoToChat(matchedProfile.id)}
            className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#ffd700] via-[#caff33] to-[#ffd700] text-black font-['Montserrat'] font-black text-xs shadow-[0_0_30px_rgba(255,215,0,0.6)] hover:opacity-95 active:scale-95 transition flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 fill-black" />
            <span>ÖZEL KADER SOHBETİNİ BAŞLAT</span>
          </button>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#c6c6cc] transition"
          >
            Keşfetmeye Devam Et
          </button>
        </div>
      </div>
    </div>
  );
};
