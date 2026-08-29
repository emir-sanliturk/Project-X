import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { AlertOctagon, ShieldAlert, CheckCircle2, Lock, Smartphone } from 'lucide-react';

interface CommunityWarningModalProps {
  user: UserProfile;
  isOpen: boolean;
  onAcknowledge: () => void;
}

export const CommunityWarningModal: React.FC<CommunityWarningModalProps> = ({
  user,
  isOpen,
  onAcknowledge,
}) => {
  const [hasAgreed, setHasAgreed] = useState(false);

  if (!isOpen) return null;

  return (
    <div
      id="community-violation-modal"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200"
    >
      <div className="w-full max-w-lg bg-[#180505] border-2 border-red-500 rounded-3xl p-6 shadow-[0_0_80px_rgba(239,68,68,0.6)] flex flex-col text-center relative overflow-hidden">
        {/* Background Scanline & Pulse */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-600/20 via-transparent to-transparent pointer-events-none" />

        {/* Warning Icon Badge */}
        <div className="mx-auto w-16 h-16 rounded-3xl bg-red-500/20 border border-red-500 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(239,68,68,0.5)] animate-pulse">
          <AlertOctagon className="w-8 h-8 text-red-400" />
        </div>

        <span className="text-[11px] font-['JetBrains_Mono'] tracking-widest text-red-400 uppercase font-bold mb-1">
          GÜVENLİK PROTOKOLÜ • 1. SEVİYE İHLAL (#1/2)
        </span>

        <h2 className="text-xl font-bold text-white font-['Montserrat'] mb-3">
          Topluluk Kuralları İhlali Uyarısı
        </h2>

        <p className="text-xs text-red-200/90 leading-relaxed text-left bg-red-950/40 border border-red-500/30 p-4 rounded-2xl mb-4">
          Hesabınız veya gönderdiğiniz mesajlar, yapay zeka moderasyon filtreleri veya kullanıcı şikayetleri sonucunda <strong>Topluluk ve Saygı İlkelerini</strong> ihlal ettiği gerekçesiyle işaretlenmiştir.
        </p>

        {/* Rules Reminder */}
        <div className="space-y-2 text-left mb-4 text-xs text-[#e5e2e2]">
          <div className="flex items-start gap-2.5 bg-black/40 p-2.5 rounded-xl border border-red-500/20">
            <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">Sıfır Tolerans Politikası:</strong>
              <span className="text-white/70 text-[11px]">
                Küfür, taciz, tehdit, spam veya rol yapma sınırlarını aşan uygunsuz içerikler kesinlikle yasaktır.
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 bg-black/40 p-2.5 rounded-xl border border-red-500/20">
            <Lock className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block">2. İhlalde Kalıcı Cihaz Engeli:</strong>
              <span className="text-white/70 text-[11px]">
                Bir kural ihlali daha yaşanması halinde hesabınız ve kayıtlı cihaz kimliğiniz (
                <code className="text-red-300 font-['JetBrains_Mono']">
                  {user.device_uuid || 'DEV-UUID-LOCK'}
                </code>
                ) kalıcı olarak kilitlenecektir.
              </span>
            </div>
          </div>
        </div>

        {/* Checkbox Acknowledgment */}
        <label className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 text-left cursor-pointer hover:bg-white/10 transition mb-4">
          <input
            id="acknowledge-warning-checkbox"
            type="checkbox"
            checked={hasAgreed}
            onChange={(e) => setHasAgreed(e.target.checked)}
            className="w-4 h-4 rounded border-red-500 text-red-600 focus:ring-red-500"
          />
          <span className="text-xs text-white/90 font-medium select-none">
            Topluluk kurallarını okudum, anladım ve kurallara uymayı taahhüt ediyorum.
          </span>
        </label>

        {/* Acknowledge Button */}
        <button
          id="confirm-warning-btn"
          disabled={!hasAgreed}
          onClick={onAcknowledge}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(239,68,68,0.5)] transition"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Uyarıyı Onayla ve Devam Et</span>
        </button>
      </div>
    </div>
  );
};
