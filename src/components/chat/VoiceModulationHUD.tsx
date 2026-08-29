import React, { useEffect, useState } from 'react';
import { VoiceModel } from '../../types';
import { voiceModulationService } from '../../services/voiceModulationService';
import { Mic, X, Send, Sparkles, Volume2, Shield, Radio, Cpu, RefreshCw } from 'lucide-react';

interface VoiceModulationHUDProps {
  isRecording: boolean;
  recordingDuration: number;
  selectedModelId: string;
  onCancel: () => void;
  onConfirmAndSend: () => void;
  onOpenModelSelector: () => void;
}

export const VoiceModulationHUD: React.FC<VoiceModulationHUDProps> = ({
  isRecording,
  recordingDuration,
  selectedModelId,
  onCancel,
  onConfirmAndSend,
  onOpenModelSelector,
}) => {
  const [waveHeights, setWaveHeights] = useState<number[]>([40, 65, 30, 85, 95, 50, 75, 60, 90, 45, 80, 55]);
  const currentModel = voiceModulationService.getModelById(selectedModelId);

  // Live waveform animation simulation
  useEffect(() => {
    if (!isRecording) return;
    const interval = setInterval(() => {
      setWaveHeights((prev) =>
        prev.map(() => Math.floor(Math.random() * 75) + 20)
      );
    }, 120);
    return () => clearInterval(interval);
  }, [isRecording]);

  if (!isRecording) return null;

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="absolute inset-x-0 bottom-0 z-50 p-4 bg-gradient-to-t from-[#131314] via-[#131314]/95 to-transparent backdrop-blur-xl border-t border-white/15 animate-in slide-in-from-bottom duration-300 font-['Inter']">
      <div className="max-w-xl mx-auto flex flex-col gap-3">
        {/* Top Info Banner with Voice Model Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
            </span>
            <span className="text-xs font-['JetBrains_Mono'] font-bold text-white tracking-wide">
              KAYDEDİLİYOR: {formatDuration(recordingDuration)}
            </span>
          </div>

          {/* Active Voice Tone Badge & Switcher */}
          <button
            onClick={onOpenModelSelector}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 border hover:bg-black/90 transition text-xs font-['JetBrains_Mono'] font-semibold"
            style={{
              borderColor: `${currentModel.color}60`,
              color: currentModel.color,
            }}
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
            <span>{currentModel.name}</span>
            <RefreshCw className="w-3 h-3 ml-0.5 opacity-70" />
          </button>
        </div>

        {/* Central HUD Card with Real-Time Waveform & Voice Transformer Status */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#571bc1]/20 via-[#1c1b1c] to-[#00f0ff]/15 border border-white/15 p-4 shadow-[0_0_30px_rgba(87,27,193,0.3)] flex flex-col items-center gap-3">
          <div className="flex items-center gap-2 text-center">
            <div className="w-6 h-6 rounded-lg bg-[#571bc1] flex items-center justify-center text-white shadow-[0_0_10px_rgba(87,27,193,0.5)]">
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-bold text-white font-['Montserrat'] tracking-wide">
              Sesin Avatarına Dönüştürülüyor...
            </span>
          </div>

          {/* Pulsing Audio Frequency Bars */}
          <div className="flex items-center justify-center gap-1.5 h-12 w-full max-w-xs">
            {waveHeights.map((h, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full transition-all duration-150"
                style={{
                  height: `${h}%`,
                  backgroundColor:
                    i % 3 === 0
                      ? currentModel.color
                      : i % 2 === 0
                      ? '#d0bcff'
                      : '#caff33',
                  boxShadow: `0 0 8px ${currentModel.color}80`,
                }}
              />
            ))}
          </div>

          <p className="text-[11px] text-[#c6c6cc] text-center font-['JetBrains_Mono']">
            {currentModel.badge} • Kuantum şifreleme ve formans modülasyonu aktif
          </p>
        </div>

        {/* Action Buttons: Cancel vs Modulate & Send */}
        <div className="flex items-center justify-between gap-4 pt-1">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-['Montserrat'] font-semibold text-xs transition flex items-center justify-center gap-2"
          >
            <X className="w-4 h-4 text-red-400" />
            <span>İptal Et</span>
          </button>

          <button
            onClick={onConfirmAndSend}
            className="flex-1 py-3 px-4 rounded-2xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] text-white font-['Montserrat'] font-bold text-xs shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:opacity-95 active:scale-95 transition flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Dönüştür ve Gönder</span>
          </button>
        </div>
      </div>
    </div>
  );
};
