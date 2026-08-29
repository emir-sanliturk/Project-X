import React, { useState, useEffect } from 'react';
import { RemoteConfigParameters, ABTestExperiment } from '../../types';
import { remoteConfigService } from '../../services/remoteConfigService';
import {
  X,
  Split,
  Sliders,
  TrendingUp,
  Sparkles,
  RefreshCw,
  Zap,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface ABTestingDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ABTestingDashboardModal: React.FC<ABTestingDashboardModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [config, setConfig] = useState<RemoteConfigParameters>(
    remoteConfigService.getConfig()
  );
  const [experiment, setExperiment] = useState<ABTestExperiment>(
    remoteConfigService.getExperiment()
  );
  const [isFetching, setIsFetching] = useState(false);
  const [fetchSuccess, setFetchSuccess] = useState(false);

  useEffect(() => {
    const unsub = remoteConfigService.subscribe((cfg) => {
      setConfig(cfg);
      setExperiment(remoteConfigService.getExperiment());
    });
    return unsub;
  }, []);

  if (!isOpen) return null;

  const handleFetchAndActivate = async () => {
    setIsFetching(true);
    await remoteConfigService.fetchAndActivate();
    setIsFetching(false);
    setFetchSuccess(true);
    setTimeout(() => setFetchSuccess(false), 3000);
  };

  const handleForceVariant = (variant: 'A' | 'B') => {
    remoteConfigService.forceVariant(variant);
    setConfig(remoteConfigService.getConfig());
    setExperiment(remoteConfigService.getExperiment());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-xl bg-[#131314] border border-[#ff00ea]/40 rounded-3xl p-6 shadow-[0_0_60px_rgba(255,0,234,0.2)] flex flex-col gap-5 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#ff00ea]/20 border border-[#ff00ea]/50 flex items-center justify-center text-[#ff00ea] shadow-[0_0_20px_rgba(255,0,234,0.3)]">
              <Split className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#ff00ea] font-bold uppercase tracking-wider">
                  FIREBASE REMOTE CONFIG & A/B TEST
                </span>
                <span className="text-[9px] bg-[#ff00ea]/20 text-[#ff00ea] px-1.5 py-0.2 rounded font-bold">
                  CANLI KONTROL
                </span>
              </div>
              <h2 className="text-base font-bold text-white font-['Montserrat']">
                A/B Testi & Uzaktan Konfigürasyon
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

        {/* Experiment Status & Variant Switcher */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-[#ff00ea]/15 via-[#571bc1]/20 to-[#00f0ff]/15 border border-[#ff00ea]/30 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#ff00ea] font-bold block">
                AKTİF A/B TEST DENEYİ
              </span>
              <h3 className="text-sm font-bold text-white font-['Montserrat']">
                {experiment.experimentName}
              </h3>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleForceVariant('A')}
                className={`px-3 py-1 rounded-xl text-xs font-bold font-['Montserrat'] transition ${
                  experiment.assignedVariant === 'A'
                    ? 'bg-[#caff33] text-black shadow-[0_0_15px_#caff33]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Varyant A (Lime)
              </button>
              <button
                onClick={() => handleForceVariant('B')}
                className={`px-3 py-1 rounded-xl text-xs font-bold font-['Montserrat'] transition ${
                  experiment.assignedVariant === 'B'
                    ? 'bg-[#00f0ff] text-black shadow-[0_0_15px_#00f0ff]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Varyant B (Cyan)
              </button>
            </div>
          </div>

          <div className="text-[11px] text-[#c6c6cc]">
            Şu an sana atanan varyant:{' '}
            <strong className="text-white font-['Montserrat']">
              Varyant {experiment.assignedVariant}
            </strong>{' '}
            (Buton rengi ve metni canlıda anında güncellenir)
          </div>
        </div>

        {/* Conversion Comparison Metrics */}
        <div className="grid grid-cols-2 gap-3">
          {/* Variant A Card */}
          <div
            className={`p-4 rounded-2xl border flex flex-col gap-2 transition ${
              experiment.assignedVariant === 'A'
                ? 'bg-[#caff33]/10 border-[#caff33] shadow-[0_0_20px_rgba(202,255,51,0.2)]'
                : 'bg-white/5 border-white/10'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#caff33] font-['Montserrat']">
                VARYANT A
              </span>
              <span className="text-[9px] font-mono text-[#c6c6cc]">
                {experiment.variantA.vip_button_color}
              </span>
            </div>

            <div className="text-lg font-bold font-['JetBrains_Mono'] text-white">
              %{experiment.conversionRateA}{' '}
              <span className="text-xs font-normal text-[#c6c6cc]">Dönüşüm</span>
            </div>

            <div className="text-[10px] text-[#c6c6cc] space-y-0.5 pt-1 border-t border-white/5 font-['Inter']">
              <div>Metin: <strong className="text-white font-['Montserrat']">"{experiment.variantA.vip_button_text}"</strong></div>
              <div>Gösterim: {experiment.impressionsCount.A.toLocaleString()}</div>
              <div>Satış: {experiment.conversionsCount.A}</div>
            </div>

            {/* Visual Button Preview */}
            <div
              className="mt-2 py-1.5 px-3 rounded-xl text-center font-bold text-[11px] text-black shadow-md font-['Montserrat']"
              style={{ backgroundColor: experiment.variantA.vip_button_color }}
            >
              {experiment.variantA.vip_button_text}
            </div>
          </div>

          {/* Variant B Card */}
          <div
            className={`p-4 rounded-2xl border flex flex-col gap-2 transition ${
              experiment.assignedVariant === 'B'
                ? 'bg-[#00f0ff]/10 border-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                : 'bg-white/5 border-white/10'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#00f0ff] font-['Montserrat']">
                VARYANT B (KAZANAN ⭐)
              </span>
              <span className="text-[9px] font-mono text-[#c6c6cc]">
                {experiment.variantB.vip_button_color}
              </span>
            </div>

            <div className="text-lg font-bold font-['JetBrains_Mono'] text-[#00f0ff]">
              %{experiment.conversionRateB}{' '}
              <span className="text-xs font-normal text-[#c6c6cc]">Dönüşüm</span>
            </div>

            <div className="text-[10px] text-[#c6c6cc] space-y-0.5 pt-1 border-t border-white/5 font-['Inter']">
              <div>Metin: <strong className="text-white font-['Montserrat']">"{experiment.variantB.vip_button_text}"</strong></div>
              <div>Gösterim: {experiment.impressionsCount.B.toLocaleString()}</div>
              <div>Satış: {experiment.conversionsCount.B}</div>
            </div>

            {/* Visual Button Preview */}
            <div
              className="mt-2 py-1.5 px-3 rounded-xl text-center font-bold text-[11px] text-black shadow-md font-['Montserrat']"
              style={{ backgroundColor: experiment.variantB.vip_button_color }}
            >
              {experiment.variantB.vip_button_text}
            </div>
          </div>
        </div>

        {/* Remote Config Parameters Table */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-white font-['Montserrat'] flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#ff00ea]" />
            Canlı Remote Config Parametreleri & Değerleri
          </h4>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 divide-y divide-white/5 font-['JetBrains_Mono'] text-[11px]">
            <div className="py-1.5 flex items-center justify-between">
              <span className="text-[#c6c6cc]">vip_button_color</span>
              <span className="text-white font-bold flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded-full border border-white/20"
                  style={{ backgroundColor: config.vip_button_color }}
                />
                {config.vip_button_color}
              </span>
            </div>

            <div className="py-1.5 flex items-center justify-between">
              <span className="text-[#c6c6cc]">vip_button_text</span>
              <span className="text-white font-bold font-['Montserrat']">"{config.vip_button_text}"</span>
            </div>

            <div className="py-1.5 flex items-center justify-between">
              <span className="text-[#c6c6cc]">enable_nft_avatars</span>
              <span className="text-[#caff33] font-bold">true</span>
            </div>

            <div className="py-1.5 flex items-center justify-between">
              <span className="text-[#c6c6cc]">ad_injection_frequency</span>
              <span className="text-[#00f0ff] font-bold">5 öğede 1 reklam</span>
            </div>

            <div className="py-1.5 flex items-center justify-between">
              <span className="text-[#c6c6cc]">smart_push_enabled</span>
              <span className="text-[#ffd700] font-bold">true</span>
            </div>
          </div>
        </div>

        {/* Fetch & Activate Button */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="text-[11px] text-[#c6c6cc]">
            {fetchSuccess ? (
              <span className="text-[#caff33] font-['JetBrains_Mono'] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Remote Config güncellendi & aktif edildi!
              </span>
            ) : (
              <span>Buluttan son konfigürasyon paketini çek</span>
            )}
          </div>

          <button
            onClick={handleFetchAndActivate}
            disabled={isFetching}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#ff00ea] to-[#00f0ff] hover:opacity-90 text-black text-xs font-bold font-['Montserrat'] shadow-[0_0_15px_rgba(255,0,234,0.4)] transition flex items-center gap-1.5"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetching ? 'animate-spin' : ''}`} />
            fetchAndActivate()
          </button>
        </div>
      </div>
    </div>
  );
};
