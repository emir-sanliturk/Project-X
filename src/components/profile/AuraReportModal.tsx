import React, { useState, useEffect } from 'react';
import { UserProfile, AuraReportData } from '../../types';
import { auraAnalysisService } from '../../services/auraAnalysisService';
import {
  Sparkles,
  X,
  Share2,
  AlertTriangle,
  CheckCircle2,
  Flame,
  Zap,
  Radio,
  Heart,
  Download,
  RotateCw,
} from 'lucide-react';

interface AuraReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

export const AuraReportModal: React.FC<AuraReportModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  const [report, setReport] = useState<AuraReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadReport();
    }
  }, [isOpen, user]);

  const loadReport = async () => {
    setLoading(true);
    try {
      const data = await auraAnalysisService.generateAuraReport(user);
      setReport(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleShareStory = () => {
    if (!report) return;
    const text = `🔮 AETHER Aura Wrapped Raporum: "${report.dominantArchetype}"! 
${report.redFlagWarning}
✨ Sen de auranı test et: aether.social`;

    if (navigator.share) {
      navigator.share({
        title: 'AETHER Aura & İlişki Analizi',
        text,
        url: 'https://aether.social',
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-sm sm:max-w-md bg-[#111116] border border-[#d0bcff]/40 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(87,27,193,0.5)] flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#571bc1] to-[#ff0055] flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,0,85,0.4)]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-['Montserrat']">
                AURA & İLİŞKİ ANALİSTİ
              </h3>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33]">
                AI SWIPE WRAPPED • 2026
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={loadReport}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#c6c6cc] transition"
              title="Yeniden Analiz Et"
            >
              <RotateCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#c6c6cc] transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Story Card Content (9:16 Instagram Format) */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {loading || !report ? (
            <div className="py-24 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 border-3 border-[#00f0ff] border-t-transparent rounded-full animate-spin mb-4" />
              <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono'] animate-pulse">
                Swipe geçmişi & aura titreşimleri taranıyor...
              </span>
            </div>
          ) : (
            <div className="relative rounded-2xl p-5 bg-gradient-to-b from-[#1c1236] via-[#12121a] to-[#0a0a0f] border-2 border-[#00f0ff]/50 shadow-[0_0_30px_rgba(0,240,255,0.2)]">
              {/* Subtle Holographic Grid */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f0ff]/5 to-transparent pointer-events-none rounded-2xl" />

              {/* Story Header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#caff33] animate-ping" />
                  <span className="text-xs font-['Montserrat'] font-bold text-white">
                    {user.displayName} • AURA KİMLİĞİ
                  </span>
                </div>
                <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full bg-[#caff33]/20 text-[#caff33] border border-[#caff33]/40">
                  %98 GÜVENİRLİK
                </span>
              </div>

              {/* Main Archetype Title */}
              <div className="text-center my-4">
                <span className="text-[11px] font-['JetBrains_Mono'] text-[#00f0ff] tracking-widest uppercase">
                  Dominant İlişki Arketipin
                </span>
                <h2 className="text-2xl sm:text-3xl font-black font-['Montserrat'] text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#d0bcff] to-[#caff33] mt-1">
                  {report.dominantArchetype}
                </h2>
                <span className="text-xs text-[#d0bcff] font-medium block mt-0.5">
                  "{report.archetypeSubtitle}"
                </span>
              </div>

              {/* Bio summary */}
              <p className="text-xs text-[#e5e2e2] leading-relaxed bg-black/40 p-3 rounded-xl border border-white/10 mb-4 text-center">
                {report.archetypeBio}
              </p>

              {/* Red Flag Warning Box (Prompt 38 Mandate) */}
              <div className="p-3 rounded-xl bg-[#ff0055]/15 border border-[#ff0055]/40 mb-3 text-left">
                <div className="flex items-center gap-1.5 text-[#ff0055] text-xs font-bold font-['Montserrat'] mb-1">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>KIRMIZI BAYRAK UYARISI 🚩</span>
                </div>
                <p className="text-xs text-white/90 font-['Inter'] leading-snug">
                  {report.redFlagWarning}
                </p>
              </div>

              {/* Green Flag Box (Prompt 38 Mandate) */}
              <div className="p-3 rounded-xl bg-[#caff33]/15 border border-[#caff33]/40 mb-4 text-left">
                <div className="flex items-center gap-1.5 text-[#caff33] text-xs font-bold font-['Montserrat'] mb-1">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>YEŞİL BAYRAK UYUMU ✨</span>
                </div>
                <p className="text-xs text-white/90 font-['Inter'] leading-snug">
                  {report.greenFlagHighlight}
                </p>
              </div>

              {/* Elemental Spectrum Breakdown */}
              <div className="p-3 rounded-xl bg-black/50 border border-white/10 mb-4">
                <span className="text-[11px] font-bold font-['Montserrat'] text-white block mb-2">
                  AURA ELEMENT DAĞILIMI
                </span>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-[10px] font-['JetBrains_Mono'] mb-0.5">
                      <span className="text-[#ff5e7e]">🔥 Siber Ateş (Tutku & Enerji)</span>
                      <span>%{report.elementalBreakdown.fire}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#ff0055] to-[#ffaa00] rounded-full"
                        style={{ width: `${report.elementalBreakdown.fire}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-['JetBrains_Mono'] mb-0.5">
                      <span className="text-[#00f0ff]">⚡ Kuantum Glitch (Derin Felsefe)</span>
                      <span>%{report.elementalBreakdown.glitch}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#0055ff] to-[#00f0ff] rounded-full"
                        style={{ width: `${report.elementalBreakdown.glitch}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] font-['JetBrains_Mono'] mb-0.5">
                      <span className="text-[#d0bcff]">🔮 Ethereal Siren (Gizem & Çekim)</span>
                      <span>%{report.elementalBreakdown.ethereal}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#571bc1] to-[#d0bcff] rounded-full"
                        style={{ width: `${report.elementalBreakdown.ethereal}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Swipe Stats Grid */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[9px] text-[#c6c6cc] font-['JetBrains_Mono'] block">BEĞENİ ORANI</span>
                  <span className="text-sm font-bold text-[#caff33] font-['Montserrat']">
                    %{report.swipeSummary.matchRatePercent}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[9px] text-[#c6c6cc] font-['JetBrains_Mono'] block">FAVORİ ETİKET</span>
                  <span className="text-xs font-bold text-[#00f0ff] font-['Montserrat'] truncate block">
                    #{report.swipeSummary.topLikedTag}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                  <span className="text-[9px] text-[#c6c6cc] font-['JetBrains_Mono'] block">KOZMİK ÇİFT</span>
                  <span className="text-[10px] font-bold text-[#d0bcff] font-['Montserrat'] leading-tight block">
                    {report.zodiacPairing}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Story Share Footer */}
        <div className="p-4 border-t border-white/10 bg-black/60 flex items-center gap-3">
          <button
            onClick={handleShareStory}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#571bc1] via-[#00f0ff] to-[#caff33] text-black font-bold text-xs font-['Montserrat'] flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:opacity-95 transition"
          >
            <Share2 className="w-4 h-4" />
            <span>{copiedShare ? 'Kopyalandı! ✨' : 'Instagram Hikayede Paylaş'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
