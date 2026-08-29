import React, { useState, useEffect } from 'react';
import { CacheMetrics } from '../../types';
import { serverlessCacheService } from '../../services/cacheService';
import {
  X,
  Database,
  Zap,
  TrendingDown,
  Server,
  HardDrive,
  CheckCircle,
  RefreshCw,
  Layers,
  DollarSign,
  ShieldCheck,
} from 'lucide-react';

interface ServerlessCostOptimizationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ServerlessCostOptimizationModal: React.FC<ServerlessCostOptimizationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [metrics, setMetrics] = useState<CacheMetrics>(serverlessCacheService.getMetrics());
  const [isPurging, setIsPurging] = useState(false);
  const [purgedNotice, setPurgedNotice] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMetrics(serverlessCacheService.getMetrics());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePurge = () => {
    setIsPurging(true);
    setTimeout(() => {
      serverlessCacheService.clearCache();
      setMetrics(serverlessCacheService.getMetrics());
      setIsPurging(false);
      setPurgedNotice(true);
      setTimeout(() => setPurgedNotice(false), 3000);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-xl bg-[#131314] border border-[#00f0ff]/40 rounded-3xl p-6 shadow-[0_0_50px_rgba(0,240,255,0.25)] flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00f0ff]/20 border border-[#00f0ff]/50 flex items-center justify-center text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33] font-bold uppercase tracking-wider">
                SUNUCU MALİYET & SWR ÖNBELLEK
              </span>
              <h2 className="text-base font-bold text-white font-['Montserrat']">
                Serverless Cost Control & IndexedDB
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Big Savings Highlight Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#00f0ff]/20 via-[#571bc1]/20 to-[#caff33]/15 border border-[#00f0ff]/30 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#00f0ff] font-bold block">
              FIRESTORE OKUMA / YAZMA TASARRUFU
            </span>
            <h3 className="text-2xl font-black font-['Montserrat'] text-white flex items-center gap-2 mt-0.5">
              %{metrics.hitRatePercentage} <span className="text-xs font-normal text-[#caff33]">Maliyet İndirimi</span>
            </h3>
            <p className="text-[11px] text-[#c6c6cc] mt-1 font-['Inter']">
              Stale-While-Revalidate (SWR) ve IndexedDB önbelleği sayesinde veritabanı okumaları %70+ azaltıldı.
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#00f0ff] to-[#caff33] text-black flex flex-col items-center justify-center shadow-[0_0_20px_#00f0ff]">
            <TrendingDown className="w-6 h-6 stroke-[2.5]" />
            <span className="text-[9px] font-bold font-['JetBrains_Mono']">-78%</span>
          </div>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex flex-col">
            <span className="text-[10px] text-[#c6c6cc] font-['Inter']">Engellenen Okuma</span>
            <span className="text-lg font-bold text-[#00f0ff] font-['JetBrains_Mono'] mt-1">
              {metrics.totalReadsSaved.toLocaleString()}
            </span>
            <span className="text-[9px] text-[#caff33] mt-0.5 font-['JetBrains_Mono']">0ms DB Latency</span>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex flex-col">
            <span className="text-[10px] text-[#c6c6cc] font-['Inter']">Tasarruf Edilen Veri</span>
            <span className="text-lg font-bold text-[#caff33] font-['JetBrains_Mono'] mt-1">
              {metrics.bandwidthSavedMb} MB
            </span>
            <span className="text-[9px] text-[#c6c6cc] mt-0.5 font-['JetBrains_Mono']">CDN Sıkıştırma</span>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex flex-col">
            <span className="text-[10px] text-[#c6c6cc] font-['Inter']">3D Asset IndexedDB</span>
            <span className="text-lg font-bold text-[#d0bcff] font-['JetBrains_Mono'] mt-1">
              {metrics.indexedDbEntries} Model
            </span>
            <span className="text-[9px] text-[#00f0ff] mt-0.5 font-['JetBrains_Mono']">.GLB / Textures</span>
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex flex-col">
            <span className="text-[10px] text-[#c6c6cc] font-['Inter']">Tahmini Kazanç</span>
            <span className="text-lg font-bold text-[#ffd700] font-['JetBrains_Mono'] mt-1">
              ${metrics.estimatedCostSavedUsd}
            </span>
            <span className="text-[9px] text-[#c6c6cc] mt-0.5 font-['JetBrains_Mono']">Firebase Faturası</span>
          </div>
        </div>

        {/* Architectural Strategies Breakdown */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold text-white font-['Montserrat'] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#00f0ff]" />
            Uygulanan Optimizasyon Katmanları (SWR & Caching)
          </h4>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs">
            <div className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-[#caff33] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white font-['Montserrat']">
                  Stale-While-Revalidate (SWR) Veri Çekimi
                </span>
                <p className="text-[11px] text-[#c6c6cc] mt-0.5 leading-relaxed">
                  Kullanıcı profil ve sohbet verileri öncelikle cihaz belleğinden anında (0ms)
                  yüklenir, arka planda asenkron olarak güncellenir.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
              <CheckCircle className="w-4 h-4 text-[#00f0ff] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white font-['Montserrat']">
                  3D GLB & Doku İstemci Kalıcılığı (IndexedDB)
                </span>
                <p className="text-[11px] text-[#c6c6cc] mt-0.5 leading-relaxed">
                  Ağır avatar 3D modelleri ve gölgelendirici dokuları tarayıcı IndexedDB
                  hafızasında tutularak her sayfa yenilemede tekrar indirilmez.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-2 border-t border-white/5">
              <CheckCircle className="w-4 h-4 text-[#ffd700] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white font-['Montserrat']">
                  HTTP CDN Cache-Control Başlıkları
                </span>
                <p className="text-[11px] text-[#c6c6cc] mt-0.5 font-['JetBrains_Mono'] text-[10px]">
                  Cache-Control: public, max-age=31536000, immutable (3D Assets)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Cache Control Action */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="text-[11px] text-[#c6c6cc]">
            {purgedNotice ? (
              <span className="text-[#caff33] font-['JetBrains_Mono']">
                ✨ Bellek başarıyla temizlendi ve yenilendi!
              </span>
            ) : (
              <span>Cihaz hafızasındaki geçici SWR önbelleğini temizle</span>
            )}
          </div>

          <button
            onClick={handlePurge}
            disabled={isPurging}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold font-['Montserrat'] transition flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isPurging ? 'animate-spin' : ''}`} />
            Önbelleği Temizle
          </button>
        </div>
      </div>
    </div>
  );
};
