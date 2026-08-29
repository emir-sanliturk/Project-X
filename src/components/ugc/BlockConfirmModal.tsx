import React from 'react';
import { useTranslation } from '../../services/i18n';
import { firebaseAuth } from '../../services/firebase';
import { ShieldBan, X, AlertOctagon } from 'lucide-react';

interface BlockConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetUid: string;
  targetName: string;
  onBlockedSuccess?: () => void;
}

export const BlockConfirmModal: React.FC<BlockConfirmModalProps> = ({
  isOpen,
  onClose,
  targetUid,
  targetName,
  onBlockedSuccess,
}) => {
  const { t } = useTranslation();

  if (!isOpen) return null;

  const handleConfirmBlock = () => {
    firebaseAuth.blockUser(targetUid);
    if (onBlockedSuccess) onBlockedSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#18181b] border border-red-500/40 rounded-3xl p-6 shadow-[0_0_50px_rgba(239,68,68,0.3)] flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400">
              <ShieldBan className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-['Montserrat']">
                {t('ugc.blockConfirmTitle')}
              </h3>
              <span className="text-[11px] font-['JetBrains_Mono'] text-red-300">
                @{targetName}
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

        <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 flex items-start gap-3 text-xs text-[#c6c6cc]">
          <AlertOctagon className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {t('ugc.blockConfirmDesc')} Bu kullanıcının paylaşımları anında filtrelenecek ve engellenenler listenize kaydedilecektir.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#c6c6cc] hover:text-white transition"
          >
            {t('common.cancel')}
          </button>
          <button
            onClick={handleConfirmBlock}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold font-['Montserrat'] shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-center gap-1.5 transition"
          >
            <ShieldBan className="w-4 h-4" />
            <span>{t('ugc.blockAction')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
