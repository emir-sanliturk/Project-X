import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle2, X } from 'lucide-react';
import { firestoreService } from '../../services/firestoreService';
import { UserProfile, DiscoverProfile } from '../../types';

interface ReportModalProps {
  isOpen: boolean;
  user: UserProfile;
  match: DiscoverProfile;
  chatSnippet?: string;
  onClose: () => void;
  onReportSubmitted: (warningCount: number, isBanned: boolean) => void;
}

const REPORT_REASONS = [
  { id: 'harassment', title: 'Küfür / Toksik Davranış / Taciz', desc: 'Sözlü saldırı, hakaret veya rahatsız edici tutum' },
  { id: 'nsfw', title: 'Uygunsuz İçerik / KVKK İhlali', desc: 'İzinsiz veri paylaşımı veya ahlaka aykırı içerik' },
  { id: 'rp_violation', title: 'Rol Yapma & Topluluk İhlali', desc: 'Evren kurallarını kasıtlı bozma, sahtecilik' },
  { id: 'spam_scam', title: 'Spam / Siber Tehdit & Zararlı Kod', desc: 'Zararlı link, kimlik avı veya bot davranışı' },
];

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  user,
  match,
  chatSnippet,
  onClose,
  onReportSubmitted,
}) => {
  const [selectedReason, setSelectedReason] = useState<string>(REPORT_REASONS[0].title);
  const [customDetails, setCustomDetails] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const reasonText = `${selectedReason}${customDetails ? ` - Detay: ${customDetails}` : ''}`;

    const res = await firestoreService.submitReport(
      user.uid,
      match.id,
      reasonText,
      chatSnippet
    );

    setIsSubmitting(false);
    setSubmittedSuccess(true);

    setTimeout(() => {
      setSubmittedSuccess(false);
      onReportSubmitted(res.newWarningCount, res.isBanned);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#1c1b1c] border border-red-500/30 rounded-3xl p-6 shadow-[0_0_50px_rgba(239,68,68,0.25)] flex flex-col gap-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-['Montserrat'] text-base font-bold text-white flex items-center gap-2">
              Kullanıcıyı Raporla & Şikayet Et
            </h3>
            <p className="text-[11px] text-[#c6c6cc] font-['JetBrains_Mono']">
              Hedef: <span className="text-red-400 font-semibold">{match.name}</span> (ID: {match.id})
            </p>
          </div>
        </div>

        {submittedSuccess ? (
          <div className="py-8 flex flex-col items-center justify-center text-center gap-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce" />
            <h4 className="text-white font-bold font-['Montserrat'] text-base">
              Rapor Firestore & AI Moderasyona İletildi
            </h4>
            <p className="text-xs text-[#c6c6cc]">
              Yapay Zeka güvenlik koruması incelemeyi tamamladı. Kullanıcı uyarı puanı güncellendi.
            </p>
          </div>
        ) : (
          <>
            {/* Warning Note */}
            <div className="flex items-start gap-2.5 p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs text-red-200">
              <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <span>
                AETHER Topluluk Kuralları gereği 2 uyarı alan hesaplar kalıcı olarak askıya alınır.
              </span>
            </div>

            {/* Reasons List */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-['JetBrains_Mono'] text-[#c6c6cc] uppercase tracking-wider">
                Şikayet Nedeni Seçin:
              </label>
              {REPORT_REASONS.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedReason(r.title)}
                  className={`flex flex-col text-left p-2.5 rounded-xl border transition-all text-xs ${
                    selectedReason === r.title
                      ? 'bg-red-500/20 border-red-500/60 text-white shadow-[0_0_12px_rgba(239,68,68,0.2)]'
                      : 'bg-white/5 border-white/10 text-[#c6c6cc] hover:border-white/20'
                  }`}
                >
                  <span className="font-semibold text-white">{r.title}</span>
                  <span className="text-[10px] text-[#c6c6cc]/70">{r.desc}</span>
                </button>
              ))}
            </div>

            {/* Additional Details */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-['JetBrains_Mono'] text-[#c6c6cc]">
                Ek Açıklama (İsteğe Bağlı):
              </label>
              <textarea
                value={customDetails}
                onChange={(e) => setCustomDetails(e.target.value)}
                placeholder="Olayla ilgili detayları yazın..."
                rows={2}
                className="w-full bg-black/40 border border-white/15 focus:border-red-400 rounded-xl p-2.5 text-xs text-white placeholder-white/30 focus:outline-none resize-none"
              />
            </div>

            {/* Submit Action */}
            <div className="flex items-center justify-end gap-3 mt-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#c6c6cc] hover:text-white transition-colors"
              >
                İptal
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold font-['Montserrat'] shadow-[0_0_20px_rgba(239,68,68,0.5)] active:scale-95 transition-all flex items-center gap-2"
              >
                <Shield className="w-3.5 h-3.5" />
                {isSubmitting ? 'İşleniyor...' : 'Raporu Gönder'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
