import React, { useState, useEffect } from 'react';
import { UserAvatarData } from '../../types';
import { ThreeAvatarCanvas } from './ThreeAvatarCanvas';
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Palette,
  Eye,
  ShieldCheck,
  Activity,
  Layers,
  Share2,
  Check,
} from 'lucide-react';

interface CharacterInspectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFinalConfirm: () => void;
  avatarData: UserAvatarData;
  selectedTags?: string[];
  selectedArchetype?: string;
  isSaving?: boolean;
}

// Preset lighting aura ambiances
const LIGHTING_PRESETS = [
  { id: 'cyber-purple', name: 'Neon Mor (Standart)', color: '#8b5cf6', ringColor: '#d0bcff' },
  { id: 'matrix-cyan', name: 'Siber Turkuaz', color: '#00f0ff', ringColor: '#38bdf8' },
  { id: 'toxic-lime', name: 'Toksik Yeşil', color: '#caff33', ringColor: '#a3e635' },
  { id: 'solar-pink', name: 'Solar Pembe', color: '#ec4899', ringColor: '#f43f5e' },
];

export const CharacterInspectionModal: React.FC<CharacterInspectionModalProps> = ({
  isOpen,
  onClose,
  onFinalConfirm,
  avatarData,
  selectedTags = [],
  selectedArchetype = 'Netrunner',
  isSaving = false,
}) => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [currentLightIdx, setCurrentLightIdx] = useState(0);
  const [cameraDistance, setCameraDistance] = useState(4.0);
  const [isWireframe, setIsWireframe] = useState(false);
  const [isHologramGlitch, setIsHologramGlitch] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);
  const [isSharing, setIsSharing] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);

  const activeLight = LIGHTING_PRESETS[currentLightIdx];

  // Handle Camera Zoom In
  const handleZoomIn = () => {
    setCameraDistance((prev) => Math.max(2.2, prev - 0.5));
  };

  // Handle Camera Zoom Out
  const handleZoomOut = () => {
    setCameraDistance((prev) => Math.min(6.5, prev + 0.5));
  };

  // Handle Camera Reset
  const handleResetCamera = () => {
    setCameraDistance(4.0);
    setIsWireframe(false);
    setCanvasKey((prev) => prev + 1);
    triggerHoloGlitch();
  };

  // Cycle next Lighting Aura
  const handleNextLighting = () => {
    setCurrentLightIdx((prev) => (prev + 1) % LIGHTING_PRESETS.length);
    triggerHoloGlitch();
  };

  // Toggle Wireframe / Holographic Matrix Mode
  const handleToggleWireframe = () => {
    setIsWireframe((prev) => !prev);
    triggerHoloGlitch();
  };

  // Share Hologram: Capture WebGL Canvas state as base64 and trigger native share
  const handleShareHologram = async () => {
    try {
      setIsSharing(true);
      triggerHoloGlitch();

      // Locate the active WebGL canvas
      const canvas = (document.querySelector('canvas[data-webgl-canvas="hologram-avatar"]') ||
        document.querySelector('canvas')) as HTMLCanvasElement | null;

      if (!canvas) {
        throw new Error('WebGL Canvas bulunamadı.');
      }

      // Capture canvas state as PNG base64 data URL
      const base64Data = canvas.toDataURL('image/png');

      // Convert Base64 string to Blob / File
      const byteCharacters = atob(base64Data.split(',')[1]);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/png' });
      const fileName = `${selectedArchetype.toLowerCase().replace(/\s+/g, '-')}-hologram.png`;
      const file = new File([blob], fileName, { type: 'image/png' });

      // Trigger Web Share API if supported
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `${selectedArchetype} • 3D Hologram`,
          text: `Siberpunk evrenindeki 3D Hologramım! ⚡ Saç: ${avatarData.hairStyle || 'Neon'}, Aura: ${avatarData.aura || 'Nebula'}`,
          files: [file],
        });
        setShareToast('⚡ Hologram başarıyla paylaşıldı!');
      } else if (navigator.share) {
        await navigator.share({
          title: `${selectedArchetype} • 3D Hologram`,
          text: `Siberpunk evrenindeki 3D Hologramım! ⚡ Saç: ${avatarData.hairStyle || 'Neon'}, Aura: ${avatarData.aura || 'Nebula'}`,
          url: window.location.href,
        });
        setShareToast('⚡ Hologram bağlantısı paylaşıldı!');
      } else {
        // Fallback: Download base64 image capture
        const link = document.createElement('a');
        link.href = base64Data;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setShareToast('💾 Hologram görüntüsü kaydedildi!');
      }
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        console.error('Hologram paylaşma hatası:', err);
        setShareToast('⚠️ Hologram paylaşılamadı');
      }
    } finally {
      setIsSharing(false);
      setTimeout(() => setShareToast(null), 3500);
    }
  };

  const triggerHoloGlitch = () => {
    setIsHologramGlitch(true);
    setTimeout(() => setIsHologramGlitch(false), 300);
  };

  useEffect(() => {
    if (isOpen) {
      triggerHoloGlitch();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#07090e]/95 backdrop-blur-2xl flex flex-col text-white font-['Inter'] overflow-hidden select-none animate-in fade-in duration-300">
      {/* Background Cybernetic Grid & Lighting Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated Cyber Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(to right, ${activeLight.color}22 1px, transparent 1px), linear-gradient(to bottom, ${activeLight.color}22 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(100px) scale(2)',
            transformOrigin: 'bottom center',
          }}
        />
        {/* Radial Ambient Glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[130px] opacity-25 transition-colors duration-700 pointer-events-none"
          style={{ backgroundColor: activeLight.color }}
        />
      </div>

      {/* Top Header Bar */}
      <header className="relative z-30 w-full px-4 sm:px-6 py-3.5 border-b border-white/10 bg-[#0b0e17]/80 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all active:scale-95 cursor-pointer"
            title="Geri Dön"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: activeLight.color }} />
              <h2 className="text-sm sm:text-base font-black tracking-wider font-['Montserrat'] bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                3D KARAKTER İNCELEME & DOĞRULAMA
              </h2>
            </div>
            <p className="text-[10px] sm:text-xs text-gray-400 font-['JetBrains_Mono'] mt-0.5">
              360° Döndürmek için sürükle • Yakınlaştırmak için butonları kullan
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>HOLOGRAM V4.2 ONLINE</span>
        </div>
      </header>

      {/* Main 3D Stage Area */}
      <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden">
        {/* Holographic 3D Pedestal / Podium (Base Floor Glow) */}
        <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 pointer-events-none flex flex-col items-center z-0">
          {/* Glowing Platform Rings */}
          <div
            className="relative w-72 sm:w-96 md:w-[460px] h-20 sm:h-24 rounded-[100%] border-2 transition-all duration-700 shadow-[0_0_50px_rgba(139,92,246,0.4)] flex items-center justify-center"
            style={{
              borderColor: activeLight.color,
              boxShadow: `0 0 50px ${activeLight.color}66, inset 0 0 30px ${activeLight.color}44`,
              background: `radial-gradient(ellipse at center, ${activeLight.color}33 0%, rgba(13,15,23,0.85) 70%, transparent 100%)`,
            }}
          >
            {/* Inner Concentric Pulse Ring */}
            <div
              className="w-48 sm:w-64 md:w-80 h-14 sm:h-18 rounded-[100%] border border-dashed animate-[spin_20s_linear_infinite]"
              style={{ borderColor: activeLight.ringColor }}
            />
            {/* Center Core Beam */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-6 rounded-[100%] blur-sm animate-pulse"
              style={{ backgroundColor: activeLight.color }}
            />
          </div>

          {/* Upward Holographic Light Pillar */}
          <div
            className="w-48 sm:w-72 h-36 -mt-12 bg-gradient-to-t from-transparent via-current to-transparent opacity-15 blur-lg pointer-events-none"
            style={{ color: activeLight.color }}
          />
        </div>

        {/* 3D Three.js Interactive Canvas (Cyberpunk Character Renderer) */}
        <div
          className={`relative z-10 w-full h-full max-w-4xl max-h-[580px] flex items-center justify-center transition-all duration-300 ${
            isHologramGlitch ? 'opacity-80 translate-x-0.5 filter hue-rotate-30' : 'opacity-100'
          }`}
        >
          {/* Share Status Toast */}
          {shareToast && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-xl bg-[#0f121d]/95 border border-[#00f0ff]/50 text-white text-xs font-['JetBrains_Mono'] shadow-[0_0_20px_rgba(0,240,255,0.4)] backdrop-blur-md animate-in fade-in slide-in-from-top-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00f0ff] animate-pulse" />
              <span>{shareToast}</span>
            </div>
          )}

          <ThreeAvatarCanvas
            key={canvasKey}
            avatarData={avatarData}
            characterName={selectedArchetype}
            height="100%"
            className="w-full h-full"
            showControls={false}
            interactive={true}
            autoRotateDefault={autoRotate}
            cameraDistanceDefault={cameraDistance}
            auraColorOverride={activeLight.color}
          />
        </div>

        {/* Right-Side 3D Floating Control Deck (Siber Kontrol Araçları) */}
        <div className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2.5 bg-[#0f121d]/90 backdrop-blur-xl p-2 sm:p-2.5 rounded-2xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.8)]">
          {/* 1. Hologramı Paylaş (Share Hologram Button) */}
          <button
            onClick={handleShareHologram}
            disabled={isSharing}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-all active:scale-95 group relative cursor-pointer ${
              isSharing
                ? 'bg-[#ec4899]/30 border-[#ec4899] text-white animate-pulse'
                : 'bg-gradient-to-br from-[#8b5cf6]/30 to-[#ec4899]/30 hover:from-[#8b5cf6]/50 hover:to-[#ec4899]/50 border-[#ec4899]/50 hover:border-[#ec4899] text-[#f472b6] hover:text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]'
            }`}
            title="Hologramı Paylaş"
          >
            {isSharing ? (
              <span className="w-4 h-4 border-2 border-pink-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
            )}
            <span className="absolute right-full mr-2 px-2 py-1 bg-black/90 text-[10px] font-['JetBrains_Mono'] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/10 text-pink-300">
              {isSharing ? 'Görüntü Yakalanıyor...' : 'Hologramı Paylaş 📤'}
            </span>
          </button>

          <div className="w-full h-px bg-white/10 my-0.5" />

          {/* 2. Kamera Sıfırla (Reset Orbit) */}
          <button
            onClick={handleResetCamera}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-all active:scale-95 group relative cursor-pointer"
            title="Kamera Açısını Sıfırla"
          >
            <RotateCcw className="w-4 h-4 group-hover:-rotate-90 transition-transform" />
            <span className="absolute right-full mr-2 px-2 py-1 bg-black/90 text-[10px] font-['JetBrains_Mono'] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/10">
              Kamerayı Sıfırla
            </span>
          </button>

          {/* 3. Yakınlaştır (Zoom In) */}
          <button
            onClick={handleZoomIn}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-all active:scale-95 group relative cursor-pointer"
            title="Yakınlaştır"
          >
            <ZoomIn className="w-4 h-4" />
            <span className="absolute right-full mr-2 px-2 py-1 bg-black/90 text-[10px] font-['JetBrains_Mono'] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/10">
              Yakınlaştır
            </span>
          </button>

          {/* 4. Uzaklaştır (Zoom Out) */}
          <button
            onClick={handleZoomOut}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-all active:scale-95 group relative cursor-pointer"
            title="Uzaklaştır"
          >
            <ZoomOut className="w-4 h-4" />
            <span className="absolute right-full mr-2 px-2 py-1 bg-black/90 text-[10px] font-['JetBrains_Mono'] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/10">
              Uzaklaştır
            </span>
          </button>

          {/* 5. 360° Otomatik Dönüş (Auto-Rotate) */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-all active:scale-95 group relative cursor-pointer ${
              autoRotate
                ? 'bg-[#8b5cf6]/25 border-[#8b5cf6] text-[#d0bcff] shadow-[0_0_12px_rgba(139,92,246,0.4)]'
                : 'bg-white/5 hover:bg-white/15 border-white/10 text-gray-400'
            }`}
            title="360° Otomatik Dönüşü Aç/Kapat"
          >
            {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="absolute right-full mr-2 px-2 py-1 bg-black/90 text-[10px] font-['JetBrains_Mono'] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/10">
              {autoRotate ? 'Dönüşü Durdur' : '360° Otomatik Dönüş'}
            </span>
          </button>

          <div className="w-full h-px bg-white/10 my-0.5" />

          {/* 6. Holografik Matris / Wireframe */}
          <button
            onClick={handleToggleWireframe}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-all active:scale-95 group relative cursor-pointer ${
              isWireframe
                ? 'bg-[#00f0ff]/25 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.4)]'
                : 'bg-white/5 hover:bg-white/15 border-white/10 text-gray-400 hover:text-white'
            }`}
            title="Tel Kafes / Matris Modu"
          >
            <Layers className="w-4 h-4" />
            <span className="absolute right-full mr-2 px-2 py-1 bg-black/90 text-[10px] font-['JetBrains_Mono'] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/10">
              {isWireframe ? 'Katı Model' : 'Hologram Matris'}
            </span>
          </button>

          {/* 7. Işık & Aura Modu (Lighting Theme) */}
          <button
            onClick={handleNextLighting}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center transition-all active:scale-95 group relative cursor-pointer"
            style={{ color: activeLight.color }}
            title="Işıklandırma / Aura Değiştir"
          >
            <Palette className="w-4 h-4" />
            <span className="absolute right-full mr-2 px-2 py-1 bg-black/90 text-[10px] font-['JetBrains_Mono'] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity border border-white/10">
              Işık: {activeLight.name}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Deck: Selected Specs & Final Confirmation Actions */}
      <footer className="relative z-30 w-full bg-[#0d0f17]/95 border-t border-white/10 px-4 sm:px-6 py-4 shadow-[0_-15px_40px_rgba(0,0,0,0.85)]">
        <div className="max-w-4xl mx-auto flex flex-col gap-3.5">
          {/* Selected Specs Chips */}
          <div className="flex items-center gap-2 overflow-x-auto cyber-scrollbar pb-1 text-xs font-['JetBrains_Mono']">
            <span className="text-[10px] text-white/50 uppercase tracking-wider whitespace-nowrap flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#00f0ff]" />
              Özellikler:
            </span>

            {/* Archetype */}
            <span className="px-2.5 py-1 rounded-lg bg-[#571bc1]/20 border border-[#571bc1]/40 text-[#d0bcff] whitespace-nowrap">
              🎭 {selectedArchetype}
            </span>

            {/* Hair */}
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300 whitespace-nowrap">
              💇‍♂️ {avatarData.hairStyle || 'Standart Saç'} • {avatarData.hairColor || 'Neon'}
            </span>

            {/* Skin */}
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300 whitespace-nowrap">
              👤 Cilt: {avatarData.skinTone || 'Siber'}
            </span>

            {/* Clothing */}
            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300 whitespace-nowrap">
              🧥 {avatarData.clothing || 'Streetwear'}
            </span>

            {/* Aura */}
            <span
              className="px-2.5 py-1 rounded-lg border whitespace-nowrap"
              style={{
                backgroundColor: `${activeLight.color}15`,
                borderColor: `${activeLight.color}40`,
                color: activeLight.color,
              }}
            >
              ✨ Aura: {avatarData.aura || 'Nebula'}
            </span>

            {/* Selected Tags */}
            {selectedTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff] text-[11px] whitespace-nowrap"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
            {/* 1. Geri Dön & Düzenle (Back & Edit) */}
            <button
              onClick={onClose}
              disabled={isSaving}
              className="w-full sm:w-1/3 py-3 px-5 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white font-['Montserrat'] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Geri Dön & Düzenle
            </button>

            {/* 2. Karakteri Nihai Olarak Onayla (Final Confirm) */}
            <button
              onClick={onFinalConfirm}
              disabled={isSaving}
              className="w-full sm:w-2/3 py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#571bc1] via-[#8b5cf6] to-[#ec4899] hover:from-[#6e25ed] hover:via-[#9333ea] hover:to-[#f43f5e] text-white font-['Montserrat'] font-bold text-sm sm:text-base shadow-[0_0_35px_rgba(139,92,246,0.7)] hover:shadow-[0_0_50px_rgba(236,72,153,0.9)] flex items-center justify-center gap-2.5 transition-all duration-300 active:scale-98 cursor-pointer group"
            >
              {isSaving ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Karakter Evrene Yükleniyor...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
                  Karakteri Nihai Olarak Onayla
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
