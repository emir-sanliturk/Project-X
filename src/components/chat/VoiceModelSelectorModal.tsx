import React, { useState } from 'react';
import { VoiceModel } from '../../types';
import { VOICE_MODELS, voiceModulationService } from '../../services/voiceModulationService';
import { useTranslation } from '../../services/i18n';
import {
  Volume2,
  Sparkles,
  Shield,
  Cpu,
  Radio,
  Check,
  Play,
  Lock,
  X,
  Mic,
} from 'lucide-react';

interface VoiceModelSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
  isUserVip?: boolean;
  onOpenStoreForVip?: () => void;
}

export const VoiceModelSelectorModal: React.FC<VoiceModelSelectorModalProps> = ({
  isOpen,
  onClose,
  selectedModelId,
  onSelectModel,
  isUserVip = false,
  onOpenStoreForVip,
}) => {
  const { t } = useTranslation();
  const [playingId, setPlayingId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePlayPreview = (e: React.MouseEvent, modelId: string) => {
    e.stopPropagation();
    setPlayingId(modelId);
    voiceModulationService.playModelPreview(modelId);
    setTimeout(() => {
      setPlayingId(null);
    }, 1200);
  };

  const getModelIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-5 h-5 text-[#00f0ff]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#ff5e7e]" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-[#caff33]" />;
      case 'Radio':
        return <Radio className="w-5 h-5 text-[#d0bcff]" />;
      default:
        return <Volume2 className="w-5 h-5 text-[#ffaa00]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#131314] border border-white/20 rounded-3xl p-6 shadow-[0_0_50px_rgba(87,27,193,0.35)] flex flex-col gap-4 max-h-[85vh] overflow-y-auto scrollbar-none font-['Inter']">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#571bc1]/30 border border-[#d0bcff]/40 flex items-center justify-center text-[#d0bcff] shadow-[0_0_15px_rgba(208,188,255,0.3)]">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-['Montserrat'] text-base font-bold text-white flex items-center gap-2">
                <span>AI Ses Modülasyonu</span>
                <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full bg-[#571bc1]/40 border border-[#d0bcff]/40 text-[#d0bcff]">
                  Suno/ElevenLabs Motoru
                </span>
              </h2>
              <p className="text-xs text-[#c6c6cc]">
                Sesli mesaj ve aramalarda avatara uygun yapay zeka ses tonunu seçin.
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

        {/* Voice Model Cards List */}
        <div className="space-y-3">
          {VOICE_MODELS.map((model) => {
            const isSelected = selectedModelId === model.id;
            const isLocked = model.isVipOnly && !isUserVip;
            const isPlaying = playingId === model.id;

            return (
              <div
                key={model.id}
                onClick={() => {
                  if (isLocked) {
                    if (onOpenStoreForVip) onOpenStoreForVip();
                    return;
                  }
                  onSelectModel(model.id);
                }}
                className={`group relative p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#571bc1]/25 border-[#d0bcff] shadow-[0_0_20px_rgba(87,27,193,0.4)]'
                    : isLocked
                    ? 'bg-white/[0.02] border-white/5 opacity-70 hover:opacity-100'
                    : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/[0.08]'
                }`}
              >
                {/* Left icon & description */}
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border"
                    style={{
                      backgroundColor: `${model.color}15`,
                      borderColor: `${model.color}40`,
                    }}
                  >
                    {getModelIcon(model.iconName)}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-bold text-white font-['Montserrat']">
                        {model.name}
                      </h3>
                      <span
                        className="text-[9px] font-['JetBrains_Mono'] px-2 py-0.2 rounded font-bold uppercase"
                        style={{
                          backgroundColor: `${model.color}25`,
                          color: model.color,
                          border: `1px solid ${model.color}50`,
                        }}
                      >
                        {model.badge}
                      </span>
                      {model.isVipOnly && (
                        <span className="text-[9px] font-['JetBrains_Mono'] px-1.5 py-0.2 rounded bg-[#ffd700]/15 border border-[#ffd700]/40 text-[#ffd700] font-bold flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" /> VIP
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#c6c6cc] mt-0.5 line-clamp-2">
                      {model.description}
                    </p>
                  </div>
                </div>

                {/* Right action buttons: Preview & Select */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => handlePlayPreview(e, model.id)}
                    className={`w-9 h-9 rounded-xl border flex items-center justify-center text-xs transition ${
                      isPlaying
                        ? 'bg-[#caff33] text-black border-[#caff33] animate-pulse shadow-[0_0_15px_#caff33]'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
                    }`}
                    title="Ses Önizlemesini Dinle"
                  >
                    <Play className={`w-3.5 h-3.5 ${isPlaying ? 'fill-black' : 'fill-white'}`} />
                  </button>

                  {isSelected && (
                    <div className="w-7 h-7 rounded-full bg-[#d0bcff] flex items-center justify-center text-black shadow-[0_0_10px_#d0bcff]">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info & confirm */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] text-[#c6c6cc] font-['JetBrains_Mono']">
            Seçili Ton: <strong className="text-[#00f0ff]">{voiceModulationService.getModelById(selectedModelId).name}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] text-white font-['Montserrat'] font-bold text-xs shadow-[0_0_20px_rgba(87,27,193,0.5)] hover:opacity-95 transition"
          >
            Seçimi Onayla
          </button>
        </div>
      </div>
    </div>
  );
};
