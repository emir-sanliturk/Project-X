import React, { useState } from 'react';
import { useTranslation } from '../../services/i18n';
import { firestoreService } from '../../services/firestoreService';
import { UserProfile } from '../../types';
import { AlertTriangle, X, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  targetType: 'chat' | 'post' | 'story' | 'profile';
  targetId?: string;
  reportedUid: string;
  reportedName: string;
  chatSnippet?: string;
  onReportSubmitted?: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  targetType,
  targetId,
  reportedUid,
  reportedName,
  chatSnippet,
  onReportSubmitted,
}) => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<
    'inappropriate' | 'spam' | 'harassment' | 'hate' | 'underage' | 'other'
  >('inappropriate');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const categories = [
    { id: 'inappropriate', label: t('ugc.reasonInappropriate'), desc: 'Müstehcen, çıplaklık veya rahatsız edici görseller' },
    { id: 'spam', label: t('ugc.reasonSpam'), desc: 'Dolandırıcılık, sahte linkler veya bot mesajları' },
    { id: 'harassment', label: t('ugc.reasonHarassment'), desc: 'Kişisel taciz, ısrarlı takip veya hakaret' },
    { id: 'hate', label: t('ugc.reasonHate'), desc: 'Nefret söylemi, şiddet tehdidi veya ayrımcılık' },
    { id: 'underage', label: t('ugc.reasonUnderage'), desc: 'Reşit olmayan bireylerin güvenliğini tehdit eden durumlar' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      firestoreService.submitUGCReport({
        reporterUid: currentUser.uid,
        reporterName: currentUser.displayName,
        reportedUid,
        reportedName,
        targetType,
        targetId,
        category: selectedCategory,
        reason: `${categories.find((c) => c.id === selectedCategory)?.label || selectedCategory}: ${notes || 'Detay belirtilmedi'}`,
        chatSnippet: chatSnippet || (notes ? `Not: ${notes}` : undefined),
      });

      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setIsSubmitting(false);
        onClose();
        if (onReportSubmitted) onReportSubmitted();
      }, 1500);
    } catch (err) {
      console.error('Report submission failed', err);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#18181b] border border-red-500/30 rounded-3xl p-6 shadow-[0_0_50px_rgba(239,68,68,0.2)] flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-['Montserrat']">
                {t('ugc.reportModalTitle')}
              </h3>
              <p className="text-[11px] text-[#c6c6cc]">
                Hedef: <strong className="text-white">@{reportedName}</strong> ({targetType.toUpperCase()})
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-10 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-base font-bold text-white font-['Montserrat']">
              {t('feed.reportedToast')}
            </h4>
            <p className="text-xs text-[#c6c6cc] max-w-xs">
              Bildiriminiz AETHER 7/24 Güvenlik & Moderasyon Masasına iletildi. Gereken tedbirler ivedilikle alınacaktır.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#c6c6cc]">
                {t('ugc.reportReasonTitle')}
              </label>

              <div className="space-y-2">
                {categories.map((cat) => {
                  const isChecked = selectedCategory === cat.id;
                  return (
                    <label
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`flex items-start gap-3 p-3 rounded-2xl border cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-red-500/10 border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                          : 'bg-white/5 border-white/5 hover:bg-white/10'
                      }`}
                    >
                      <input
                        type="radio"
                        name="reportCategory"
                        value={cat.id}
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-1 accent-red-500"
                      />
                      <div className="flex-1">
                        <span className="text-xs font-semibold text-white block font-['Montserrat']">
                          {cat.label}
                        </span>
                        <span className="text-[11px] text-[#c6c6cc] block leading-relaxed">
                          {cat.desc}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Additional notes */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#c6c6cc]">
                {t('ugc.additionalNotes')}
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Lütfen moderasyon ekibine inceleme sürecinde yardımcı olacak ek kanıt veya açıklama ekleyin..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-red-500/50 resize-none font-['Inter']"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-[#c6c6cc] hover:text-white transition"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold font-['Montserrat'] shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-center gap-2 transition disabled:opacity-50"
              >
                <AlertTriangle className="w-4 h-4" />
                <span>{isSubmitting ? t('common.loading') : t('ugc.submitReport')}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
