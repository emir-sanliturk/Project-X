import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { ThreeAvatarCanvas } from '../avatar/ThreeAvatarCanvas';
import { ReadyPlayerMeModal } from '../avatar/ReadyPlayerMeModal';
import { Web3WalletModal } from '../web3/Web3WalletModal';
import { NFTAvatarBadge } from '../web3/NFTAvatarBadge';
import { useUserStore } from '../../stores/userStore';
import { Sparkles, Shield, Award, Crown, Zap, Edit3, Box, Layers, Globe, Hexagon, Wallet } from 'lucide-react';

interface AvatarShowcaseProps {
  user: UserProfile;
  onNavigateToAvatarCreator: () => void;
}

export const AvatarShowcase: React.FC<AvatarShowcaseProps> = ({
  user,
  onNavigateToAvatarCreator,
}) => {
  const { saveAvatarGlbUrl } = useUserStore();
  const [is3DMode, setIs3DMode] = useState(true);
  const [isRpmModalOpen, setIsRpmModalOpen] = useState(false);
  const [isWeb3ModalOpen, setIsWeb3ModalOpen] = useState(false);
  const { avatar_data } = user;

  // Derive display names for equipped items
  const clothingLabel =
    avatar_data.clothing === 'fire-jacket'
      ? 'Alevli Magma Ceket (Legendary)'
      : avatar_data.clothing === 'stealth-tactical'
      ? 'Hayalet Zırhı (Tactical)'
      : avatar_data.clothing === 'luminescent-robe'
      ? 'Lüminesans Büyücü Pelerini'
      : 'Cyber Nomad Techwear';

  const auraGlowColor =
    avatar_data.aura === 'electric'
      ? 'rgba(208, 188, 255, 0.5)'
      : avatar_data.aura === 'nebula'
      ? 'rgba(255, 94, 126, 0.5)'
      : avatar_data.aura === 'pixel-rain'
      ? 'rgba(0, 240, 255, 0.5)'
      : 'rgba(202, 255, 51, 0.5)';

  const badges = user.badges || ['Kurucu Üye (Founder)', 'Siberpunk Öncüsü', 'Rol Yapıcı'];

  return (
    <div className="bg-[#1b1b1c]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-[0_10px_35px_rgba(0,0,0,0.6)] relative overflow-hidden">
      {/* Background Aura Radial */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full filter blur-[70px] pointer-events-none opacity-40"
        style={{ backgroundColor: auraGlowColor }}
      />

      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        {/* 3D WebGL Avatar Viewport Stage (Prompt 13) */}
        <div className="relative w-full md:w-56 flex flex-col items-center">
          <div
            className={`w-full aspect-[4/5] rounded-3xl p-[2px] shadow-xl relative overflow-hidden transition-all duration-300 ${
              user.has_verified_nft
                ? 'bg-gradient-to-tr from-[#ffd700] via-[#ff00ea] to-[#00f0ff] p-[3px] shadow-[0_0_35px_rgba(255,215,0,0.45)]'
                : 'bg-gradient-to-tr from-[#571bc1] via-[#d0bcff] to-[#00f0ff]'
            }`}
            style={{ boxShadow: user.has_verified_nft ? '0 0 35px rgba(255,215,0,0.5)' : `0 0 25px ${auraGlowColor}` }}
          >
            {is3DMode ? (
              <div className="w-full h-full bg-[#0a0e17] rounded-[22px] overflow-hidden relative">
                <ThreeAvatarCanvas
                  avatarData={user.avatar_data}
                  avatarUrl={user.avatar_url || user.avatar_glb_url}
                  height="100%"
                  showControls={true}
                  cameraDistanceDefault={3.8}
                />
              </div>
            ) : (
              <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#131314] relative">
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            )}

            {/* Verified NFT Hexagon VIP Badge */}
            {user.has_verified_nft ? (
              <div className="absolute top-2 right-2 bg-gradient-to-r from-[#ffd700] via-[#ff00ea] to-[#00f0ff] text-black text-[10px] font-black px-2 py-0.5 rounded-full shadow-[0_0_15px_rgba(255,215,0,0.6)] flex items-center gap-1 z-20">
                <Hexagon className="w-3 h-3 stroke-[3]" />
                <span>NFT VIP</span>
              </div>
            ) : user.is_vip ? (
              <div className="absolute top-2 right-2 bg-gradient-to-r from-[#ffd700] to-[#ffaa00] text-black text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg flex items-center gap-1 border border-white/40 z-20">
                <Crown className="w-3 h-3 fill-black" />
                <span>VIP</span>
              </div>
            ) : null}

            {/* 3D/2D Mode Switcher Button */}
            <button
              onClick={() => setIs3DMode(!is3DMode)}
              className="absolute top-2 left-2 p-1.5 rounded-xl bg-black/60 border border-white/20 text-[#00f0ff] hover:bg-black/80 text-[10px] font-['JetBrains_Mono'] z-20 flex items-center gap-1 shadow-md"
              title="3D / 2D Görünümünü Değiştir"
            >
              <Box className="w-3 h-3" />
              <span>{is3DMode ? '3D' : '2D'}</span>
            </button>
          </div>

          {/* Action Buttons for Avatar Customization, RPM & Web3 */}
          <div className="grid grid-cols-3 gap-1.5 w-full mt-3">
            <button
              onClick={onNavigateToAvatarCreator}
              className="py-1.5 px-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] font-['JetBrains_Mono'] text-[#d0bcff] hover:text-white flex items-center justify-center gap-1 transition"
            >
              <Edit3 className="w-3 h-3" />
              <span>Karakter</span>
            </button>

            <button
              id="rpm-studio-open-btn"
              onClick={() => setIsRpmModalOpen(true)}
              className="py-1.5 px-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] font-['JetBrains_Mono'] text-white flex items-center justify-center gap-1 transition"
            >
              <Globe className="w-3 h-3 text-[#00f0ff]" />
              <span>RPM 3D</span>
            </button>

            <button
              onClick={() => setIsWeb3ModalOpen(true)}
              className="py-1.5 px-1 rounded-xl bg-gradient-to-r from-[#ffd700]/30 to-[#ff00ea]/30 hover:opacity-90 border border-[#ffd700]/50 text-[9px] font-['JetBrains_Mono'] text-[#ffd700] font-bold flex items-center justify-center gap-1 transition shadow-[0_0_10px_rgba(255,215,0,0.25)]"
              title="Web3 Cüzdan & NFT Avatar"
            >
              <Wallet className="w-3 h-3 text-[#ffd700]" />
              <span>Web3</span>
            </button>
          </div>
        </div>

        {/* Character Info & Equipped Gear Details */}
        <div className="flex-1 text-center md:text-left space-y-3 w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide flex items-center justify-center md:justify-start gap-2">
                <span>{user.displayName}</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#caff33] animate-pulse" title="Çevrimiçi" />
              </h2>
              <p className="text-xs text-[#c6c6cc] font-['JetBrains_Mono'] mt-0.5">
                {user.status_text || 'Siber frekansta yeni bir macera arıyor...'}
              </p>
            </div>

            <div className="flex items-center justify-center md:justify-end gap-1.5 mt-1 sm:mt-0">
              <span className="text-[11px] font-['JetBrains_Mono'] text-[#d0bcff] bg-[#571bc1]/40 border border-[#d0bcff]/30 px-2.5 py-1 rounded-full">
                🪙 {user.nebula_coins.toLocaleString()} NC
              </span>
            </div>
          </div>

          {/* Equipped Cosmetics Grid */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="bg-white/5 border border-white/10 p-2.5 rounded-2xl flex items-center gap-2.5">
              <Zap className="w-4 h-4 text-[#00f0ff] flex-shrink-0" />
              <div className="text-left overflow-hidden">
                <span className="text-[9px] text-[#c6c6cc] block uppercase font-['JetBrains_Mono']">
                  Kıyafet Modeli
                </span>
                <span className="text-[11px] text-white font-medium truncate block">
                  {clothingLabel}
                </span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 p-2.5 rounded-2xl flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#caff33] flex-shrink-0" />
              <div className="text-left overflow-hidden">
                <span className="text-[9px] text-[#c6c6cc] block uppercase font-['JetBrains_Mono']">
                  Kuşanılan Aura
                </span>
                <span className="text-[11px] text-white font-medium truncate block capitalize">
                  {avatar_data.aura} Parıltısı
                </span>
              </div>
            </div>
          </div>

          {/* 3D GLB Model Status Info (Prompt 13) */}
          {user.avatar_url && (
            <div className="p-2 rounded-xl bg-black/40 border border-[#00f0ff]/20 flex items-center justify-between text-[10px] font-['JetBrains_Mono'] text-[#00f0ff]">
              <span className="flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5" />
                Firestore 3D GLB: users/{user.uid}/avatar_url
              </span>
              <span className="text-white/60 truncate max-w-[120px]">
                {user.avatar_url.split('/').pop()}
              </span>
            </div>
          )}

          {/* Badges Showcase */}
          <div className="pt-1">
            <span className="text-[10px] text-[#c6c6cc] uppercase font-['JetBrains_Mono'] block mb-1.5 flex items-center gap-1">
              <Award className="w-3 h-3 text-[#ffd700]" />
              <span>Kazanılan Rozetler & Onurlar</span>
            </span>
            <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
              {badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/15 text-[10px] font-['JetBrains_Mono'] text-white flex items-center gap-1 shadow-sm"
                >
                  <Shield className="w-2.5 h-2.5 text-[#d0bcff]" />
                  <span>{badge}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Ready Player Me 3D Studio Modal (Prompt 13) */}
      <ReadyPlayerMeModal
        isOpen={isRpmModalOpen}
        onClose={() => setIsRpmModalOpen(false)}
        currentGlbUrl={user.avatar_url}
        onAvatarExported={(glbUrl) => {
          saveAvatarGlbUrl(glbUrl);
        }}
      />

      {/* Web3 Wallet & NFT Avatar Modal (Prompt 44) */}
      <Web3WalletModal
        isOpen={isWeb3ModalOpen}
        onClose={() => setIsWeb3ModalOpen(false)}
        currentUser={user}
      />
    </div>
  );
};
