import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, PartyRoom, PartyParticipant, PartyGift } from '../../types';
import { audioSynthesizer } from '../../services/audioSynthesizer';
import { firebaseAuth } from '../../services/firebase';
import { VoiceRoomManager } from '../../services/webrtcService';
import {
  Users,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Radio,
  Music,
  Gift,
  Flame,
  Heart,
  Disc,
  Send,
  ArrowLeft,
  Crown,
  Compass,
  Zap,
  Check,
} from 'lucide-react';

interface PartyRoomsViewProps {
  user: UserProfile;
  onBack: () => void;
  onOpenStore?: () => void;
}

const SEEDED_PARTY_ROOMS: PartyRoom[] = [
  {
    id: 'room_cyber_bar',
    title: 'Siberpunk Bar (Neon Oasis)',
    theme: 'cyberpunk_bar',
    themeName: 'Cyber Lounge & Synth Bar',
    description: 'Neon ışıkları altında synthwave dinleyip diğer avatarlarla sohbet edin.',
    bgGradient: 'from-[#1a0b2e] via-[#131314] to-[#0c1829]',
    bgPattern: 'radial-gradient(circle at 50% 50%, rgba(87,27,193,0.3) 0%, transparent 70%)',
    musicTrack: 'CyberPulse - Neon Oasis Mix (110 BPM)',
    musicBpm: 110,
    maxParticipants: 8,
    ambientColor: '#d0bcff',
    participants: [],
  },
  {
    id: 'room_orbital',
    title: 'Kozmik Uzay İstasyonu (Orbital Station)',
    theme: 'orbital_station',
    themeName: 'Zero-G Quantum Dome',
    description: 'Sıfır yerçekimi kuantum kubbesinde uzay lo-fi sesleri ve derin sohbetler.',
    bgGradient: 'from-[#050814] via-[#0b132b] to-[#1c2541]',
    bgPattern: 'radial-gradient(circle at 30% 30%, rgba(0,240,255,0.2) 0%, transparent 60%)',
    musicTrack: 'Stardust Echo - Zero Gravity (90 BPM)',
    musicBpm: 90,
    maxParticipants: 6,
    ambientColor: '#00f0ff',
    participants: [],
  },
  {
    id: 'room_lofi',
    title: 'Lo-Fi Siber Mabed (Cyber Sanctuary)',
    theme: 'lofi_sanctuary',
    themeName: 'Lo-Fi Study & Chill',
    description: 'Ders çalışanlar, kod yazanlar ve sakin sohbet arayanlar için yağmurlu siber oda.',
    bgGradient: 'from-[#141218] via-[#1d1b22] to-[#120e17]',
    bgPattern: 'radial-gradient(circle at 70% 70%, rgba(202,255,51,0.2) 0%, transparent 60%)',
    musicTrack: 'CyberRain - Lo-Fi Chill Hop (80 BPM)',
    musicBpm: 80,
    maxParticipants: 6,
    ambientColor: '#caff33',
    participants: [],
  },
];

const AVAILABLE_GIFTS: PartyGift[] = [
  { id: 'gift_cocktail', name: 'Neon Kokteyl', icon: '🍹', coinPrice: 25, animationType: 'cocktail', vfxColor: '#00f0ff' },
  { id: 'gift_flame', name: 'Siber Alev', icon: '🔥', coinPrice: 50, animationType: 'fire', vfxColor: '#ffaa00' },
  { id: 'gift_heart', name: 'Kuantum Kalp', icon: '💖', coinPrice: 75, animationType: 'heart', vfxColor: '#ff5e7e' },
  { id: 'gift_firework', name: 'Nebula Fişeği', icon: '🎆', coinPrice: 150, animationType: 'firework', vfxColor: '#d0bcff' },
  { id: 'gift_disk', name: 'Holo-DJ Disk', icon: '💿', coinPrice: 200, animationType: 'cyber_disk', vfxColor: '#caff33' },
];

export const PartyRoomsView: React.FC<PartyRoomsViewProps> = ({ user, onBack, onOpenStore }) => {
  const [activeRoom, setActiveRoom] = useState<PartyRoom | null>(null);
  const [userPos, setUserPos] = useState<{ x: number; y: number }>({ x: 50, y: 70 });
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);
  const [spatialRadarEnabled, setSpatialRadarEnabled] = useState(true);
  const [selectedGift, setSelectedGift] = useState<PartyGift | null>(null);
  const [activeGiftTarget, setActiveGiftTarget] = useState<PartyParticipant | null>(null);
  const [flyingVFX, setFlyingVFX] = useState<Array<{ id: string; emoji: string; startX: number; startY: number; targetX: number; targetY: number }>>([]);
  const [roomBanner, setRoomBanner] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const roomManagerRef = useRef<VoiceRoomManager | null>(null);

  // When joining a room, place current user avatar and initialize audio & WebRTC
  const handleJoinRoom = async (room: PartyRoom) => {
    setActiveRoom(room);
    setUserPos({ x: 50, y: 70 });
    audioSynthesizer.playSuccessChord();
    setRoomBanner(`🎉 "${room.title}" odasına bağlandınız! WebRTC & Konum bazlı ses aktif.`);
    setTimeout(() => setRoomBanner(null), 4000);

    // Initialize WebRTC Voice Room Manager
    try {
      const manager = new VoiceRoomManager(room.id, user.uid);
      roomManagerRef.current = manager;
      await manager.joinRoom((remoteUserId, stream) => {
        console.log(`[WebRTC] Uzak ses akışı alındı (${remoteUserId}):`, stream);
      });
    } catch (err) {
      console.warn('WebRTC ses odası başlatma hatası:', err);
    }
  };

  const handleLeaveRoom = () => {
    if (roomManagerRef.current) {
      roomManagerRef.current.leaveRoom();
      roomManagerRef.current = null;
    }
    setActiveRoom(null);
    setSelectedGift(null);
    setActiveGiftTarget(null);
  };

  const handleToggleMute = () => {
    if (roomManagerRef.current) {
      const mutedState = roomManagerRef.current.toggleMute();
      setIsMuted(mutedState);
    } else {
      setIsMuted((prev) => !prev);
    }
  };

  useEffect(() => {
    return () => {
      if (roomManagerRef.current) {
        roomManagerRef.current.leaveRoom();
        roomManagerRef.current = null;
      }
    };
  }, []);

  // Move current user avatar on stage click / drag
  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;

    const clampedX = Math.max(10, Math.min(90, Math.round(clickX)));
    const clampedY = Math.max(15, Math.min(85, Math.round(clickY)));

    setUserPos({ x: clampedX, y: clampedY });
    audioSynthesizer.playClickTone();
  };

  // Calculate Spatial Audio Proximity (Distance-Based Volume)
  const calculateSpatialVolume = (targetX: number, targetY: number): number => {
    const dx = userPos.x - targetX;
    const dy = userPos.y - targetY;
    const distance = Math.sqrt(dx * dx + dy * dy); // 0 to ~100

    if (!spatialRadarEnabled || isDeafened) return 0;
    // Max hearing radius = 55%. Closer = louder (up to 1.0)
    const maxRadius = 55;
    const rawVolume = Math.max(0, 1 - distance / maxRadius);
    return Math.round(rawVolume * 100) / 100;
  };

  // Send Virtual Gift
  const handleSendGift = (gift: PartyGift, target: PartyParticipant) => {
    if ((user.nebula_coins || 0) < gift.coinPrice) {
      setRoomBanner(`⚠️ Yetersiz Nebula Jetonu! (${gift.coinPrice} NC gerekli)`);
      setTimeout(() => setRoomBanner(null), 4000);
      return;
    }

    // Deduct coins
    firebaseAuth.deductCoins(gift.coinPrice);
    audioSynthesizer.playSuccessChord();

    // Trigger flying particle VFX
    const vfxId = `vfx_${Date.now()}`;
    setFlyingVFX((prev) => [
      ...prev,
      {
        id: vfxId,
        emoji: gift.icon,
        startX: userPos.x,
        startY: userPos.y,
        targetX: target.x,
        targetY: target.y,
      },
    ]);

    setRoomBanner(`✨ ${user.displayName}, ${target.displayName} kullanıcısına ${gift.name} ${gift.icon} gönderdi!`);
    setTimeout(() => setRoomBanner(null), 4500);

    setTimeout(() => {
      setFlyingVFX((prev) => prev.filter((v) => v.id !== vfxId));
    }, 1800);

    setSelectedGift(null);
    setActiveGiftTarget(null);
  };

  // --------------------------------------------------------------------------
  // 1. ROOM SELECTION LOBBY VIEW
  // --------------------------------------------------------------------------
  if (!activeRoom) {
    return (
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 py-6 pb-24 animate-fade-in font-['Inter']">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-[#c6c6cc] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <span className="text-[11px] font-['JetBrains_Mono'] tracking-widest text-[#00f0ff] uppercase font-bold flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                METAVERSE SPATIAL LOUNGE
              </span>
              <h2 className="text-2xl font-bold font-['Montserrat'] text-white">
                Sanal Sesli Etkinlik Odaları 🎙️
              </h2>
            </div>
          </div>

          {/* User Coin Balance */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#571bc1]/30 border border-[#d0bcff]/40 rounded-full shadow-[0_0_15px_rgba(208,188,255,0.3)]">
            <Sparkles className="w-3.5 h-3.5 text-[#ffaa00]" />
            <span className="text-xs font-['JetBrains_Mono'] font-bold text-white">
              {user.nebula_coins || 0} NC
            </span>
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-3xl bg-gradient-to-r from-[#571bc1]/20 via-[#1c1230] to-[#00f0ff]/10 border border-white/10 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#571bc1]/40 text-[#d0bcff] shadow-[0_0_20px_rgba(87,27,193,0.4)]">
              <Volume2 className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-['Montserrat']">
                3D Konum Bazlı Ses (Spatial Audio)
              </h4>
              <p className="text-xs text-[#c6c6cc] mt-0.5 max-w-md">
                Odaya katıldığınızda avatarınızı sürükleyerek diğer kullanıcılara yaklaşın. Yaklaştıkça ses seviyesi artar, uzaklaştıkça fısıltıya dönüşür.
              </p>
            </div>
          </div>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {SEEDED_PARTY_ROOMS.map((room) => {
            const count = room.participants.length + 1; // including bots + user potential
            return (
              <div
                key={room.id}
                className="group relative flex flex-col justify-between p-5 rounded-3xl bg-[#1c1b1c]/80 border border-white/10 hover:border-[#d0bcff]/60 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(87,27,193,0.3)] overflow-hidden"
              >
                {/* Background Ambient Glow */}
                <div
                  className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
                  style={{ background: room.bgPattern }}
                />

                <div>
                  {/* Top Status */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-['JetBrains_Mono'] font-bold bg-[#caff33]/15 text-[#caff33] border border-[#caff33]/30 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#caff33] animate-ping" />
                      CANLI YAYIN
                    </span>
                    <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc] flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-[#d0bcff]" />
                      {count} / {room.maxParticipants}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-['Montserrat'] text-white group-hover:text-[#d0bcff] transition-colors mb-1">
                    {room.title}
                  </h3>
                  <p className="text-xs text-[#c6c6cc] line-clamp-2 mb-4">
                    {room.description}
                  </p>

                  {/* Active DJ / Music Track */}
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-black/40 border border-white/5 mb-4">
                    <Music className="w-3.5 h-3.5 text-[#ffaa00] shrink-0 animate-bounce" />
                    <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff] truncate">
                      {room.musicTrack}
                    </span>
                  </div>

                  {/* Active Avatars Preview */}
                  <div className="flex items-center gap-1.5 mb-6">
                    {room.participants.map((p) => (
                      <img
                        key={p.uid}
                        src={p.avatarImg}
                        alt={p.displayName}
                        className="w-8 h-8 rounded-full border-2 border-[#571bc1] object-cover shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                    <div className="w-8 h-8 rounded-full border border-dashed border-white/20 flex items-center justify-center text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">
                      +Sen
                    </div>
                  </div>
                </div>

                {/* Join Button */}
                <button
                  onClick={() => handleJoinRoom(room)}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#571bc1] to-[#d0bcff] hover:opacity-95 text-black font-['Montserrat'] font-bold text-xs shadow-[0_0_20px_rgba(208,188,255,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Users className="w-4 h-4" />
                  Odaya Katıl (Spatial Ses)
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // 2. ACTIVE VIRTUAL ROOM STAGE (Spatial Audio & Avatar Movement)
  // --------------------------------------------------------------------------
  return (
    <div className="flex-1 flex flex-col w-full h-[calc(100vh-4rem)] max-w-5xl mx-auto px-2 md:px-4 py-2 select-none font-['Inter'] relative animate-fade-in overflow-hidden">
      {/* Top Navigation & Status Bar */}
      <header className="flex items-center justify-between p-3 rounded-2xl bg-[#131314]/90 border border-white/10 backdrop-blur-xl mb-2 shadow-lg z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={handleLeaveRoom}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-[#c6c6cc] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h3 className="text-sm font-bold font-['Montserrat'] text-white flex items-center gap-2">
              {activeRoom.title}
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </h3>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff] flex items-center gap-1">
              <Music className="w-3 h-3 text-[#ffaa00]" />
              {activeRoom.musicTrack}
            </span>
          </div>
        </div>

        {/* Room Controls: Radar, Mute, Volume */}
        <div className="flex items-center gap-2">
          {/* Spatial Radar Toggle */}
          <button
            onClick={() => setSpatialRadarEnabled(!spatialRadarEnabled)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-['JetBrains_Mono'] font-bold border transition-all flex items-center gap-1.5 ${
              spatialRadarEnabled
                ? 'bg-[#00f0ff]/20 border-[#00f0ff]/50 text-[#00f0ff] shadow-[0_0_12px_rgba(0,240,255,0.3)]'
                : 'bg-white/5 border-white/10 text-[#c6c6cc]/60'
            }`}
          >
            <Compass className="w-3 h-3" />
            {spatialRadarEnabled ? 'Radar Açık' : 'Radar Kapalı'}
          </button>

          {/* Voice Mute Button */}
          <button
            onClick={handleToggleMute}
            className={`p-2 rounded-full border transition-all ${
              isMuted
                ? 'bg-red-500/20 border-red-500 text-red-400'
                : 'bg-[#571bc1]/30 border-[#d0bcff]/40 text-white shadow-[0_0_10px_rgba(208,188,255,0.3)]'
            }`}
            title={isMuted ? 'Mikrofonu Aç' : 'Mikrofonu Kapat'}
          >
            {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          {/* Deafen Sound */}
          <button
            onClick={() => setIsDeafened(!isDeafened)}
            className={`p-2 rounded-full border transition-all ${
              isDeafened
                ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                : 'bg-white/5 border-white/10 text-[#c6c6cc]'
            }`}
            title={isDeafened ? 'Sesi Aç' : 'Oda Sesini Kıs'}
          >
            {isDeafened ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* In-Room Notification Toast */}
      {roomBanner && (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-40 bg-[#571bc1]/90 border border-[#d0bcff] rounded-2xl px-4 py-2 text-xs font-['JetBrains_Mono'] text-white shadow-[0_0_25px_rgba(87,27,193,0.6)] animate-bounce">
          {roomBanner}
        </div>
      )}

      {/* Main 2D/3D Interactive Stage Canvas */}
      <div
        ref={stageRef}
        onClick={handleStageClick}
        className={`relative flex-1 rounded-3xl border border-white/15 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] cursor-crosshair bg-gradient-to-b ${activeRoom.bgGradient}`}
        style={{ backgroundImage: activeRoom.bgPattern }}
      >
        {/* Floor Grid Hologram Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

        {/* Stage Center Ambient Light Ring */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-white/10 pointer-events-none animate-[pulse_4s_ease-in-out_infinite]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-dashed border-white/5 pointer-events-none" />

        {/* DJ Booth / Virtual Stage Center */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 p-3 rounded-2xl bg-black/60 border border-[#ffaa00]/40 backdrop-blur-md flex items-center gap-2.5 shadow-[0_0_20px_rgba(255,170,0,0.2)] pointer-events-none">
          <Disc className="w-5 h-5 text-[#ffaa00] animate-spin" />
          <div>
            <span className="text-[9px] font-['JetBrains_Mono'] text-[#ffaa00] font-bold block">
              CANLI YAYIN KABİNİ
            </span>
            <span className="text-xs font-bold text-white font-['Montserrat']">
              {activeRoom.themeName}
            </span>
          </div>
        </div>

        {/* Other Avatars in Room */}
        {activeRoom.participants.map((p) => {
          const spatialVol = calculateSpatialVolume(p.x, p.y);
          const isNearby = spatialVol > 0.65;

          return (
            <div
              key={p.uid}
              onClick={(e) => {
                e.stopPropagation();
                setActiveGiftTarget(p);
              }}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer group transition-all duration-300"
            >
              {/* Spatial Audio Soundwave Ring when speaking */}
              {p.isSpeaking && (
                <div
                  className="absolute -inset-3 rounded-full border-2 border-[#00f0ff] animate-ping pointer-events-none"
                  style={{ opacity: Math.max(0.3, spatialVol) }}
                />
              )}

              {/* Proximity Glow Circle */}
              {isNearby && (
                <div className="absolute -inset-4 rounded-full bg-[#caff33]/15 blur-sm pointer-events-none animate-pulse" />
              )}

              {/* Avatar Head / Body */}
              <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full p-[2px] bg-gradient-to-tr from-[#571bc1] via-[#d0bcff] to-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.3)] group-hover:scale-110 transition-transform">
                <img
                  src={p.avatarImg}
                  alt={p.displayName}
                  className="w-full h-full rounded-full object-cover bg-black"
                  referrerPolicy="no-referrer"
                />
                {p.isVip && (
                  <div className="absolute -top-1 -right-1 p-1 bg-[#ffaa00] rounded-full text-black shadow-sm">
                    <Crown className="w-2.5 h-2.5" />
                  </div>
                )}
                {p.isSpeaking && (
                  <div className="absolute -bottom-1 -right-1 p-1 bg-[#caff33] rounded-full text-black shadow-sm animate-bounce">
                    <Volume2 className="w-2.5 h-2.5" />
                  </div>
                )}
              </div>

              {/* Tag & Spatial Volume Tag */}
              <div className="mt-1 flex flex-col items-center bg-black/70 px-2 py-0.5 rounded-full border border-white/10 backdrop-blur-md">
                <span className="text-[10px] font-['JetBrains_Mono'] font-bold text-white truncate max-w-[80px]">
                  {p.displayName}
                </span>
                <span className="text-[8px] font-['JetBrains_Mono'] text-[#caff33]">
                  Ses: %{Math.round(spatialVol * 100)}
                </span>
              </div>

              {/* Quick Send Gift Indicator on hover */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveGiftTarget(p);
                }}
                className="mt-1 opacity-0 group-hover:opacity-100 px-2 py-0.5 rounded-full bg-[#ffaa00] text-black text-[8px] font-bold font-['JetBrains_Mono'] transition-opacity shadow-md flex items-center gap-0.5"
              >
                <Gift className="w-2.5 h-2.5" />
                Hediye At
              </button>
            </div>
          );
        })}

        {/* Current User Drag / Click Placement Avatar */}
        <div
          style={{ left: `${userPos.x}%`, top: `${userPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-300 z-30 pointer-events-none"
        >
          {/* User Proximity Radar Range Circle */}
          {spatialRadarEnabled && (
            <div className="absolute -inset-16 rounded-full border border-[#d0bcff]/30 bg-[#571bc1]/10 pointer-events-none animate-pulse" />
          )}

          <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full p-[2.5px] bg-gradient-to-tr from-[#ffaa00] via-[#ff5e7e] to-[#571bc1] shadow-[0_0_25px_rgba(255,170,0,0.5)]">
            <img
              src={user.photoURL}
              alt={user.displayName}
              className="w-full h-full rounded-full object-cover bg-black"
              referrerPolicy="no-referrer"
            />
            {!isMuted && (
              <div className="absolute -bottom-1 -right-1 p-1 bg-emerald-400 rounded-full text-black">
                <Mic className="w-2.5 h-2.5" />
              </div>
            )}
          </div>

          <div className="mt-1 flex items-center gap-1 bg-[#571bc1]/80 px-2.5 py-0.5 rounded-full border border-[#d0bcff]/40 shadow-sm">
            <span className="text-[10px] font-['JetBrains_Mono'] font-bold text-white">
              {user.displayName} (Sen)
            </span>
          </div>
        </div>

        {/* Flying Animated Gift Particle VFX */}
        {flyingVFX.map((vfx) => (
          <div
            key={vfx.id}
            style={{
              left: `${vfx.targetX}%`,
              top: `${vfx.targetY}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-40 text-4xl animate-bounce pointer-events-none filter drop-shadow-[0_0_20px_#ffaa00]"
          >
            {vfx.emoji}
          </div>
        ))}
      </div>

      {/* Bottom Gift Throwing & Room Interaction Bar */}
      <footer className="mt-2 p-3 rounded-2xl bg-[#131314]/90 border border-white/10 backdrop-blur-xl flex items-center justify-between gap-2 shadow-lg z-20">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          <span className="text-[10px] font-['JetBrains_Mono'] text-[#ffaa00] font-bold flex items-center gap-1 shrink-0">
            <Gift className="w-3.5 h-3.5" />
            HEDİYELER:
          </span>
          {AVAILABLE_GIFTS.map((g) => (
            <button
              key={g.id}
              onClick={() => {
                setSelectedGift(g);
                // default to first participant if none selected
                if (!activeGiftTarget && activeRoom.participants.length > 0) {
                  setActiveGiftTarget(activeRoom.participants[0]);
                }
              }}
              className={`px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-['JetBrains_Mono'] transition-all shrink-0 ${
                selectedGift?.id === g.id
                  ? 'bg-[#ffaa00]/20 border-[#ffaa00] text-[#ffaa00] shadow-[0_0_12px_rgba(255,170,0,0.3)]'
                  : 'bg-white/5 border-white/10 text-white hover:border-white/25'
              }`}
            >
              <span className="text-sm">{g.icon}</span>
              <span className="font-bold">{g.coinPrice} NC</span>
            </button>
          ))}
        </div>

        {/* Quick Send Gift Action Button */}
        {selectedGift && activeGiftTarget && (
          <button
            onClick={() => handleSendGift(selectedGift, activeGiftTarget)}
            className="px-4 py-2 bg-gradient-to-r from-[#ffaa00] to-[#ff5e7e] text-black font-['Montserrat'] font-bold text-xs rounded-xl shadow-[0_0_20px_rgba(255,170,0,0.4)] flex items-center gap-1.5 shrink-0 active:scale-95 transition-all"
          >
            <span>{selectedGift.icon} Gönder ({activeGiftTarget.displayName})</span>
            <Send className="w-3 h-3 text-black" />
          </button>
        )}
      </footer>
    </div>
  );
};
