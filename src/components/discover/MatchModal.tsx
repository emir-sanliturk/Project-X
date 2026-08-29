import React from 'react';
import { DiscoverProfile, UserProfile } from '../../types';
import { MessageSquare, Sparkles, X, HeartHandshake } from 'lucide-react';

interface MatchModalProps {
  isOpen: boolean;
  match: DiscoverProfile | null;
  user: UserProfile;
  onClose: () => void;
  onGoToChat: (matchId: string) => void;
}

export const MatchModal: React.FC<MatchModalProps> = ({
  isOpen,
  match,
  user,
  onClose,
  onGoToChat,
}) => {
  if (!isOpen || !match) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn">
      {/* Background Neon Sparks */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#571bc1]/30 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-[#caff33]/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-md bg-[#131314]/90 border border-white/20 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(87,27,193,0.4)] flex flex-col items-center text-center overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#c6c6cc] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Celebratory badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#571bc1]/40 border border-[#d0bcff]/50 text-[#d0bcff] text-xs font-['JetBrains_Mono'] font-bold mb-4 shadow-[0_0_15px_rgba(208,188,255,0.3)]">
          <Sparkles className="w-3.5 h-3.5 text-[#caff33]" />
          AETHER EŞLEŞMESİ SAĞLANDI!
        </div>

        <h2 className="font-['Montserrat'] text-2xl md:text-3xl font-black text-white tracking-tight drop-shadow-[0_0_15px_rgba(208,188,255,0.6)]">
          Aura Senkronizasyonu!
        </h2>
        <p className="text-xs md:text-sm text-[#c6c6cc] font-['Inter'] mt-1 mb-6">
          <strong className="text-[#d0bcff]">{user.displayName}</strong> ve <strong className="text-[#caff33]">{match.name}</strong> dijital frekansları %{match.compatibilityScore} uyumlu.
        </p>

        {/* Overlapping holographic avatars */}
        <div className="relative flex items-center justify-center h-32 w-full my-2">
          {/* User Avatar */}
          <div className="absolute left-1/4 -translate-x-1/2 w-24 h-24 rounded-full p-[2px] bg-gradient-to-tr from-[#571bc1] to-[#d0bcff] shadow-[0_0_25px_rgba(208,188,255,0.5)] z-10 animate-[bounce_3s_ease-in-out_infinite] flex items-center justify-center">
            {(user.photoURL || user.avatar_url)?.trim() ? (
              <img
                src={(user.photoURL || user.avatar_url)!.trim()}
                alt={user.displayName || 'Kullanıcı'}
                className="w-full h-full rounded-full object-cover bg-[#131314]"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-cyan-400 font-bold text-xl">
                {user.displayName?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
          </div>

          {/* Connection Link */}
          <div className="w-12 h-12 rounded-full bg-[#571bc1] border border-white/30 flex items-center justify-center text-[#caff33] z-20 shadow-[0_0_20px_rgba(87,27,193,0.8)]">
            <HeartHandshake className="w-6 h-6" />
          </div>

          {/* Match Avatar */}
          <div className="absolute right-1/4 translate-x-1/2 w-24 h-24 rounded-full p-[2px] bg-gradient-to-tr from-[#caff33] to-[#571bc1] shadow-[0_0_25px_rgba(202,255,51,0.5)] z-10 animate-[bounce_3s_ease-in-out_infinite_0.5s] flex items-center justify-center">
            {match.avatarImg?.trim() ? (
              <img
                src={match.avatarImg.trim()}
                alt={match.name}
                className="w-full h-full rounded-full object-cover bg-[#131314]"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-cyan-400 font-bold text-xl">
                {match.name.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
        </div>

        {/* Match details & roleplay prompt hook */}
        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-3.5 my-4 text-left">
          <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff] uppercase tracking-wider block mb-1">
            GİRİŞ SENARYOSU:
          </span>
          <p className="text-xs text-white/90 font-['Inter'] italic">
            &ldquo;{match.roleplayPrompt}&rdquo;
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-2.5 w-full mt-2">
          <button
            onClick={() => onGoToChat(match.id)}
            className="w-full py-3.5 px-6 rounded-xl bg-[#d0bcff] hover:bg-white text-[#23005c] font-['Montserrat'] font-bold text-sm shadow-[0_0_25px_rgba(208,188,255,0.6)] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            Neon Lounge&apos;da Sohbete Başla
          </button>

          <button
            onClick={onClose}
            className="w-full py-3 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-[#c6c6cc] hover:text-white font-['JetBrains_Mono'] text-xs font-semibold transition-colors"
          >
            Keşfetmeye Devam Et
          </button>
        </div>
      </div>
    </div>
  );
};
