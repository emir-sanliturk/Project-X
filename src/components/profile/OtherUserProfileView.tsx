import React, { useState } from 'react';
import { UserProfile, FeedPost } from '../../types';
import { firebaseAuth } from '../../services/firebase';
import { ReportModal } from '../ugc/ReportModal';
import { BlockConfirmModal } from '../ugc/BlockConfirmModal';
import {
  ArrowLeft,
  MoreVertical,
  VolumeX,
  Volume2,
  ShieldBan,
  AlertTriangle,
  MessageSquare,
  UserPlus,
  UserCheck,
  Sparkles,
  MapPin,
  Grid,
  Info,
  ShieldCheck,
  User,
  Radio,
} from 'lucide-react';

export interface OtherUserTarget {
  uid: string;
  displayName: string;
  username?: string;
  avatarUrl?: string;
  bio?: string;
  age?: number;
  location?: string;
  auraTags?: string[];
  followersCount?: number;
  followingCount?: number;
  postsCount?: number;
  isOnline?: boolean;
  galleryUrls?: string[];
}

interface OtherUserProfileViewProps {
  currentUser: UserProfile;
  targetUser?: OtherUserTarget;
  onBack: () => void;
  onSendMessage?: (targetUid: string) => void;
  onUserBlocked?: (targetUid: string) => void;
}

export const OtherUserProfileView: React.FC<OtherUserProfileViewProps> = ({
  currentUser,
  targetUser,
  onBack,
  onSendMessage,
  onUserBlocked,
}) => {
  // Target user fallback if none passed
  const profile: OtherUserTarget = targetUser || {
    uid: 'user_target_01',
    displayName: '',
    username: '',
    avatarUrl: '',
    bio: '',
    age: undefined,
    location: '',
    auraTags: [],
    followersCount: 0,
    followingCount: 0,
    postsCount: 0,
    isOnline: false,
    galleryUrls: [],
  };

  // State
  const [isFollowing, setIsFollowing] = useState(false);
  const [followersCount, setFollowersCount] = useState(profile.followersCount || 0);
  const [isMuted, setIsMuted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'posts' | 'about'>('posts');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Handle Follow Toggle
  const handleToggleFollow = () => {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowersCount((prev) => Math.max(0, prev - 1));
      showToast(`${displayNameText} takipten çıkarıldı.`);
    } else {
      setIsFollowing(true);
      setFollowersCount((prev) => prev + 1);
      showToast(`${displayNameText} takip ediliyor! ✨`);
    }
  };

  // Handle Mute Toggle
  const handleToggleMute = () => {
    setIsDropdownOpen(false);
    if (isMuted) {
      setIsMuted(false);
      showToast(`${displayNameText} sessizden çıkarıldı. 🔊`);
    } else {
      setIsMuted(true);
      showToast(`${displayNameText} sessize alındı. 🔇`);
    }
  };

  // Handle Block Action
  const handleBlockSuccess = () => {
    showToast(`${displayNameText} engellendi.`);
    if (onUserBlocked) {
      onUserBlocked(profile.uid);
    }
    setTimeout(() => {
      onBack();
    }, 800);
  };

  // ==========================================
  // KOŞULLU GÖSTERİM (TRUE EMPTY STATE MANTIĞI)
  // ==========================================

  // 1. Kullanıcı Adı (Username): Boşsa @kullanici_adi_belirlenmedi
  const rawUsername = profile.username || profile.displayName || '';
  const usernameDisplay = rawUsername.trim()
    ? `@${rawUsername.trim().replace(/^@/, '').toLowerCase().replace(/\s+/g, '_')}`
    : '@kullanici_adi_belirlenmedi';

  // 2. İsim ve Yaş: İsim boşsa "İsim Belirlenmedi". Yaş boşsa gizle.
  const rawDisplayName = (profile.displayName || '').trim();
  const displayNameText = rawDisplayName || 'İsim Belirlenmedi';
  const hasAge =
    profile.age !== undefined &&
    profile.age !== null &&
    !isNaN(Number(profile.age)) &&
    Number(profile.age) > 0;
  const nameAndAgeDisplay = hasAge ? `${displayNameText}, ${profile.age}` : displayNameText;

  // 3. Biyografi: Boşsa fallback
  const bioDisplay =
    profile.bio && profile.bio.trim().length > 0
      ? profile.bio.trim()
      : 'Henüz bir biyografi eklemedi.';

  // 4. Avatar
  const avatarUrlClean = profile.avatarUrl?.trim() || '';
  const hasAvatarImg = avatarUrlClean.length > 0;

  const galleryList = (profile.galleryUrls || []).filter(
    (url): url is string => typeof url === 'string' && url.trim().length > 0
  );

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-w-md mx-auto bg-gray-950 text-white font-sans overflow-hidden select-none relative">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#161822]/95 border border-cyan-500/50 px-4 py-2 rounded-full text-xs text-white shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center gap-2 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-150">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header Bar */}
      <header className="px-4 py-3.5 flex justify-between items-center bg-[#0d0f17]/90 backdrop-blur-md z-30 border-b border-white/10 sticky top-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer active:scale-95"
            title="Geri"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-1.5">
            <h1 className="text-sm font-bold tracking-tight text-white font-['Montserrat'] truncate max-w-[180px]">
              {usernameDisplay}
            </h1>
            {isMuted && (
              <VolumeX className="w-3.5 h-3.5 text-amber-400" title="Sessize Alındı" />
            )}
          </div>
        </div>

        {/* Üç Nokta (Kebab Menu) Butonu */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-200 cursor-pointer ${
              isDropdownOpen
                ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300 hover:text-white'
            }`}
            title="Seçenekler"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {/* Cyberpunk Açılır Menü (Dropdown) */}
          {isDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40 bg-transparent"
                onClick={() => setIsDropdownOpen(false)}
              />
              <div className="absolute right-0 top-11 w-48 bg-[#111422]/95 backdrop-blur-xl border border-white/15 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.8)] py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                {/* 1. 🔇 Sessize Al */}
                <button
                  onClick={handleToggleMute}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-gray-200 hover:text-white hover:bg-white/10 flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <>
                      <Volume2 className="w-4 h-4 text-emerald-400" />
                      <span>Sesi Aç</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-4 h-4 text-amber-400" />
                      <span>Sessize Al</span>
                    </>
                  )}
                </button>

                <div className="h-[1px] bg-white/10 my-1" />

                {/* 2. 🛑 Engelle */}
                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsBlockModalOpen(true);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <ShieldBan className="w-4 h-4 text-red-400" />
                  <span>Engelle</span>
                </button>

                {/* 3. ⚠️ Şikayet Et */}
                <button
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsReportModalOpen(true);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-amber-400 hover:text-amber-300 hover:bg-amber-500/10 flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Şikayet Et</span>
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Profile Body */}
      <main className="flex-1 overflow-y-auto pb-24 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {/* Instagram Tarzı Profil Üst Alanı */}
        <div className="px-5 pt-5 pb-4 border-b border-white/5">
          <div className="flex items-center justify-between gap-4 mb-4">
            {/* Avatar & Neon Frame */}
            <div className="relative w-20 h-20 rounded-full p-[2.5px] bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 shadow-[0_0_20px_rgba(0,240,255,0.25)] shrink-0">
              {hasAvatarImg ? (
                <img
                  src={avatarUrlClean}
                  alt={displayNameText}
                  className="w-full h-full rounded-full object-cover border-2 border-gray-950"
                />
              ) : rawDisplayName ? (
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center border-2 border-gray-950 text-cyan-400 font-bold text-2xl font-['Montserrat']">
                  {rawDisplayName.charAt(0).toUpperCase()}
                </div>
              ) : (
                <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center border-2 border-gray-950 text-cyan-400">
                  <User className="w-9 h-9 text-cyan-400/80" />
                </div>
              )}

              {profile.isOnline && (
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-400 border-2 border-gray-950 rounded-full shadow-[0_0_8px_#34d399]" />
              )}
            </div>

            {/* İstatistikler (Gönderi, Takipçi, Takip) */}
            <div className="flex-1 flex justify-around items-center text-center">
              <div>
                <span className="block text-base font-black text-white font-['Montserrat']">
                  {galleryList.length}
                </span>
                <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">
                  Gönderi
                </span>
              </div>
              <div className="border-x border-white/10 px-4">
                <span className="block text-base font-black text-cyan-400 font-['Montserrat']">
                  {followersCount}
                </span>
                <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">
                  Takipçi
                </span>
              </div>
              <div>
                <span className="block text-base font-black text-white font-['Montserrat']">
                  {profile.followingCount || 0}
                </span>
                <span className="text-[10px] text-gray-400 uppercase font-semibold tracking-wider">
                  Takip
                </span>
              </div>
            </div>
          </div>

          {/* İsim ve Yaş */}
          <h2 className="text-lg font-black text-white tracking-tight flex items-center gap-1.5">
            <span>{nameAndAgeDisplay}</span>
            {profile.isOnline && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                Online
              </span>
            )}
          </h2>

          {/* Biyografi */}
          <p className="text-xs text-gray-300 mt-1.5 leading-relaxed font-normal">
            {bioDisplay}
          </p>

          {/* Location & Tags if any */}
          {profile.location && (
            <div className="flex items-center gap-1 mt-2 text-[11px] text-gray-400">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>{profile.location}</span>
            </div>
          )}

          {profile.auraTags && profile.auraTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {profile.auraTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] text-cyan-300 font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* ==========================================
              ANA ETKİLEŞİM BUTONLARI (TAKİP ET & MESAJ GÖNDER)
              ========================================== */}
          <div className="grid grid-cols-2 gap-2.5 mt-4">
            {/* 1. Takip Et Butonu (Renkli / Vurgulu) */}
            <button
              onClick={handleToggleFollow}
              className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                isFollowing
                  ? 'bg-white/10 hover:bg-white/15 border border-white/20 text-gray-200'
                  : 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white shadow-[0_0_20px_rgba(0,240,255,0.35)]'
              }`}
            >
              {isFollowing ? (
                <>
                  <UserCheck className="w-4 h-4 text-cyan-300" />
                  <span>Takip Ediliyor</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Takip Et</span>
                </>
              )}
            </button>

            {/* 2. Mesaj Gönder Butonu (İkincil / Borderlı) */}
            <button
              onClick={() => {
                if (onSendMessage) {
                  onSendMessage(profile.uid);
                } else {
                  showToast('Mesajlaşma başlatılıyor...');
                }
              }}
              className="py-2.5 px-4 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/15 text-white transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span>Mesaj Gönder</span>
            </button>
          </div>
        </div>

        {/* Tab Menüsü (Gönderiler / Hakkında) */}
        <div className="flex border-b border-white/10 bg-[#0a0c14]">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 text-xs font-bold transition-colors border-b-2 cursor-pointer ${
              activeTab === 'posts'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/20'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Gönderiler</span>
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={`flex-1 py-3 flex items-center justify-center gap-2 text-xs font-bold transition-colors border-b-2 cursor-pointer ${
              activeTab === 'about'
                ? 'border-cyan-400 text-cyan-400 bg-cyan-950/20'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>Hakkında</span>
          </button>
        </div>

        {/* Tab 1: Gönderiler ve Fotoğraf Grid'i */}
        {activeTab === 'posts' && (
          <div className="p-3">
            {galleryList.length === 0 ? (
              <div className="py-16 px-4 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-gray-500 mb-3">
                  <Grid className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-gray-300 mb-1">
                  Henüz Gönderi Yok
                </h4>
                <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                  Bu kullanıcı henüz fotoğraf veya gönderi paylaşmadı.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1.5">
                {galleryList.map((imgUrl, idx) => (
                  <div
                    key={idx}
                    className="aspect-square bg-gray-900 rounded-lg overflow-hidden border border-white/10 group relative"
                  >
                    <img
                      src={imgUrl}
                      alt={`Gönderi ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Hakkında & Rozetler */}
        {activeTab === 'about' && (
          <div className="p-5 space-y-4 text-xs text-gray-300">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2.5">
              <div className="flex items-center gap-2 text-cyan-400 font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>Ağ Bilgisi</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gray-500">Kullanıcı Kimliği</span>
                <span className="font-mono text-gray-300">
                  {profile.uid.slice(0, 10)}...
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-gray-500">Durum</span>
                <span className="text-emerald-400 font-semibold">Aktif Üye</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Bağlantı Türü</span>
                <span className="text-gray-300">Siber Gezgin</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* UGC Report Modal */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        currentUser={currentUser}
        targetType="profile"
        targetId={profile.uid}
        reportedUid={profile.uid}
        reportedName={displayNameText}
        onReportSubmitted={() => {
          showToast('Şikayetiniz moderasyon ekibine iletildi. 🛡️');
        }}
      />

      {/* UGC Block Confirm Modal */}
      <BlockConfirmModal
        isOpen={isBlockModalOpen}
        onClose={() => setIsBlockModalOpen(false)}
        targetUid={profile.uid}
        targetName={displayNameText}
        onBlockedSuccess={handleBlockSuccess}
      />
    </div>
  );
};
