import React, { useState } from 'react';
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
  ShieldCheck,
  Activity,
  Layers,
  Share2,
} from 'lucide-react';

export interface CharacterPreviewProps {
  character?: {
    id?: string;
    name?: string;
    hairStyle?: string;
    outfit?: string;
    skin?: string;
    aura?: string;
    fullImage?: string;
    previewImage?: string;
  };
  avatarData?: UserAvatarData;
  onBack?: () => void;
  onConfirm?: () => void;
}

export const CharacterPreview: React.FC<CharacterPreviewProps> = ({
  character,
  avatarData,
  onBack,
  onConfirm,
}) => {
  const [autoRotate, setAutoRotate] = useState(true);
  const [cameraDistance, setCameraDistance] = useState(4.0);
  const [isWireframe, setIsWireframe] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);

  // Normalize character / avatar data
  const charName = character?.name || avatarData?.characterName || 'Siber Samuray';
  const hairStyle = character?.hairStyle || avatarData?.hairStyle || 'Cyberpunk Kırpık';
  const outfit = character?.outfit || avatarData?.clothing || 'Siber Samuray Zırhı';
  const skin = character?.skin || avatarData?.skinTone || 'Standart İnsan';
  const aura = character?.aura || avatarData?.aura || 'Electric Purple';
  const previewImg = character?.fullImage || character?.previewImage || avatarData?.avatarImg || '/images/characters/cyber-samurai-full.png';

  const normalizedAvatarData: UserAvatarData = avatarData || {
    skinTone: skin,
    hairStyle: hairStyle,
    hairColor: 'neon-cyan',
    eyes: 'cyber-hud',
    clothing: outfit,
    aura: aura,
    faceAccessory: 'none',
    voiceModel: 'cyberpunk_deep',
    avatarImg: previewImg,
    characterName: charName,
  };

  // Share Hologram: Capture canvas state as PNG base64 and trigger native share dialog
  const handleShareHologram = async () => {
    try {
      setIsSharing(true);

      const canvas = (document.querySelector('canvas[data-webgl-canvas="hologram-avatar"]') ||
        document.querySelector('canvas')) as HTMLCanvasElement | null;

      if (!canvas) {
        throw new Error('WebGL Canvas bulunamadı.');
      }

      const base64Data = canvas.toDataURL('image/png');

      // Convert Base64 string to File
      const byteCharacters = atob(base64Data.split(',')[1]);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/png' });
      const fileName = `${charName.toLowerCase().replace(/\s+/g, '-')}-hologram.png`;
      const file = new File([blob], fileName, { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `${charName} • 3D Hologram`,
          text: `Siberpunk evrenindeki 3D WebGL Hologramım! ⚡ Saç: ${hairStyle}, Aura: ${aura}`,
          files: [file],
        });
        setShareToast('⚡ Hologram başarıyla paylaşıldı!');
      } else if (navigator.share) {
        await navigator.share({
          title: `${charName} • 3D Hologram`,
          text: `Siberpunk evrenindeki 3D WebGL Hologramım! ⚡ Saç: ${hairStyle}, Aura: ${aura}`,
          url: window.location.href,
        });
        setShareToast('⚡ Hologram bağlantısı paylaşıldı!');
      } else {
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

  return (
    <div className="fixed inset-0 z-50 bg-[#09090e] flex flex-col text-white font-sans overflow-hidden select-none">
      {/* Background Cyber Atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center opacity-30 mix-blend-screen"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80')`,
        }}
      />

      {/* Header */}
      <header className="relative z-30 w-full px-4 sm:px-8 py-3.5 border-b border-gray-800/80 bg-gray-950/75 backdrop-blur-md flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-gray-900/80 border border-gray-700 hover:border-cyan-500 flex items-center justify-center text-gray-300 hover:text-white transition-all active:scale-95 cursor-pointer shadow-lg"
          title="Geri Dön"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="text-center">
          <h1 className="text-base sm:text-lg font-black tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-purple-300">
            NİHAİ OLARAK ONAYLA
          </h1>
          <p className="text-[10px] sm:text-xs text-gray-400 font-mono mt-0.5">
            360° Döndürmek için sürükleyin • Yakınlaştırmak için kaydırın
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-900/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono shadow-[0_0_15px_rgba(16,185,129,0.2)]">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-bold">⚡ HOLOGRAM V4.2 ONLINE</span>
        </div>
      </header>

      {/* Main Stage */}
      <main className="relative flex-1 w-full h-full overflow-hidden flex items-center justify-center">
        {shareToast && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-xl bg-[#0f121d]/95 border border-[#00f0ff]/50 text-white text-xs font-mono shadow-[0_0_20px_rgba(0,240,255,0.4)] backdrop-blur-md animate-in fade-in flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#00f0ff] animate-pulse" />
            <span>{shareToast}</span>
          </div>
        )}

        <div className="w-full h-full max-w-4xl max-h-[580px] flex items-center justify-center">
          <ThreeAvatarCanvas
            avatarData={normalizedAvatarData}
            characterName={charName}
            height="100%"
            className="w-full h-full"
            showControls={false}
            interactive={true}
            autoRotateDefault={autoRotate}
            cameraDistanceDefault={cameraDistance}
          />
        </div>

        {/* Right Vertical Control Panel */}
        <aside className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2.5 bg-gray-900/70 p-2 rounded-2xl border border-gray-800 backdrop-blur-md shadow-2xl">
          {/* Share Hologram Button */}
          <button
            onClick={handleShareHologram}
            disabled={isSharing}
            className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all active:scale-95 group relative cursor-pointer ${
              isSharing
                ? 'bg-pink-600/30 border-pink-500 text-white animate-pulse'
                : 'bg-gradient-to-br from-purple-600/30 to-pink-600/30 hover:from-purple-600/50 hover:to-pink-600/50 border-pink-500/50 text-pink-300 hover:text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]'
            }`}
            title="Hologramı Paylaş"
          >
            {isSharing ? (
              <span className="w-4 h-4 border-2 border-pink-400 border-t-transparent rounded-full animate-spin" />
            ) : (
              <Share2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
            )}
            <span className="absolute right-full mr-2.5 px-2 py-1 bg-gray-950/95 text-[10px] font-mono text-pink-300 rounded-md border border-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
              Hologramı Paylaş 📤
            </span>
          </button>

          <div className="w-full h-px bg-gray-800 my-0.5" />

          {/* Zoom In */}
          <button
            onClick={() => setCameraDistance((prev) => Math.max(2.2, prev - 0.5))}
            className="w-11 h-11 rounded-xl bg-gray-900/60 border border-gray-700 hover:border-cyan-500 flex items-center justify-center text-gray-200 hover:text-cyan-400 backdrop-blur transition-all active:scale-95 group relative cursor-pointer"
            title="Yakınlaştır"
          >
            <ZoomIn className="w-4 h-4" />
            <span className="absolute right-full mr-2.5 px-2 py-1 bg-gray-950/95 text-[10px] font-mono text-cyan-300 rounded-md border border-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
              Yakınlaştır
            </span>
          </button>

          {/* Zoom Out */}
          <button
            onClick={() => setCameraDistance((prev) => Math.min(6.5, prev + 0.5))}
            className="w-11 h-11 rounded-xl bg-gray-900/60 border border-gray-700 hover:border-cyan-500 flex items-center justify-center text-gray-200 hover:text-cyan-400 backdrop-blur transition-all active:scale-95 group relative cursor-pointer"
            title="Uzaklaştır"
          >
            <ZoomOut className="w-4 h-4" />
            <span className="absolute right-full mr-2.5 px-2 py-1 bg-gray-950/95 text-[10px] font-mono text-cyan-300 rounded-md border border-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
              Uzaklaştır
            </span>
          </button>

          {/* Auto Rotate Toggle */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all active:scale-95 group relative cursor-pointer ${
              autoRotate ? 'border-cyan-500 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'border-gray-700 hover:border-cyan-500 text-gray-300'
            }`}
            title="Oto-Döndür"
          >
            {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="absolute right-full mr-2.5 px-2 py-1 bg-gray-950/95 text-[10px] font-mono text-cyan-300 rounded-md border border-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
              {autoRotate ? 'Dönüşü Durdur' : 'Oto-Döndür'}
            </span>
          </button>

          {/* Reset Orbit */}
          <button
            onClick={() => setCameraDistance(4.0)}
            className="w-11 h-11 rounded-xl bg-gray-900/60 border border-gray-700 hover:border-cyan-500 flex items-center justify-center text-gray-200 hover:text-cyan-400 backdrop-blur transition-all active:scale-95 group relative cursor-pointer"
            title="Açıyı Sıfırla"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="absolute right-full mr-2.5 px-2 py-1 bg-gray-950/95 text-[10px] font-mono text-cyan-300 rounded-md border border-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
              Açıyı Sıfırla
            </span>
          </button>
        </aside>
      </main>

      {/* Footer */}
      <footer className="relative z-30 w-full bg-gray-950/90 border-t border-gray-800/90 px-4 sm:px-8 py-4 backdrop-blur-xl shadow-[0_-15px_40px_rgba(0,0,0,0.85)]">
        <div className="max-w-4xl mx-auto flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onConfirm}
              className="w-full sm:max-w-md py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:shadow-[0_0_40px_rgba(236,72,153,0.7)] transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Karakteri Nihai Olarak Onayla</span>
              <span className="text-lg">🚀</span>
            </button>

            <button
              onClick={onBack}
              className="w-full sm:w-auto py-4 px-6 rounded-2xl bg-gray-800/80 hover:bg-gray-700 border border-gray-600 hover:border-gray-400 text-gray-200 hover:text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
            >
              <span>Geri Dön & Düzenle</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 overflow-x-auto text-xs text-gray-300 pt-1 font-mono pb-1">
            <span className="px-3 py-1 rounded-full bg-gray-900/80 border border-gray-700 whitespace-nowrap">
              Saç: <strong className="text-cyan-400 font-semibold">{hairStyle}</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-gray-900/80 border border-gray-700 whitespace-nowrap">
              Cilt: <strong className="text-pink-400 font-semibold">{skin}</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-gray-900/80 border border-gray-700 whitespace-nowrap">
              Tema: <strong className="text-purple-400 font-semibold">{outfit}</strong>
            </span>
            <span className="px-3 py-1 rounded-full bg-gray-900/80 border border-gray-700 whitespace-nowrap">
              Aura: <strong className="text-amber-400 font-semibold">{aura}</strong>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
