import React, { useState } from 'react';
import { fcmService } from '../../services/fcmService';
import { UserProfile } from '../../types';

interface NotificationPermissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onPermissionGranted?: (token: string) => void;
}

export const NotificationPermissionModal: React.FC<NotificationPermissionModalProps> = ({
  isOpen,
  onClose,
  user,
  onPermissionGranted,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleAccept = async () => {
    setIsLoading(true);
    try {
      const result = await fcmService.requestPermission(user.uid);
      if (result.granted && result.token) {
        if (onPermissionGranted) {
          onPermissionGranted(result.token);
        }
      }
    } catch (e) {
      console.warn('Bildirim izni hatası:', e);
    } finally {
      setIsLoading(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="w-full max-w-sm bg-gray-900 border border-white/10 rounded-3xl p-6 text-center shadow-2xl relative">
        {/* Kapat Butonu */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white text-sm transition-colors"
        >
          ✕
        </button>

        {/* Zil İkonu */}
        <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">
          🔔
        </div>

        {/* Başlık ve Açıklama */}
        <h3 className="text-xl font-bold text-white mb-1">Bildirimleri Açın</h3>
        <p className="text-gray-400 text-xs mb-6">
          Önemli güncellemeleri ve mesajları kaçırmamak için izin verin.
        </p>

        {/* Değer Maddeleri */}
        <div className="space-y-2 text-left mb-6">
          <div className="p-3 bg-white/5 rounded-xl flex items-center gap-3 border border-white/5">
            <span className="text-lg">🔥</span>
            <div>
              <p className="text-xs font-bold text-white">Yeni Eşleşmeler</p>
              <p className="text-[10px] text-gray-400">Sizinle ilgilenenleri anında görün.</p>
            </div>
          </div>

          <div className="p-3 bg-white/5 rounded-xl flex items-center gap-3 border border-white/5">
            <span className="text-lg">💬</span>
            <div>
              <p className="text-xs font-bold text-white">Sohbet Mesajları</p>
              <p className="text-[10px] text-gray-400">Gelen mesajları anında yanıtlayın.</p>
            </div>
          </div>
        </div>

        {/* Aksiyon Butonları */}
        <button
          type="button"
          onClick={handleAccept}
          disabled={isLoading}
          className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-400 hover:to-purple-400 text-white font-bold rounded-xl text-sm shadow-lg mb-2 active:scale-95 transition-all disabled:opacity-50"
        >
          {isLoading ? 'İzin İsteniyor...' : 'Bildirimlere İzin Ver'}
        </button>

        <button
          type="button"
          onClick={onClose}
          className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          Şimdilik Geç
        </button>
      </div>
    </div>
  );
};
