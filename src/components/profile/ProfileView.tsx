import React, { useState, useRef } from 'react';
import { UserProfile } from '../../types';
import { firebaseAuth } from '../../services/firebase';
import { EditBioModal } from './EditBioModal';
import { BlockedUsersModal } from '../ugc/BlockedUsersModal';
import { DeleteAccountModal } from '../ugc/DeleteAccountModal';
import { Settings, Ban, LogOut, Trash2, ChevronRight, Sparkles, X, Plus, Camera, User } from 'lucide-react';

interface ProfileViewProps {
  user: UserProfile;
  onNavigateToAvatarCreator?: () => void;
  onNavigateToStore?: () => void;
  onNavigateToAdmin?: () => void;
  onNavigateToDevPanel?: () => void;
  onAccountDeleted?: () => void;
  onLogout?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onAccountDeleted,
  onLogout,
}) => {
  const [currentUser, setCurrentUser] = useState<UserProfile>(user);
  const [isEditBioModalOpen, setIsEditBioModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isBlockedUsersOpen, setIsBlockedUsersOpen] = useState(false);
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleSaveBio = (data: {
    bio: string;
    status_text: string;
    age: number;
    location: string;
  }) => {
    const updated = firebaseAuth.updateProfileDetails(data);
    if (updated) {
      setCurrentUser(updated);
      setToastMsg('Profil başarıyla güncellendi! ✨');
      setTimeout(() => setToastMsg(null), 3000);
    }
  };

  const handleLogoutAction = async () => {
    setIsSettingsOpen(false);
    await firebaseAuth.signOut();
    if (onLogout) {
      onLogout();
    }
  };

  const handleAvatarFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64Url = reader.result as string;
      const updated = firebaseAuth.updateProfileDetails({ avatar_url: base64Url });
      if (updated) {
        setCurrentUser(updated);
        setToastMsg('Avatar güncellendi! 📷');
        setTimeout(() => setToastMsg(null), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64Url = reader.result as string;
      const currentGallery = currentUser.gallery_urls || [];
      const updatedGallery = [...currentGallery, base64Url];
      const updated = firebaseAuth.updateProfileDetails({ gallery_urls: updatedGallery });
      if (updated) {
        setCurrentUser(updated);
        setToastMsg('Yeni fotoğraf galeriye eklendi! 📸');
        setTimeout(() => setToastMsg(null), 3000);
      }
    };
    reader.readAsDataURL(file);
  };

  const galleryImages: string[] = (currentUser.gallery_urls || []).filter(
    (url): url is string => typeof url === 'string' && url.trim().length > 0
  );

  // ==========================================
  // KOŞULLU GÖSTERİM (TRUE EMPTY STATE MANTIĞI)
  // ==========================================

  // 1. Kullanıcı Adı (Username): Değer boşsa @kullanici_adi_belirlenmedi
  const rawUsername =
    (currentUser as any).username ||
    currentUser.displayName ||
    (currentUser as any).display_name ||
    '';
  const usernameDisplay = rawUsername.trim()
    ? `@${rawUsername.trim().replace(/^@/, '').toLowerCase().replace(/\s+/g, '_')}`
    : '@kullanici_adi_belirlenmedi';

  // 2. İsim ve Yaş: İsim boşsa "İsim Belirlenmedi". Yaş boş/null ise yaş ibaresini gizle.
  const rawDisplayName = (
    currentUser.displayName ||
    (currentUser as any).display_name ||
    ''
  ).trim();
  const displayNameText = rawDisplayName || 'İsim Belirlenmedi';
  const hasAge =
    currentUser.age !== undefined &&
    currentUser.age !== null &&
    !isNaN(Number(currentUser.age)) &&
    Number(currentUser.age) > 0;

  const nameAndAgeDisplay = hasAge
    ? `${displayNameText}, ${currentUser.age}`
    : displayNameText;

  // 3. Biyografi: Boşsa "Henüz bir biyografi eklemedin. Profilini düzenleyerek kendini tanıt."
  const bioDisplay =
    currentUser.bio && currentUser.bio.trim().length > 0
      ? currentUser.bio.trim()
      : 'Henüz bir biyografi eklemedin. Profilini düzenleyerek kendini tanıt.';

  // 4. Avatar görseli veya baş harf
  const avatarImageSrc = (currentUser.avatar_url?.trim() || currentUser.photoURL?.trim() || '');
  const hasAvatarImg = avatarImageSrc.length > 0;

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-w-md mx-auto bg-gray-950 text-white font-sans overflow-hidden select-none relative">
      {/* Hidden File Inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handlePhotoUpload}
      />
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleAvatarFileSelect}
      />

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#161822]/95 border border-cyan-500/50 px-4 py-2 rounded-full text-xs text-white shadow-[0_0_20px_rgba(0,240,255,0.3)] flex items-center gap-2 backdrop-blur-xl">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <header className="px-5 py-3.5 flex justify-between items-center bg-[#0d0f17]/90 backdrop-blur-md z-20 border-b border-white/10 sticky top-0">
        <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
          <span className="font-['Montserrat'] tracking-wide">
            {usernameDisplay}
          </span>
          <span className="w-2 h-2 bg-[#00f0ff] rounded-full shadow-[0_0_8px_#00f0ff]" />
        </h1>
        <button
          onClick={() => setIsSettingsOpen(!isSettingsOpen)}
          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 ${
            isSettingsOpen
              ? 'bg-[#8b5cf6]/20 border-[#8b5cf6] text-[#d0bcff] shadow-[0_0_15px_rgba(139,92,246,0.4)] rotate-45'
              : 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300 hover:text-white shadow-sm'
          }`}
          title="Ayarlar & Güvenlik"
        >
          {isSettingsOpen ? <X className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
        </button>
      </header>

      {/* Settings Dropdown Sheet (Cyberpunk Aesthetic) */}
      {isSettingsOpen && (
        <div className="relative z-30 px-4 py-3 bg-[#111422]/95 backdrop-blur-2xl border-b border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.8)] animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex items-center justify-between px-1 mb-2">
            <span className="text-[10px] font-['JetBrains_Mono'] tracking-wider uppercase text-white/50 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
              Hesap & Güvenlik
            </span>
            <span className="text-[10px] font-['JetBrains_Mono'] text-white/40">
              ID: {currentUser.uid ? currentUser.uid.slice(0, 8) : '---'}
            </span>
          </div>

          <div className="space-y-1.5">
            {/* 1. Engellenen Kullanıcılar */}
            <button
              onClick={() => {
                setIsSettingsOpen(false);
                setIsBlockedUsersOpen(true);
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-white/15 transition-all flex items-center justify-between group active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 flex items-center justify-center text-[#c084fc] group-hover:shadow-[0_0_10px_rgba(139,92,246,0.3)] transition-all">
                  <Ban className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-gray-200 group-hover:text-white transition-colors">
                    Engellenen Kullanıcılar
                  </div>
                  <div className="text-[10px] text-gray-400">
                    Engellenen hesapları görüntüle ve yönet
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-gray-300 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* 2. Çıkış Yap (Logout) */}
            <button
              onClick={handleLogoutAction}
              className="w-full px-3 py-2.5 rounded-xl bg-amber-500/[0.04] hover:bg-amber-500/[0.12] border border-amber-500/20 hover:border-amber-500/40 transition-all flex items-center justify-between group active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:shadow-[0_0_10px_rgba(245,158,11,0.4)] transition-all">
                  <LogOut className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-amber-300 group-hover:text-amber-200 transition-colors">
                    Çıkış Yap
                  </div>
                  <div className="text-[10px] text-amber-400/70">
                    Oturumunu güvenli bir şekilde kapat
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-500/50 group-hover:text-amber-300 group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* 3. Hesabımı Sil (Delete Account) */}
            <button
              onClick={() => {
                setIsSettingsOpen(false);
                setIsDeleteAccountOpen(true);
              }}
              className="w-full px-3 py-2.5 rounded-xl bg-red-500/[0.04] hover:bg-red-500/[0.12] border border-red-500/20 hover:border-red-500/40 transition-all flex items-center justify-between group active:scale-[0.99]"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 group-hover:shadow-[0_0_10px_rgba(239,68,68,0.4)] transition-all">
                  <Trash2 className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-semibold text-red-400 group-hover:text-red-300 transition-colors">
                    Hesabımı Sil
                  </div>
                  <div className="text-[10px] text-red-400/70">
                    Tüm profil ve eşleşme verilerini kalıcı sil
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-red-500/50 group-hover:text-red-300 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      )}

      {/* Profile Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {/* User Card */}
        <div className="p-6 flex flex-col items-center text-center border-b border-white/5">
          {/* Avatar with Gradient Frame and Camera Button */}
          <div className="relative w-28 h-28 rounded-full p-[3px] bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 shadow-[0_0_30px_rgba(6,182,212,0.3)] mb-4">
            {hasAvatarImg ? (
              <img
                src={avatarImageSrc}
                alt={rawDisplayName || 'Profil'}
                className="w-full h-full rounded-full object-cover border-4 border-gray-950"
              />
            ) : rawDisplayName ? (
              <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center border-4 border-gray-950 text-cyan-400 font-bold text-3xl font-['Montserrat']">
                {rawDisplayName.charAt(0).toUpperCase()}
              </div>
            ) : (
              <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center border-4 border-gray-950 text-cyan-400">
                <User className="w-12 h-12 text-cyan-400/80" />
              </div>
            )}
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="absolute bottom-1 right-1 w-8 h-8 bg-cyan-500 hover:bg-cyan-400 text-gray-950 rounded-full flex items-center justify-center font-bold text-sm border-2 border-gray-950 shadow-lg active:scale-90 transition-transform cursor-pointer"
              title="Fotoğraf Yükle"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>

          {/* İsim ve Yaş */}
          <h2 className="text-2xl font-black text-white tracking-tight">
            {nameAndAgeDisplay}
          </h2>

          {/* Biyografi */}
          <p className="text-xs text-gray-400 mt-2 max-w-xs leading-relaxed font-medium">
            {bioDisplay}
          </p>

          {/* Stats Bar */}
          <div className="flex gap-8 my-5">
            <div className="text-center">
              <span className="block text-lg font-bold text-white">
                {currentUser.matches?.length || 0}
              </span>
              <span className="text-[10px] text-gray-500 uppercase font-semibold">Eşleşme</span>
            </div>
            <div className="text-center border-x border-white/10 px-8">
              <span className="block text-lg font-bold text-cyan-400">0</span>
              <span className="text-[10px] text-gray-500 uppercase font-semibold">Beğeni</span>
            </div>
            <div className="text-center">
              <span className="block text-lg font-bold text-white">0</span>
              <span className="text-[10px] text-gray-500 uppercase font-semibold">Gönderi</span>
            </div>
          </div>

          {/* Edit Profile Button */}
          <button
            onClick={() => setIsEditBioModalOpen(true)}
            className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white transition-all active:scale-95 shadow-md cursor-pointer"
          >
            Profili Düzenle
          </button>
        </div>

        {/* Photos Grid - Clean Empty State */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              Fotoğraflarım
            </h3>
            <span className="text-[10px] text-gray-500 font-mono">
              {galleryImages.length} / 6
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {/* Render uploaded photos if any */}
            {galleryImages.map((imgUrl, idx) => (
              <div
                key={idx}
                className="aspect-square bg-gray-900 rounded-xl overflow-hidden border border-white/10 group relative"
              >
                <img
                  src={imgUrl}
                  alt={`Photo ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            ))}

            {/* "+ Yeni Fotoğraf Yükle" Slot */}
            {galleryImages.length < 6 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square rounded-xl border-2 border-dashed border-cyan-500/40 hover:border-cyan-400 bg-cyan-950/10 hover:bg-cyan-950/30 flex flex-col items-center justify-center gap-1.5 text-cyan-400 transition-all active:scale-95 cursor-pointer group shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              >
                <div className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all">
                  <Plus className="w-4 h-4 text-cyan-400" />
                </div>
                <span className="text-[10px] font-semibold tracking-tight text-center px-1 leading-tight text-cyan-300">
                  + Yeni Fotoğraf Yükle
                </span>
              </button>
            )}
          </div>
        </div>
      </main>

      {/* Edit Bio Modal */}
      <EditBioModal
        isOpen={isEditBioModalOpen}
        onClose={() => setIsEditBioModalOpen(false)}
        user={currentUser}
        currentBio={currentUser?.bio || ''}
        currentStatus={currentUser?.status_text || ''}
        currentAge={currentUser?.age || undefined}
        currentLocation={currentUser?.location || ''}
        onSave={handleSaveBio}
      />

      {/* UGC Compliance Modals */}
      <BlockedUsersModal
        isOpen={isBlockedUsersOpen}
        onClose={() => setIsBlockedUsersOpen(false)}
        user={currentUser}
        currentUser={currentUser}
        onUnblocked={() => {
          setToastMsg('Engel kaldırıldı.');
          setTimeout(() => setToastMsg(null), 3000);
        }}
      />

      <DeleteAccountModal
        isOpen={isDeleteAccountOpen}
        onClose={() => setIsDeleteAccountOpen(false)}
        user={currentUser}
        onAccountDeleted={() => {
          onAccountDeleted?.();
        }}
      />
    </div>
  );
};
