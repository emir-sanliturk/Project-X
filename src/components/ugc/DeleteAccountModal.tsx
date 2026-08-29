import React, { useState } from 'react';
import { useTranslation } from '../../services/i18n';
import { firebaseAuth } from '../../services/firebase';
import { UserProfile } from '../../types';
import { AlertOctagon, Trash2, X, ShieldAlert } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile | null;
  onAccountDeleted?: () => void;
}

export const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  isOpen,
  onClose,
  user,
  onAccountDeleted,
}) => {
  const { t, language } = useTranslation();
  const [confirmInput, setConfirmInput] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen) return null;

  const requiredWord = language === 'tr' ? 'SIL' : 'DELETE';
  const isMatch = confirmInput.trim().toUpperCase() === requiredWord;

  const handleDelete = async () => {
    if (!isMatch) return;
    setIsDeleting(true);
    try {
      await firebaseAuth.deleteAccount();
      setIsDeleting(false);
      onClose();
      onAccountDeleted();
    } catch (e) {
      console.error('Failed to delete account', e);
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-lg bg-[#18181b] border border-red-500/50 rounded-3xl p-6 shadow-[0_0_60px_rgba(239,68,68,0.3)] flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400">
              <AlertOctagon className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-['Montserrat']">
                {t('ugc.deleteAccountTitle')}
              </h3>
              <span className="text-[10px] font-['JetBrains_Mono'] text-red-400">
                Apple App Store Guideline 5.1.1(v) & GDPR
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Warning text */}
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-start gap-3 text-xs text-[#ffdad6]">
          <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{t('ugc.deleteAccountWarning')}</p>
        </div>

        {/* User items summary */}
        <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-xs space-y-1.5 text-[#c6c6cc]">
          <div className="flex justify-between">
            <span>Kullanıcı Adı:</span>
            <strong className="text-white font-['JetBrains_Mono']">{user.displayName}</strong>
          </div>
          <div className="flex justify-between">
            <span>Kayıtlı E-posta:</span>
            <strong className="text-white font-['JetBrains_Mono']">{user.email}</strong>
          </div>
          <div className="flex justify-between">
            <span>Nebula Coin Bakiyesi:</span>
            <strong className="text-[#ffd700] font-['JetBrains_Mono']">{user.nebula_coins} NC (İmha edilecek)</strong>
          </div>
        </div>

        {/* Confirmation Input */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-[#c6c6cc] block">
            {t('ugc.deleteAccountConfirmText')} <span className="text-red-400 font-bold font-['JetBrains_Mono']">'{requiredWord}'</span>
          </label>
          <input
            type="text"
            value={confirmInput}
            onChange={(e) => setConfirmInput(e.target.value)}
            placeholder={requiredWord}
            className="w-full bg-white/5 border border-red-500/40 rounded-xl px-4 py-2.5 text-xs text-white font-['JetBrains_Mono'] focus:outline-none focus:border-red-500 uppercase tracking-widest placeholder:text-white/20"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#c6c6cc] hover:text-white transition"
          >
            {t('common.cancel')}
          </button>
          <button
            onClick={handleDelete}
            disabled={!isMatch || isDeleting}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-30 disabled:hover:bg-red-600 text-white text-xs font-bold font-['Montserrat'] shadow-[0_0_25px_rgba(239,68,68,0.5)] flex items-center gap-2 transition"
          >
            <Trash2 className="w-4 h-4" />
            <span>{isDeleting ? t('common.loading') : t('ugc.deleteAccountButton')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
