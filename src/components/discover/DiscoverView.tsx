import React, { useState, useEffect, useMemo } from 'react';
import { DiscoverProfile, UserProfile, PageRoute } from '../../types';
import { DISCOVER_PROFILES } from '../../data/mockData';
import { useChatStore } from '../../stores/chatStore';
import { MatchModal } from './MatchModal';
import { Radio, RefreshCw } from 'lucide-react';

interface DiscoverViewProps {
  user: UserProfile;
  onNavigateToChat: (profileId: string) => void;
  onOpenNotifications?: () => void;
  onNavigate?: (route: PageRoute) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  user,
  onNavigateToChat,
  onOpenNotifications,
  onNavigate,
}) => {
  const { recordSwipe, swipedUserIds, refreshMatches } = useChatStore();
  // Sahte profilleri kaldır - dinamik profil listesi
  const [profiles, setProfiles] = useState<DiscoverProfile[]>([]);
  const [activeMatchModal, setActiveMatchModal] = useState<DiscoverProfile | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // --- SÜRÜKLEME FİZİĞİ (SWIPE PHYSICS) ---
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0); // Ekrandaki kayma miktarı
  const [isAnimating, setIsAnimating] = useState(false); // Kart kaybolurken tıklamaları engellemek için

  const loadAvailableProfiles = () => {
    refreshMatches(user.uid);
    const blockedList = user.blocked_users || [];
    const unswiped = DISCOVER_PROFILES.filter(
      (p) => !swipedUserIds.includes(p.id) && !blockedList.includes(p.id)
    );
    setProfiles(unswiped);
  };

  useEffect(() => {
    loadAvailableProfiles();
  }, [user.uid, user.blocked_users]);

  // Ekranda her zaman dizideki ilk kişiyi gösteriyoruz
  const currentProfile = profiles[0] || null;

  // Kartın dinamik stil (CSS) hesaplaması
  const cardStyle = useMemo<React.CSSProperties>(() => {
    if (!isDragging && !isAnimating) {
      return {
        transition: 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.3s ease-out',
        transform: 'translateX(0px) rotate(0deg)',
        opacity: 1,
      };
    }

    // Sağa/sola çektikçe kartın hafifçe dönmesini sağlar (rotate)
    const rotation = dragOffset * 0.05;
    const opacity = isAnimating && Math.abs(dragOffset) > 200 ? 0 : 1;

    return {
      transform: `translateX(${dragOffset}px) rotate(${rotation}deg)`,
      transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.3s ease-out',
      opacity,
      cursor: isDragging ? 'grabbing' : 'grab',
    };
  }, [isDragging, isAnimating, dragOffset]);

  // Dokunma Başlangıcı
  const startDrag = (e: React.TouchEvent | React.MouseEvent) => {
    if (isAnimating || !currentProfile) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    setStartX(clientX);
  };

  // Parmağı Kaydırma
  const onDrag = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    setDragOffset(clientX - startX);
  };

  // Dokunmayı Bırakma
  const endDrag = () => {
    if (!isDragging) return;
    setIsDragging(false);

    // Eğer kart 100 pikselden fazla sağa veya sola çekildiyse kaydırma başarılıdır
    const threshold = 100;

    if (dragOffset > threshold) {
      completeSwipe('right');
    } else if (dragOffset < -threshold) {
      completeSwipe('left');
    } else {
      // Yeterince çekilmediyse kartı merkeze geri bırak (Lastik etkisi)
      setDragOffset(0);
    }
  };

  // Kaydırmayı Tamamlama ve Sonraki Kişiye Geçme
  const completeSwipe = async (direction: 'left' | 'right' | 'super') => {
    if (isAnimating || !currentProfile) return;
    setIsAnimating(true);

    if (direction === 'right') setDragOffset(window.innerWidth || 500);
    if (direction === 'left') setDragOffset(-(window.innerWidth || 500));
    if (direction === 'super') setDragOffset(0);

    let matchResult = { isMatch: false };
    if (direction === 'left') {
      await recordSwipe(user.uid, currentProfile.id, 'pass');
    } else {
      matchResult = await recordSwipe(user.uid, currentProfile.id, 'like');
    }

    setTimeout(() => {
      if (matchResult.isMatch) {
        setActiveMatchModal(currentProfile);
      }
      setProfiles((prev) => prev.slice(1));
      setDragOffset(0);
      setIsAnimating(false);
    }, 300);
  };

  // Butonlara basıldığında otomatik kaydırma
  const autoSwipe = (direction: 'left' | 'right' | 'super') => {
    if (isAnimating || !currentProfile) return;

    if (direction === 'super') {
      completeSwipe('super');
      return;
    }

    setDragOffset(direction === 'right' ? window.innerWidth || 500 : -(window.innerWidth || 500));
    completeSwipe(direction);
  };

  const handleTriggerRadarScan = () => {
    setIsSearching(true);
    setTimeout(() => {
      loadAvailableProfiles();
      setIsSearching(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-md mx-auto px-4 pt-2 pb-24 select-none overflow-hidden justify-between">
      {/* Kart / Radar Alanı */}
      <div className="flex-1 min-h-0 w-full flex flex-col relative justify-center py-1">
        {currentProfile ? (
          <div
            className="relative w-full h-full min-h-[340px] max-h-[calc(100vh-210px)] rounded-3xl overflow-hidden bg-gray-900 border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.6)] select-none touch-none cursor-grab active:cursor-grabbing"
            style={cardStyle}
            onTouchStart={startDrag}
            onTouchMove={onDrag as any}
            onTouchEnd={endDrag}
            onMouseDown={startDrag}
            onMouseMove={onDrag as any}
            onMouseUp={endDrag}
            onMouseLeave={endDrag}
          >
            {/* Profil Görseli */}
            {(currentProfile.backdropImg || currentProfile.avatarImg)?.trim() ? (
              <img
                src={(currentProfile.backdropImg || currentProfile.avatarImg)!.trim()}
                alt={currentProfile.name}
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-950 to-cyan-950 flex flex-col items-center justify-center text-cyan-400">
                <span className="text-6xl font-black font-['Montserrat']">
                  {currentProfile.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}

            {/* Sürükleme Damgaları: BEĞEN (Yeşil) */}
            {dragOffset > 30 && (
              <div className="absolute top-8 left-5 border-4 border-emerald-500 text-emerald-400 font-black text-2xl px-3 py-1 rounded-lg transform -rotate-12 opacity-90 pointer-events-none z-20 shadow-lg bg-black/40 backdrop-blur-xs">
                BEĞEN
              </div>
            )}

            {/* Sürükleme Damgaları: PAS (Kırmızı) */}
            {dragOffset < -30 && (
              <div className="absolute top-8 right-5 border-4 border-red-500 text-red-400 font-black text-2xl px-3 py-1 rounded-lg transform rotate-12 opacity-90 pointer-events-none z-20 shadow-lg bg-black/40 backdrop-blur-xs">
                PAS
              </div>
            )}

            {/* Bilgi Gradient Paneli */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/95 via-black/65 to-transparent flex flex-col justify-end pt-16 pointer-events-none">
              <div className="flex items-center gap-2.5 mb-1">
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {currentProfile.name}, {currentProfile.age}
                </h2>
                <span
                  className="w-2.5 h-2.5 bg-emerald-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                  title="Çevrimiçi"
                />
              </div>

              <p className="text-xs sm:text-sm text-gray-200 font-medium line-clamp-2 leading-relaxed">
                {currentProfile.bio}
              </p>
            </div>
          </div>
        ) : (
          /* Cyber-Radar Boş Durumu (Dönen Siber Radar Animasyonu) */
          <div className="flex flex-col items-center justify-center h-full min-h-[380px] text-center px-4 relative">
            {/* Cyber Radar Display */}
            <div className="relative w-56 h-56 mb-8 flex items-center justify-center">
              {/* Outer Radar Rings */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.15)]" />
              <div className="absolute inset-6 rounded-full border border-cyan-500/30" />
              <div className="absolute inset-12 rounded-full border border-purple-500/30" />
              <div className="absolute inset-20 rounded-full border border-cyan-400/40" />

              {/* Crosshair Lines */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-cyan-500/20" />
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-cyan-500/20" />

              {/* Sweeping Radar Beam (CSS Rotation Animation) */}
              <div
                className="absolute inset-0 rounded-full animate-spin pointer-events-none"
                style={{ animationDuration: '3s' }}
              >
                <div
                  className="w-1/2 h-1/2 origin-bottom-right rounded-tl-full bg-gradient-to-br from-cyan-400/40 via-cyan-500/10 to-transparent"
                  style={{ transformOrigin: '100% 100%' }}
                />
              </div>

              {/* Pulsing Center Node */}
              <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 p-[2px] shadow-[0_0_20px_#00f0ff] animate-pulse flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-gray-950 flex items-center justify-center text-cyan-400">
                  <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Typography & Status */}
            <div className="space-y-2 max-w-xs">
              <h3 className="text-lg font-black text-white tracking-wide">
                Siber Evrende Şu An Yalnızsın...
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Yakınında henüz aktif bir profil bulunamadı. Yeni sinyaller aranıyor.
              </p>
            </div>

            {/* Refresh Scan Action */}
            <button
              onClick={handleTriggerRadarScan}
              disabled={isSearching}
              className="mt-6 px-5 py-2.5 rounded-full bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 font-bold text-xs shadow-[0_0_20px_rgba(6,182,212,0.2)] active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSearching ? 'animate-spin' : ''}`} />
              <span>{isSearching ? 'Taranıyor...' : 'Frekansı Yenile'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Tek Elle Kullanım 3 Aksiyon Butonu (Profil varken aktif, yokken devre dışı/gizli) */}
      {currentProfile && (
        <div className="flex items-center justify-center gap-6 pt-2 pb-1 w-full shrink-0">
          {/* Pas (✕) */}
          <button
            id="discover-swipe-left"
            onClick={() => autoSwipe('left')}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gray-900/90 border border-red-500/40 flex items-center justify-center text-2xl sm:text-3xl text-red-500 hover:bg-red-500/20 active:scale-90 transition-all shadow-[0_0_15px_rgba(239,68,68,0.2)] cursor-pointer"
            title="Pas Geç"
          >
            ✕
          </button>

          {/* Süper Beğeni (★) */}
          <button
            id="discover-swipe-super"
            onClick={() => autoSwipe('super')}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gray-900/90 border border-purple-500/40 flex items-center justify-center text-xl sm:text-2xl text-purple-400 hover:bg-purple-500/20 active:scale-90 transition-all shadow-[0_0_15px_rgba(168,85,247,0.2)] cursor-pointer"
            title="Süper Beğeni"
          >
            ★
          </button>

          {/* Beğen (♥) */}
          <button
            id="discover-swipe-right"
            onClick={() => autoSwipe('right')}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center text-2xl sm:text-3xl text-white hover:opacity-90 active:scale-90 transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)] cursor-pointer"
            title="Beğen"
          >
            ♥
          </button>
        </div>
      )}

      {/* Match Pop-up Modal */}
      <MatchModal
        isOpen={activeMatchModal !== null}
        match={activeMatchModal}
        user={user}
        onClose={() => setActiveMatchModal(null)}
        onGoToChat={(matchId) => {
          setActiveMatchModal(null);
          onNavigateToChat(matchId);
        }}
      />
    </div>
  );
};
