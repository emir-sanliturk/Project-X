import React, { useState } from 'react';
import { useTranslation } from '../../services/i18n';
import { firebaseAuth } from '../../services/firebase';
import { UserProfile } from '../../types';
import { ShieldAlert, X, UserX, Check, Sparkles } from 'lucide-react';

interface BlockedUsersModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile | null;
  currentUser?: UserProfile | null;
  onUnblocked?: () => void;
}

export const BlockedUsersModal: React.FC<BlockedUsersModalProps> = ({
  isOpen,
  onClose,
  user,
  currentUser: propCurrentUser,
  onUnblocked,
}) => {
  const { t } = useTranslation();
  const activeUser = propCurrentUser || user || firebaseAuth.getCurrentUser();
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(activeUser);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setCurrentUser(propCurrentUser || user || firebaseAuth.getCurrentUser());
    }
  }, [isOpen, propCurrentUser, user]);

  if (!isOpen) return null;

  const blockedList = currentUser?.blocked_users || [];

  const handleUnblock = (uid: string) => {
    const updated = firebaseAuth.unblockUser(uid);
    if (updated) {
      setCurrentUser(updated);
      setToastMsg(t('ugc.unblockSuccess'));
      onUnblocked?.();
      setTimeout(() => setToastMsg(null), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#18181b] border border-white/15 rounded-3xl p-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col gap-4 max-h-[85vh] overflow-y-auto font-['Inter']">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#ff5e7e]">
              <UserX className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-['Montserrat']">
                {t('ugc.blockedUsersTitle')}
              </h3>
              <span className="text-[11px] text-[#c6c6cc]">
                {blockedList.length} Kullanıcı Engellendi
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

        {toastMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* List of blocked accounts */}
        {blockedList.length === 0 ? (
          <div className="py-10 flex flex-col items-center justify-center text-center gap-2 text-[#c6c6cc]">
            <ShieldAlert className="w-8 h-8 text-[#d0bcff]/40" />
            <p className="text-xs">{t('ugc.noBlockedUsers')}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {blockedList.map((blockedUid) => (
              <div
                key={blockedUid}
                className="flex items-center justify-between p-3 rounded-2xl bg-white/5 border border-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-red-500/20 flex items-center justify-center text-red-400 font-bold text-xs">
                    {blockedUid.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-white block">
                      @{blockedUid}
                    </span>
                    <span className="text-[10px] text-[#c6c6cc] font-['JetBrains_Mono']">
                      Erişim Engelli
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleUnblock(blockedUid)}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-[#caff33] transition"
                >
                  {t('ugc.unblock')}
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="pt-3 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
          >
            {t('common.close')}
          </button>
        </div>
      </div>
    </div>
  );
};
