import React, { useState } from 'react';
import { UserProfile, GDPRDataExport } from '../../types';
import { firestoreService } from '../../services/firestoreService';
import {
  ShieldCheck,
  Download,
  X,
  FileText,
  Lock,
  Database,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Cpu,
} from 'lucide-react';

interface DataPrivacyHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onOpenDeleteAccount: () => void;
}

export const DataPrivacyHubModal: React.FC<DataPrivacyHubModalProps> = ({
  isOpen,
  onClose,
  user,
  onOpenDeleteAccount,
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] = useState<{ exportData: GDPRDataExport; fileName: string } | null>(null);

  const handleExportData = async () => {
    setIsExporting(true);
    try {
      // Simulate cryptographic compilation delay
      await new Promise((res) => setTimeout(res, 800));
      const result = await firestoreService.exportUserData(user);
      setExportResult(result);
    } catch (err) {
      console.error('Data export failed:', err);
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-lg bg-[#111116] border border-[#00f0ff]/30 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.25)] flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#00f0ff]/20 border border-[#00f0ff]/50 flex items-center justify-center text-[#00f0ff] shadow-[0_0_15px_#00f0ff]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-['Montserrat']">
                KVKK & GDPR VERİ MERKEZİ
              </h3>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">
                Veri Taşınabilirliği & Şeffaflık Portalı
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#c6c6cc] transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Legal Compliance Notice */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-[#00f0ff]" />
              <h4 className="text-xs font-bold text-white font-['Montserrat']">
                Yasal Haklarınız (KVKK Madde 11 & GDPR Madde 15/20)
              </h4>
            </div>
            <p className="text-xs text-[#c6c6cc] leading-relaxed">
              AETHER platformunda işlenen tüm kişisel verilerinizi, 3D avatar yapılandırmanızı,
              beğeni/swipe geçmişinizi ve rol yapma sohbetlerinizi tek tıkla şifreli bir JSON paketi halinde
              cihazınıza indirebilir ve inceleyebilirsiniz.
            </p>
          </div>

          {/* Export Status / Trigger Area */}
          {!exportResult ? (
            <div className="p-5 rounded-2xl bg-black/60 border border-[#00f0ff]/30 text-center">
              <Database className="w-10 h-10 text-[#00f0ff] mx-auto mb-3 animate-pulse" />
              <h4 className="text-sm font-bold text-white font-['Montserrat'] mb-1">
                Kişisel Veri Paketini Oluştur
              </h4>
              <p className="text-xs text-[#c6c6cc] mb-4">
                Profil bilgileri, eşleşmeler, mesaj kayıtları ve güvenlik logları derlenir.
              </p>

              <button
                onClick={handleExportData}
                disabled={isExporting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#571bc1] via-[#00f0ff] to-[#caff33] text-black font-bold text-xs font-['Montserrat'] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:opacity-95 transition disabled:opacity-50"
              >
                {isExporting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Veriler Derleniyor ve Şifreleniyor...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Verilerimi İndir (.JSON)</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            /* Export Complete Screen (Prompt 39) */
            <div className="p-5 rounded-2xl bg-[#caff33]/10 border border-[#caff33]/50 text-left animate-fadeIn">
              <div className="flex items-center gap-2 text-[#caff33] text-xs font-bold font-['Montserrat'] mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>VERİ PAKETİ BAŞARIYLA İNDİRİLDİ</span>
              </div>

              <div className="space-y-1.5 text-xs text-[#c6c6cc] font-['JetBrains_Mono'] bg-black/60 p-3 rounded-xl border border-white/10 mb-3">
                <div className="flex justify-between">
                  <span>Dosya:</span>
                  <span className="text-white truncate max-w-[200px]">{exportResult.fileName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Sohbet Sayısı:</span>
                  <span className="text-[#00f0ff]">{exportResult.exportData.chatHistoryCount} Mesaj</span>
                </div>
                <div className="flex justify-between">
                  <span>Eşleşme Sayısı:</span>
                  <span className="text-[#00f0ff]">{exportResult.exportData.matches.length} Oda</span>
                </div>
                <div className="flex justify-between">
                  <span>Doğrulama Özeti:</span>
                  <span className="text-[#caff33]">{exportResult.exportData.exportMetadata.integrityHashSHA256.slice(0, 18)}...</span>
                </div>
              </div>

              <button
                onClick={handleExportData}
                className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tekrar İndir</span>
              </button>
            </div>
          )}

          {/* Right to be Forgotten (Unutulma Hakkı) */}
          <div className="p-4 rounded-2xl bg-[#ff0055]/10 border border-[#ff0055]/30 flex items-center justify-between gap-4">
            <div>
              <h5 className="text-xs font-bold text-[#ff0055] font-['Montserrat'] flex items-center gap-1.5">
                <Trash2 className="w-3.5 h-3.5" /> Hesabı ve Tüm Verileri Kalıcı Sil
              </h5>
              <p className="text-[11px] text-[#c6c6cc]">
                KVKK Madde 7 gereği tüm Firestore verileriniz geri döndürülemez şekilde yok edilir.
              </p>
            </div>
            <button
              onClick={() => {
                onClose();
                onOpenDeleteAccount();
              }}
              className="px-3 py-1.5 rounded-xl bg-[#ff0055] hover:bg-[#ff0055]/80 text-white font-bold text-xs flex-shrink-0 transition"
            >
              Sil
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-black/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
