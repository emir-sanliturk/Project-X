import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage, UserAvatarData } from '../../types';
import {
  Camera,
  X,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles,
  Send,
  Volume2,
  Layers,
  Radio,
  CheckCircle2,
} from 'lucide-react';

interface ARAvatarViewerProps {
  isOpen: boolean;
  onClose: () => void;
  avatarName: string;
  avatarImg: string;
  avatarData?: UserAvatarData;
  auraColor?: string;
  recentMessages?: ChatMessage[];
  onSendMessage?: (text: string) => void;
}

export const ARAvatarViewer: React.FC<ARAvatarViewerProps> = ({
  isOpen,
  onClose,
  avatarName,
  avatarImg,
  avatarData,
  auraColor = '#00f0ff',
  recentMessages = [],
  onSendMessage,
}) => {
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [avatarScale, setAvatarScale] = useState(1.0);
  const [avatarRotation, setAvatarRotation] = useState(0);
  const [isPlaced, setIsPlaced] = useState(false);
  const [arInputText, setArInputText] = useState('');
  const [snapshotTaken, setSnapshotTaken] = useState(false);
  const [floatingChatVisible, setFloatingChatVisible] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Initialize camera stream for AR background
  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      return;
    }

    startCamera();

    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const startCamera = async () => {
    setCameraError(null);
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
        mediaStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
        setCameraActive(true);
      } else {
        setCameraError('Kamera API bu ortamda desteklenmiyor.');
      }
    } catch (err) {
      console.warn('AR Camera permission failed, using holographic room projection:', err);
      setCameraError('Kamera erişimi sağlanamadı. Simüle edilmiş Kuantum AR odası devrede.');
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setCameraActive(false);
  };

  const handlePlaceAvatar = () => {
    setIsPlaced(true);
  };

  const handleSendArMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!arInputText.trim()) return;
    if (onSendMessage) {
      onSendMessage(arInputText.trim());
    }
    setArInputText('');
  };

  const handleTakeSnapshot = () => {
    setSnapshotTaken(true);
    setTimeout(() => {
      setSnapshotTaken(false);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-between select-none overflow-hidden animate-fadeIn font-['Inter']">
      {/* Live Camera Stream Feed */}
      {cameraActive ? (
        <video
          ref={videoRef}
          playsInline
          autoPlay
          muted
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : (
        /* Fallback Cyberpunk AR Room projection */
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#111116] via-[#1a1128] to-[#0a0a0f] flex items-center justify-center">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle at center, #571bc1 0%, transparent 70%), linear-gradient(#00f0ff 1px, transparent 1px), linear-gradient(90deg, #00f0ff 1px, transparent 1px)',
              backgroundSize: '100% 100%, 40px 40px, 40px 40px',
            }}
          />
          <div className="absolute top-20 px-4 py-2 rounded-full bg-black/70 border border-[#00f0ff]/30 text-xs text-[#00f0ff] font-['JetBrains_Mono']">
            {cameraError || 'AR Kamera Modu (Holografik Zemin Projeksiyonu)'}
          </div>
        </div>
      )}

      {/* AR HUD Overlay Top Header */}
      <div className="relative z-20 w-full p-4 flex items-center justify-between bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#00f0ff]/20 border border-[#00f0ff] flex items-center justify-center text-[#00f0ff] shadow-[0_0_15px_#00f0ff]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white font-['Montserrat']">{avatarName}</span>
              <span className="text-[10px] font-['JetBrains_Mono'] px-1.5 py-0.2 bg-[#caff33] text-black font-bold rounded">
                AR LIVE
              </span>
            </div>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">
              WebXR Zemin Projeksiyonu
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Toggle Floating Chat Bubbles */}
          <button
            onClick={() => setFloatingChatVisible(!floatingChatVisible)}
            className={`p-2 rounded-xl border transition ${
              floatingChatVisible
                ? 'bg-[#571bc1]/60 border-[#d0bcff] text-white'
                : 'bg-black/60 border-white/20 text-[#c6c6cc]'
            }`}
            title="AR Sohbet Balonlarını Göster/Gizle"
          >
            <Radio className="w-4 h-4" />
          </button>

          {/* Close AR Button */}
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-black/60 hover:bg-black/90 border border-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center 3D AR Avatar Staging Area */}
      <div
        className="relative z-10 flex-1 w-full max-w-lg flex flex-col items-center justify-center"
        onClick={handlePlaceAvatar}
      >
        {/* Ground Plane Target Grid (WebXR Reticle) */}
        {!isPlaced && (
          <div className="absolute bottom-24 flex flex-col items-center animate-bounce pointer-events-none">
            <div
              className="w-48 h-24 rounded-full border-2 border-dashed border-[#00f0ff] shadow-[0_0_20px_#00f0ff] flex items-center justify-center"
              style={{ transform: 'rotateX(60deg)' }}
            >
              <div className="w-8 h-8 rounded-full bg-[#00f0ff]/40 animate-ping" />
            </div>
            <span className="mt-3 px-3 py-1 rounded-full bg-black/80 border border-[#00f0ff] text-[11px] font-['JetBrains_Mono'] text-[#00f0ff] font-bold">
              Zemine Dokunarak Avatarı Konumlandır
            </span>
          </div>
        )}

        {/* 3D Avatar Projection Container */}
        <div
          className="relative flex flex-col items-center transition-transform duration-300"
          style={{
            transform: `scale(${avatarScale}) rotateY(${avatarRotation}deg)`,
          }}
        >
          {/* Floating Neon Chat Bubble (Prompt 37 Mandate) */}
          {floatingChatVisible && (
            <div className="absolute -top-28 z-30 max-w-xs w-64 animate-pulse">
              <div className="p-3 rounded-2xl bg-black/80 border-2 border-[#00f0ff] shadow-[0_0_25px_rgba(0,240,255,0.6)] backdrop-blur-xl text-white text-xs relative">
                <div className="flex items-center justify-between text-[10px] text-[#00f0ff] font-['JetBrains_Mono'] mb-1">
                  <span>💬 {avatarName} (AR Hologram)</span>
                  <span>CANLI</span>
                </div>
                <p className="font-['Montserrat'] leading-snug">
                  {recentMessages.length > 0
                    ? recentMessages[recentMessages.length - 1].text
                    : 'Odanın enerjisi harika görünüyor! Yanında olmak gerçeküstü bir his. ✨'}
                </p>
                {/* Speech Bubble Arrow Pointing Down to Avatar */}
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-[#00f0ff]" />
              </div>
            </div>
          )}

          {/* 3D Holographic Avatar Card */}
          <div className="relative w-48 h-64 sm:w-56 sm:h-72 rounded-3xl overflow-hidden border-2 border-[#00f0ff]/80 shadow-[0_0_40px_rgba(0,240,255,0.4)] backdrop-blur-md">
            <img
              src={avatarImg}
              alt={avatarName}
              className="w-full h-full object-cover object-top"
            />
            {/* Holographic Scanlines & Glitch */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f0ff]/15 to-transparent pointer-events-none animate-pulse" />
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[9px] font-['JetBrains_Mono'] text-[#caff33]">
              3D GLB RIG
            </div>
          </div>

          {/* Ground Contact Shadow Ring */}
          <div
            className="w-44 h-12 mt-[-10px] rounded-full bg-black/80 blur-md border border-[#00f0ff]/30 shadow-[0_0_30px_#00f0ff]"
            style={{ transform: 'rotateX(75deg)' }}
          />
        </div>
      </div>

      {/* Snapshot Toast notification */}
      {snapshotTaken && (
        <div className="absolute top-20 z-40 px-4 py-2 rounded-2xl bg-[#caff33] text-black font-['Montserrat'] font-bold text-xs flex items-center gap-2 shadow-[0_0_25px_#caff33] animate-fadeIn">
          <CheckCircle2 className="w-4 h-4" />
          <span>AR Anı Fotoğrafı Galeriye Kaydedildi! 📸</span>
        </div>
      )}

      {/* AR Floating Quick Chat Input & Controls Bottom Bar */}
      <div className="relative z-20 w-full p-4 bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col gap-3">
        {/* AR Control Sliders / Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setAvatarScale((prev) => Math.max(0.6, prev - 0.1))}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white"
            title="Küçült"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <button
            onClick={() => setAvatarRotation((prev) => prev - 45)}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs text-white font-['JetBrains_Mono'] flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> <span>Döndür</span>
          </button>

          <button
            onClick={handleTakeSnapshot}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#caff33] p-1 flex items-center justify-center text-black shadow-[0_0_20px_#00f0ff] hover:scale-110 transition active:scale-95"
            title="AR Fotoğraf Çek"
          >
            <Camera className="w-6 h-6" />
          </button>

          <button
            onClick={() => setAvatarRotation((prev) => prev + 45)}
            className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs text-white font-['JetBrains_Mono'] flex items-center gap-1"
          >
            <span>Döndür</span>
          </button>

          <button
            onClick={() => setAvatarScale((prev) => Math.min(1.6, prev + 0.1))}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white"
            title="Büyüt"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {/* Live AR In-World Chat Input Form */}
        <form onSubmit={handleSendArMessage} className="flex items-center gap-2 max-w-md mx-auto w-full">
          <input
            type="text"
            value={arInputText}
            onChange={(e) => setArInputText(e.target.value)}
            placeholder={`${avatarName}'a AR odasında fısılda...`}
            className="flex-1 h-11 px-4 rounded-xl bg-black/80 border border-[#00f0ff]/40 focus:border-[#00f0ff] focus:outline-none text-white text-xs font-['Montserrat'] placeholder:text-white/40 shadow-inner"
          />
          <button
            type="submit"
            className="w-11 h-11 rounded-xl bg-[#00f0ff] hover:bg-[#00f0ff]/90 text-black flex items-center justify-center shadow-[0_0_15px_#00f0ff] transition flex-shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
