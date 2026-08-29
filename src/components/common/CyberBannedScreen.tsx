import React, { useState } from 'react';
import { ShieldAlert, Lock, RefreshCw, AlertOctagon, Terminal, Mail, CheckCircle2 } from 'lucide-react';
import { UserProfile } from '../../types';
import { firestoreService } from '../../services/firestoreService';

interface CyberBannedScreenProps {
  user: UserProfile;
  onRestoreAccess: () => void;
}

export const CyberBannedScreen: React.FC<CyberBannedScreenProps> = ({
  user,
  onRestoreAccess,
}) => {
  const [appealText, setAppealText] = useState('');
  const [isAppealing, setIsAppealing] = useState(false);
  const [appealSent, setAppealSent] = useState(false);

  const handleSendAppeal = () => {
    setIsAppealing(true);
    setTimeout(() => {
      setIsAppealing(false);
      setAppealSent(true);
    }, 1200);
  };

  const handleTestReset = () => {
    firestoreService.resetModerationStatus(user.uid);
    onRestoreAccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#0a0505] overflow-y-auto font-['Inter']">
      {/* Background Red Warning Ambient */}
      <div className="absolute inset-0 bg-radial from-red-600/15 via-[#0d0707] to-[#0a0505] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-lg bg-[#160b0b]/90 backdrop-blur-2xl border border-red-500/40 rounded-3xl p-6 md:p-8 shadow-[0_0_80px_rgba(239,68,68,0.35)] flex flex-col gap-5 text-center">
        {/* Warning Icon Banner */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative w-20 h-20 rounded-3xl bg-red-950/60 border border-red-500/50 flex items-center justify-center text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.5)] animate-pulse">
            <Lock className="w-10 h-10" />
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-[10px] font-['JetBrains_Mono'] tracking-widest uppercase mx-auto">
              <AlertOctagon className="w-3 h-3" />
              SİSTEM KİLİDİ AKTİF (EULA 8.4)
            </div>
            <h1 className="font-['Montserrat'] text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              HESAP ASKIYA ALINDI
            </h1>
            <p className="text-xs text-red-200/80 max-w-sm mx-auto font-['Inter']">
              AETHER Güvenlik ve Yapay Zeka Moderasyon Çekirdeği tarafından hesabınız 2/2 kural ihlali nedeniyle kalıcı olarak kilitlenmiştir.
            </p>
          </div>
        </div>

        {/* Ban Details Card */}
        <div className="bg-black/60 border border-red-500/30 rounded-2xl p-4 text-left flex flex-col gap-2.5 font-['JetBrains_Mono'] text-xs">
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <span className="text-[#c6c6cc]">Kullanıcı UID:</span>
            <span className="text-white font-bold">{user.uid}</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/10 pb-2">
            <span className="text-[#c6c6cc]">Toplam Uyarı Skoru:</span>
            <span className="text-red-400 font-bold">{user.warning_count} / 2 (Kritik Eşik Aşıldı)</span>
          </div>
          <div className="flex flex-col gap-1 border-b border-white/10 pb-2">
            <span className="text-[#c6c6cc]">Askıya Alınma Gerekçesi:</span>
            <span className="text-red-300 text-[11px] leading-relaxed">
              {user.banned_reason || 'Otomatik AI Toksisite & Topluluk Güvenlik İhlali (2 adet şikayet/toksik içerik tespiti).'}
            </span>
          </div>
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-[#c6c6cc]">Protokol:</span>
            <span className="text-red-400">FIRESTORE_AUTH_LOCK_v4</span>
          </div>
        </div>

        {/* Appeal Form or Success */}
        {appealSent ? (
          <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center justify-center gap-2 text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>İtiraz talebiniz Moderasyon Kuruluna iletildi. 24 saat içinde incelenecektir.</span>
          </div>
        ) : (
          <div className="flex flex-col gap-2 text-left">
            <label className="text-[11px] font-['JetBrains_Mono'] text-[#c6c6cc]">
              İtiraz ve Destek Talebi Gönder:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={appealText}
                onChange={(e) => setAppealText(e.target.value)}
                placeholder="İtiraz gerekçenizi yazın..."
                className="flex-1 bg-black/40 border border-white/15 focus:border-red-500 rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none"
              />
              <button
                onClick={handleSendAppeal}
                disabled={!appealText.trim() || isAppealing}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold disabled:opacity-40 transition-colors flex items-center gap-1.5 flex-shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                {isAppealing ? 'İletiliyor...' : 'İtiraz Et'}
              </button>
            </div>
          </div>
        )}

        {/* Developer / Test Recovery Action */}
        <div className="pt-2 flex flex-col gap-2">
          <button
            onClick={handleTestReset}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-red-700 via-purple-700 to-indigo-700 hover:opacity-90 text-white font-['Montserrat'] font-bold text-xs shadow-[0_0_25px_rgba(239,68,68,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Moderasyon Durumunu Sıfırla (Geliştirici & Test Modu)
          </button>
          <span className="text-[10px] text-[#c6c6cc]/60 font-['JetBrains_Mono']">
            Test ortamında hesabı anında yeniden aktifleştirir.
          </span>
        </div>
      </div>
    </div>
  );
};
