import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, UserAvatarData } from '../../types';
import { firebaseAuth } from '../../services/firebase';
import {
  ANIME_HAIRSTYLES,
  ANIME_EYES,
  ANIME_OUTFITS,
  ANIME_ACCESSORIES,
  ANIME_AURAS,
  ANIME_SKINS,
  ANIME_TATTOOS,
  ANIME_ARCHETYPES,
  ANIME_VOICE_MODULES,
  AnimeAvatarOption,
} from '../../data/animeCharacterData';
import { AnimeAvatarDisplay } from './AnimeAvatarDisplay';
import { ThreeAvatarCanvas } from './ThreeAvatarCanvas';
import { CharacterInspectionModal } from './CharacterInspectionModal';
import {
  Sparkles,
  Rocket,
  Check,
  Zap,
  Shield,
  Eye,
  Scissors,
  Flame,
  Shirt,
  Volume2,
  Play,
  RotateCw,
  Layers,
  Wand2,
  Share2,
  Sliders,
  Radio,
  Cpu,
  Feather,
  Terminal,
  Activity,
  Smile,
} from 'lucide-react';

interface AvatarCreatorViewProps {
  user: UserProfile;
  onAvatarConfirmed: () => void;
}

export const AvatarCreatorView: React.FC<AvatarCreatorViewProps> = ({
  user,
  onAvatarConfirmed,
}) => {
  // 4 Main Tabs as requested
  const [activeTab, setActiveTab] = useState<'appearance' | 'style' | 'character' | 'vfx'>('appearance');
  
  // Sub-category filters inside tabs
  const [appearanceSubTab, setAppearanceSubTab] = useState<'hair' | 'eyes' | 'skin' | 'tattoo'>('hair');
  const [styleSubTab, setStyleSubTab] = useState<'outfit' | 'mask' | 'backgear'>('outfit');
  const [vfxSubTab, setVfxSubTab] = useState<'aura' | 'colors' | 'controls'>('aura');

  // Gender selection: Dynamic filtering and character swap
  const [gender, setGender] = useState<'male' | 'female' | 'unisex'>('male');
  
  // View mode: Anime 2D HD vs. 3D Hologram
  const [viewMode, setViewMode] = useState<'anime' | '3d'>('anime');
  
  // Customization state
  const [avatarData, setAvatarData] = useState<UserAvatarData>({
    hairStyle: ANIME_HAIRSTYLES[0].id,
    hairColor: 'neon-cyan',
    eyes: ANIME_EYES[0].id,
    clothing: ANIME_OUTFITS[0].id,
    faceAccessory: ANIME_ACCESSORIES[0].id,
    aura: ANIME_AURAS[0].id,
    chatBubble: 'hologram',
    voiceModel: 'cyberpunk_deep',
    ...(user.avatar_data || {}),
  });

  const [characterName, setCharacterName] = useState<string>(user.displayName || 'Kusanagi_X');
  const [selectedArchetype, setSelectedArchetype] = useState<string>(user.title || 'Cyber Samurai');
  const [selectedTags, setSelectedTags] = useState<string[]>(user.aura_tags || ['Gaming', 'Cyberpunk', 'Mecha Pilot']);
  const [auraColor, setAuraColor] = useState<string>('#00f0ff');
  const [auraSpeed, setAuraSpeed] = useState<number>(1.2);
  const [auraDensity, setAuraDensity] = useState<number>(85);
  const [isSaving, setIsSaving] = useState(false);
  const [isInspectionModalOpen, setIsInspectionModalOpen] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Audio Context Ref for Sci-Fi Voice Testing
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Dynamic Options Filtered by Gender
  const filteredHairstyles = ANIME_HAIRSTYLES.filter((h) => gender === 'unisex' || h.gender === gender || h.gender === 'unisex');
  const filteredOutfits = ANIME_OUTFITS.filter((o) => gender === 'unisex' || o.gender === gender || o.gender === 'unisex');

  // Current active selections
  const currentHair = ANIME_HAIRSTYLES.find((h) => h.id === avatarData.hairStyle) || ANIME_HAIRSTYLES[0];
  const currentEye = ANIME_EYES.find((e) => e.id === avatarData.eyes) || ANIME_EYES[0];
  const currentOutfit = ANIME_OUTFITS.find((o) => o.id === avatarData.clothing) || ANIME_OUTFITS[0];
  const currentAccessory = ANIME_ACCESSORIES.find((a) => a.id === avatarData.faceAccessory) || ANIME_ACCESSORIES[0];
  const currentAura = ANIME_AURAS.find((a) => a.id === avatarData.aura) || ANIME_AURAS[0];
  const currentClass = ANIME_ARCHETYPES.find((c) => c.name === selectedArchetype) || ANIME_ARCHETYPES[0];

  // Dynamic Calculated Stats based on choices
  const baseStats = currentOutfit.stats || { attack: 85, defense: 80, speed: 85, tech: 88 };
  const classStats = currentClass.stats || { attack: 90, defense: 85, speed: 85, tech: 85 };

  const finalStats = {
    attack: Math.min(100, Math.round((baseStats.attack + classStats.attack) / 2)),
    defense: Math.min(100, Math.round((baseStats.defense + classStats.defense) / 2)),
    speed: Math.min(100, Math.round((baseStats.speed + classStats.speed) / 2)),
    tech: Math.min(100, Math.round((baseStats.tech + classStats.tech) / 2)),
  };

  // Gender Change Handler
  const handleGenderChange = (newGender: 'male' | 'female' | 'unisex') => {
    setGender(newGender);
    
    // Auto-select first matching hairstyle & outfit for fluid responsiveness
    const matchingHair = ANIME_HAIRSTYLES.find((h) => newGender === 'unisex' || h.gender === newGender || h.gender === 'unisex');
    const matchingOutfit = ANIME_OUTFITS.find((o) => newGender === 'unisex' || o.gender === newGender || o.gender === 'unisex');
    
    setAvatarData((prev) => ({
      ...prev,
      hairStyle: matchingHair ? matchingHair.id : prev.hairStyle,
      clothing: matchingOutfit ? matchingOutfit.id : prev.clothing,
    }));
  };

  // Sci-Fi Voice Synthesizer Sound Generator
  const playVoicePreview = (voiceId: string) => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      setIsPlayingAudio(true);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      let freq = 220;
      let type: OscillatorType = 'sawtooth';

      if (voiceId === 'cyberpunk_deep') {
        freq = 110;
        type = 'sawtooth';
      } else if (voiceId === 'synthwave_siren') {
        freq = 440;
        type = 'sine';
      } else if (voiceId === 'anime_chibi') {
        freq = 660;
        type = 'triangle';
      } else if (voiceId === 'glitch_android') {
        freq = 180;
        type = 'square';
      }

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + 0.3);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.8, ctx.currentTime + 0.6);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2000, ctx.currentTime);
      filter.Q.setValueAtTime(5, ctx.currentTime);

      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.8);

      setTimeout(() => setIsPlayingAudio(false), 800);
    } catch (e) {
      console.warn('Audio not supported in this environment', e);
      setIsPlayingAudio(false);
    }
  };

  // Randomizer / AI Preset Generator
  const handleRandomize = () => {
    const randomGender: 'male' | 'female' = Math.random() > 0.5 ? 'male' : 'female';
    const hairs = ANIME_HAIRSTYLES.filter((h) => h.gender === randomGender || h.gender === 'unisex');
    const outfits = ANIME_OUTFITS.filter((o) => o.gender === randomGender || o.gender === 'unisex');

    const randomHair = hairs[Math.floor(Math.random() * hairs.length)];
    const randomEye = ANIME_EYES[Math.floor(Math.random() * ANIME_EYES.length)];
    const randomOutfit = outfits[Math.floor(Math.random() * outfits.length)];
    const randomAcc = ANIME_ACCESSORIES[Math.floor(Math.random() * ANIME_ACCESSORIES.length)];
    const randomAura = ANIME_AURAS[Math.floor(Math.random() * ANIME_AURAS.length)];
    const randomClass = ANIME_ARCHETYPES[Math.floor(Math.random() * ANIME_ARCHETYPES.length)];

    setGender(randomGender);
    setSelectedArchetype(randomClass.name);
    setAuraColor(randomAura.color || '#00f0ff');
    setAvatarData({
      ...avatarData,
      hairStyle: randomHair.id,
      eyes: randomEye.id,
      clothing: randomOutfit.id,
      faceAccessory: randomAcc.id,
      aura: randomAura.id,
    });
  };

  // Final Confirmation & Firestore Save
  const handleSaveAndConfirm = async () => {
    setIsSaving(true);
    firebaseAuth.updateAvatarData({
      ...avatarData,
      auraColor,
    });
    firebaseAuth.updateAuraTags(selectedTags);
    firebaseAuth.updateUserProfile({
      displayName: characterName,
      title: selectedArchetype,
    });

    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSaving(false);
    onAvatarConfirmed();
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      if (selectedTags.length > 1) setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      if (selectedTags.length < 5) setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#070811] text-white flex flex-col font-['Inter'] overflow-x-hidden select-none pb-12">
      {/* Background Cyberpunk Ambient Glows & Tech Grid */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#9d4edd]/15 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#00f0ff]/15 blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#1f2438_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
      </div>

      {/* Top Header Command Bar */}
      <header className="relative z-20 w-full border-b border-[#00f0ff]/20 bg-[#0c0f1c]/90 backdrop-blur-xl px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#9d4edd] to-[#00f0ff] p-0.5 shadow-[0_0_15px_#00f0ff]">
            <div className="w-full h-full bg-[#090b14] rounded-[7px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#00f0ff]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-extrabold font-['JetBrains_Mono'] tracking-wider bg-gradient-to-r from-white via-[#d0bcff] to-[#00f0ff] bg-clip-text text-transparent">
                PROJECT X // CHARACTER CREATOR
              </h1>
              <span className="px-1.5 py-0.5 text-[10px] font-['JetBrains_Mono'] font-bold rounded bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/40">
                V5.4
              </span>
            </div>
            <p className="text-[11px] text-white/50 font-mono">SİBERNETİK ANİME AVATAR SENKRONİZASYONU</p>
          </div>
        </div>

        {/* Gender Switcher & Randomizer */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Gender Buttons */}
          <div className="flex bg-[#121629] p-1 rounded-xl border border-white/10 shadow-inner">
            <button
              onClick={() => handleGenderChange('male')}
              className={`px-3 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] font-bold transition-all flex items-center gap-1.5 ${
                gender === 'male'
                  ? 'bg-gradient-to-r from-[#00f0ff] to-[#00a8ff] text-black shadow-[0_0_12px_#00f0ff]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <span>♂</span> Erkek
            </button>
            <button
              onClick={() => handleGenderChange('female')}
              className={`px-3 py-1.5 rounded-lg text-xs font-['JetBrains_Mono'] font-bold transition-all flex items-center gap-1.5 ${
                gender === 'female'
                  ? 'bg-gradient-to-r from-[#ff006e] to-[#ff5e7e] text-white shadow-[0_0_12px_#ff006e]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <span>♀</span> Kadın
            </button>
          </div>

          {/* Randomizer Button */}
          <button
            onClick={handleRandomize}
            className="px-3 py-2 rounded-xl bg-[#161a30] hover:bg-[#202544] border border-[#9d4edd]/40 text-[#d0bcff] hover:text-white transition-all text-xs font-bold flex items-center gap-1.5 shadow-[0_0_10px_rgba(157,78,221,0.2)] active:scale-95"
            title="Rastgele Karakter Üret"
          >
            <Wand2 className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span className="hidden sm:inline">Rastgele</span>
          </button>

          {/* Confirm Button */}
          <button
            onClick={handleSaveAndConfirm}
            disabled={isSaving}
            className="px-4 sm:px-5 py-2 rounded-xl bg-gradient-to-r from-[#00f0ff] via-[#9d4edd] to-[#ff006e] hover:brightness-110 text-black font-extrabold text-xs sm:text-sm font-['JetBrains_Mono'] tracking-wide flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] active:scale-95 transition-all"
          >
            {isSaving ? (
              <RotateCw className="w-4 h-4 animate-spin text-black" />
            ) : (
              <Rocket className="w-4 h-4 text-black" />
            )}
            <span>DOĞRULA & KATIL</span>
          </button>
        </div>
      </header>

      {/* Main Two-Column Layout (Sol: Devasa Hologram Preview, Sağ: 4 Sekmeli Panel) */}
      <main className="relative z-10 w-full flex-1 max-w-[1600px] mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* ========================================================= */}
        {/* SOL PANEL: DEVASA HOLOGRAM PREVIEW ALANI (ASLA BOŞ KALMAZ) */}
        {/* ========================================================= */}
        <section className="lg:col-span-5 xl:col-span-5 flex flex-col gap-4 lg:sticky lg:top-20">
          <div className="relative w-full rounded-2xl bg-gradient-to-b from-[#101426]/95 via-[#0a0d1a]/95 to-[#060812]/95 border border-[#00f0ff]/30 p-4 sm:p-5 shadow-[0_0_40px_rgba(0,240,255,0.15)] overflow-hidden backdrop-blur-2xl">
            
            {/* Top Hologram Status HUD */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-ping" />
                <span className="text-xs font-['JetBrains_Mono'] font-bold text-[#00f0ff] tracking-wider">
                  ⚡ HOLOGRAM ENGINE V5.2 // ACTIVE
                </span>
              </div>

              {/* 2D Anime vs 3D View Switcher */}
              <div className="flex bg-[#070913] p-0.5 rounded-lg border border-white/10">
                <button
                  onClick={() => setViewMode('anime')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-['JetBrains_Mono'] font-bold transition-all flex items-center gap-1 ${
                    viewMode === 'anime' ? 'bg-[#00f0ff] text-black shadow-[0_0_8px_#00f0ff]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>ANIME HD</span>
                </button>
                <button
                  onClick={() => setViewMode('3d')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-['JetBrains_Mono'] font-bold transition-all flex items-center gap-1 ${
                    viewMode === '3d' ? 'bg-[#9d4edd] text-white shadow-[0_0_8px_#9d4edd]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Layers className="w-3 h-3" />
                  <span>3D MATRIX</span>
                </button>
              </div>
            </div>

            {/* Central Hologram Stage Canvas Area */}
            <div className="relative w-full aspect-[4/5] max-h-[520px] rounded-xl bg-[#060812] border border-[#d0bcff]/20 flex items-center justify-center overflow-hidden group shadow-[inset_0_0_50px_rgba(0,240,255,0.1)]">
              
              {/* Sci-Fi Hologram Grid & Radial Floor */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#00f0ff10_1px,transparent_1px),linear-gradient(to_bottom,#00f0ff10_1px,transparent_1px)] bg-[size:28px_28px] opacity-40 pointer-events-none" />
              
              {/* Orbiting Neon Aura Ring Effect (Animated) */}
              <div
                className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-[#00f0ff]/40 pointer-events-none animate-[spin_14s_linear_infinite]"
                style={{ boxShadow: `0 0 35px ${currentAura.glow || '#00f0ff'}` }}
              />
              <div className="absolute w-[95%] h-[95%] rounded-full border border-[#9d4edd]/30 pointer-events-none animate-[spin_20s_linear_infinite_reverse]" />

              {/* View Render (2D Anime Compositor vs 3D WebGL) */}
              {viewMode === 'anime' ? (
                <AnimeAvatarDisplay
                  avatarData={{ ...avatarData, auraColor }}
                  gender={gender}
                  archetype={selectedArchetype}
                  className="w-full h-full z-10 transition-transform duration-300 group-hover:scale-[1.02]"
                  animateAura={true}
                />
              ) : (
                <div className="w-full h-full z-10">
                  <ThreeAvatarCanvas
                    avatarData={{ ...avatarData, auraColor }}
                    characterName={selectedArchetype}
                    auraColorOverride={auraColor}
                    height="100%"
                    className="w-full h-full"
                    showControls={false}
                    interactive={true}
                    autoRotateDefault={true}
                  />
                </div>
              )}

              {/* Floating Archetype Badge Overlay */}
              <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg bg-[#0a0e1c]/80 backdrop-blur-md border border-[#00f0ff]/40 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#00f0ff]" />
                <span className="text-xs font-bold font-['JetBrains_Mono'] text-white">{selectedArchetype}</span>
              </div>

              {/* Bottom Hologram HUD Data Bar */}
              <div className="absolute inset-x-3 bottom-3 z-20 p-2.5 rounded-xl bg-[#090c1a]/90 backdrop-blur-md border border-white/10 flex items-center justify-between text-[11px] font-mono">
                <div className="flex items-center gap-1.5 text-white/80">
                  <Activity className="w-3.5 h-3.5 text-[#39ff14]" />
                  <span>KUANTUM SENKRON: %99.8</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#00f0ff] font-bold">{currentHair.name}</span>
                </div>
              </div>
            </div>

            {/* Character Stats & Attribute Radar Bars */}
            <div className="mt-4 p-3 rounded-xl bg-[#090b16] border border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-lg bg-[#111628]/60 border border-[#ff006e]/20">
                <div className="text-[10px] text-white/50 font-mono">SİBER GÜÇ</div>
                <div className="text-sm font-bold font-['JetBrains_Mono'] text-[#ff006e]">{finalStats.attack} / 100</div>
                <div className="w-full bg-white/10 h-1 rounded-full mt-1 overflow-hidden">
                  <div className="bg-[#ff006e] h-full rounded-full transition-all duration-500" style={{ width: `${finalStats.attack}%` }} />
                </div>
              </div>

              <div className="p-2 rounded-lg bg-[#111628]/60 border border-[#00f0ff]/20">
                <div className="text-[10px] text-white/50 font-mono">KALKAN</div>
                <div className="text-sm font-bold font-['JetBrains_Mono'] text-[#00f0ff]">{finalStats.defense} / 100</div>
                <div className="w-full bg-white/10 h-1 rounded-full mt-1 overflow-hidden">
                  <div className="bg-[#00f0ff] h-full rounded-full transition-all duration-500" style={{ width: `${finalStats.defense}%` }} />
                </div>
              </div>

              <div className="p-2 rounded-lg bg-[#111628]/60 border border-[#ffd700]/20">
                <div className="text-[10px] text-white/50 font-mono">ÇEVİKLİK</div>
                <div className="text-sm font-bold font-['JetBrains_Mono'] text-[#ffd700]">{finalStats.speed} / 100</div>
                <div className="w-full bg-white/10 h-1 rounded-full mt-1 overflow-hidden">
                  <div className="bg-[#ffd700] h-full rounded-full transition-all duration-500" style={{ width: `${finalStats.speed}%` }} />
                </div>
              </div>

              <div className="p-2 rounded-lg bg-[#111628]/60 border border-[#39ff14]/20">
                <div className="text-[10px] text-white/50 font-mono">TEKNO-ZEKA</div>
                <div className="text-sm font-bold font-['JetBrains_Mono'] text-[#39ff14]">{finalStats.tech} / 100</div>
                <div className="w-full bg-white/10 h-1 rounded-full mt-1 overflow-hidden">
                  <div className="bg-[#39ff14] h-full rounded-full transition-all duration-500" style={{ width: `${finalStats.tech}%` }} />
                </div>
              </div>
            </div>

            {/* Inspect / Share Action */}
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => setIsInspectionModalOpen(true)}
                className="flex-1 py-2.5 rounded-xl bg-[#14182e] hover:bg-[#1d2344] border border-[#00f0ff]/40 text-[#00f0ff] hover:text-white font-bold text-xs font-['JetBrains_Mono'] flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,240,255,0.15)] active:scale-95"
              >
                <Share2 className="w-4 h-4" />
                <span>3D HOLOGRAMI İNCELE & PAYLAŞ</span>
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SAĞ PANEL: 4 ANA SEKME (GÖRÜNÜM, TARZ, KARAKTER, AURA) */}
        {/* ========================================================= */}
        <section className="lg:col-span-7 xl:col-span-7 flex flex-col gap-4">
          
          {/* Main 4 Tabs Navigation Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#0c1020]/90 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl shadow-lg">
            <button
              onClick={() => setActiveTab('appearance')}
              className={`py-3 px-3 rounded-xl font-['JetBrains_Mono'] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                activeTab === 'appearance'
                  ? 'bg-gradient-to-r from-[#00f0ff] to-[#0099ff] text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Scissors className="w-4 h-4" />
              <span>GÖRÜNÜM</span>
            </button>

            <button
              onClick={() => setActiveTab('style')}
              className={`py-3 px-3 rounded-xl font-['JetBrains_Mono'] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                activeTab === 'style'
                  ? 'bg-gradient-to-r from-[#9d4edd] to-[#7b2cbf] text-white shadow-[0_0_20px_rgba(157,78,221,0.4)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Shirt className="w-4 h-4" />
              <span>TARZ</span>
            </button>

            <button
              onClick={() => setActiveTab('character')}
              className={`py-3 px-3 rounded-xl font-['JetBrains_Mono'] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                activeTab === 'character'
                  ? 'bg-gradient-to-r from-[#ffd700] to-[#ff9100] text-black shadow-[0_0_20px_rgba(255,215,0,0.4)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>KARAKTER</span>
            </button>

            <button
              onClick={() => setActiveTab('vfx')}
              className={`py-3 px-3 rounded-xl font-['JetBrains_Mono'] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
                activeTab === 'vfx'
                  ? 'bg-gradient-to-r from-[#ff006e] to-[#ff5e7e] text-white shadow-[0_0_20px_rgba(255,0,110,0.4)]'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>AURA (VFX)</span>
            </button>
          </div>

          {/* Sub-Panel Container */}
          <div className="w-full rounded-2xl bg-[#0d1122]/90 border border-white/10 p-4 sm:p-6 backdrop-blur-xl shadow-2xl min-h-[540px]">
            
            {/* ========================================================= */}
            {/* 1. GÖRÜNÜM (APPEARANCE) SEKMESİ (20+ SAÇ, 20+ GÖZ, CİLT, DÖVME) */}
            {/* ========================================================= */}
            {activeTab === 'appearance' && (
              <div className="flex flex-col gap-5">
                {/* Sub Category Pills */}
                <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
                  <button
                    onClick={() => setAppearanceSubTab('hair')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-['JetBrains_Mono'] transition-all flex items-center gap-1.5 ${
                      appearanceSubTab === 'hair'
                        ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]'
                        : 'text-white/50 hover:text-white bg-white/5'
                    }`}
                  >
                    <Scissors className="w-3.5 h-3.5" />
                    <span>Saç Stilleri ({filteredHairstyles.length})</span>
                  </button>
                  <button
                    onClick={() => setAppearanceSubTab('eyes')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-['JetBrains_Mono'] transition-all flex items-center gap-1.5 ${
                      appearanceSubTab === 'eyes'
                        ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]'
                        : 'text-white/50 hover:text-white bg-white/5'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Siber Gözler & Lensler ({ANIME_EYES.length})</span>
                  </button>
                  <button
                    onClick={() => setAppearanceSubTab('skin')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-['JetBrains_Mono'] transition-all flex items-center gap-1.5 ${
                      appearanceSubTab === 'skin'
                        ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]'
                        : 'text-white/50 hover:text-white bg-white/5'
                    }`}
                  >
                    <Smile className="w-3.5 h-3.5" />
                    <span>Cilt & Doku ({ANIME_SKINS.length})</span>
                  </button>
                  <button
                    onClick={() => setAppearanceSubTab('tattoo')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-['JetBrains_Mono'] transition-all flex items-center gap-1.5 ${
                      appearanceSubTab === 'tattoo'
                        ? 'bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]'
                        : 'text-white/50 hover:text-white bg-white/5'
                    }`}
                  >
                    <Feather className="w-3.5 h-3.5" />
                    <span>Yüz İmplant & Dövme ({ANIME_TATTOOS.length})</span>
                  </button>
                </div>

                {/* Sub Tab: Hair Styles */}
                {appearanceSubTab === 'hair' && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-white/60 font-mono">ANİME SİBER SAÇ TASARIMLARI</span>
                      <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono'] font-bold">
                        Seçili: {currentHair.name}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {filteredHairstyles.map((hair) => {
                        const isSelected = avatarData.hairStyle === hair.id;
                        return (
                          <button
                            key={hair.id}
                            onClick={() => setAvatarData({ ...avatarData, hairStyle: hair.id })}
                            className={`group relative p-2 rounded-xl bg-[#131728] border transition-all text-left overflow-hidden flex flex-col gap-2 ${
                              isSelected
                                ? 'border-[#00f0ff] shadow-[0_0_18px_rgba(0,240,255,0.35)] bg-[#1a213a]'
                                : 'border-white/10 hover:border-white/30 hover:bg-[#181d33]'
                            }`}
                          >
                            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#0a0d18]">
                              <img
                                src={hair.previewSvg}
                                alt={hair.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              {hair.badge && (
                                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#00f0ff]/80 text-black">
                                  {hair.badge}
                                </span>
                              )}
                              {isSelected && (
                                <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#00f0ff] text-black flex items-center justify-center shadow-md">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white truncate group-hover:text-[#00f0ff]">
                                {hair.name}
                              </div>
                              <div className="text-[10px] text-white/40 font-mono truncate">{hair.category}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sub Tab: Eyes */}
                {appearanceSubTab === 'eyes' && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-white/60 font-mono">SİBERNETİK OPTİK VE RETİKÜL LENS LİSTESİ</span>
                      <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono'] font-bold">
                        Seçili: {currentEye.name}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {ANIME_EYES.map((eye) => {
                        const isSelected = avatarData.eyes === eye.id;
                        return (
                          <button
                            key={eye.id}
                            onClick={() => setAvatarData({ ...avatarData, eyes: eye.id })}
                            className={`group relative p-2 rounded-xl bg-[#131728] border transition-all text-left overflow-hidden flex flex-col gap-2 ${
                              isSelected
                                ? 'border-[#00f0ff] shadow-[0_0_18px_rgba(0,240,255,0.35)] bg-[#1a213a]'
                                : 'border-white/10 hover:border-white/30 hover:bg-[#181d33]'
                            }`}
                          >
                            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#0a0d18]">
                              <img
                                src={eye.previewSvg}
                                alt={eye.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              {eye.badge && (
                                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#9d4edd] text-white">
                                  {eye.badge}
                                </span>
                              )}
                              {isSelected && (
                                <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#00f0ff] text-black flex items-center justify-center shadow-md">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white truncate group-hover:text-[#00f0ff]">
                                {eye.name}
                              </div>
                              <div className="text-[10px] text-white/40 font-mono truncate">{eye.category}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sub Tab: Skin */}
                {appearanceSubTab === 'skin' && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-white/60 font-mono">BİYO-MEKANİK TEN & KROM MATRİKS</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {ANIME_SKINS.map((skin) => {
                        const isSelected = (avatarData as any).skinTone === skin.id;
                        return (
                          <button
                            key={skin.id}
                            onClick={() => setAvatarData({ ...avatarData, skinTone: skin.id } as any)}
                            className={`group relative p-2 rounded-xl bg-[#131728] border transition-all text-left overflow-hidden flex flex-col gap-2 ${
                              isSelected
                                ? 'border-[#ffd700] shadow-[0_0_18px_rgba(255,215,0,0.35)] bg-[#1a213a]'
                                : 'border-white/10 hover:border-white/30'
                            }`}
                          >
                            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#0a0d18]">
                              <img src={skin.previewSvg} alt={skin.name} className="w-full h-full object-cover" />
                              {isSelected && (
                                <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#ffd700] text-black flex items-center justify-center">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div className="text-xs font-bold text-white truncate">{skin.name}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sub Tab: Tattoos */}
                {appearanceSubTab === 'tattoo' && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-white/60 font-mono">YÜZ DEVRELERİ & İMPLANT DÖVMELER</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {ANIME_TATTOOS.map((tat) => {
                        const isSelected = (avatarData as any).faceTattoo === tat.id || ((avatarData as any).faceTattoo === undefined && tat.id === 'tat_cyber_circuit');
                        return (
                          <button
                            key={tat.id}
                            onClick={() => setAvatarData({ ...avatarData, faceTattoo: tat.id } as any)}
                            className={`group relative p-2 rounded-xl bg-[#131728] border transition-all text-left overflow-hidden flex flex-col gap-2 ${
                              isSelected
                                ? 'border-[#00f0ff] shadow-[0_0_18px_rgba(0,240,255,0.35)] bg-[#1a213a]'
                                : 'border-white/10 hover:border-white/30'
                            }`}
                          >
                            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#0a0d18]">
                              <img src={tat.previewSvg} alt={tat.name} className="w-full h-full object-cover" />
                              {isSelected && (
                                <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#00f0ff] text-black flex items-center justify-center">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div className="text-xs font-bold text-white truncate">{tat.name}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* 2. TARZ (STYLE) SEKMESİ (20+ ZIRH & CEKET, 15+ KASK/MASKE/HUD) */}
            {/* ========================================================= */}
            {activeTab === 'style' && (
              <div className="flex flex-col gap-5">
                {/* Sub Category Pills */}
                <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
                  <button
                    onClick={() => setStyleSubTab('outfit')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-['JetBrains_Mono'] transition-all flex items-center gap-1.5 ${
                      styleSubTab === 'outfit'
                        ? 'bg-[#9d4edd]/20 text-[#d0bcff] border border-[#9d4edd]'
                        : 'text-white/50 hover:text-white bg-white/5'
                    }`}
                  >
                    <Shirt className="w-3.5 h-3.5" />
                    <span>Zırh & Ceketler ({filteredOutfits.length})</span>
                  </button>
                  <button
                    onClick={() => setStyleSubTab('mask')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-['JetBrains_Mono'] transition-all flex items-center gap-1.5 ${
                      styleSubTab === 'mask'
                        ? 'bg-[#9d4edd]/20 text-[#d0bcff] border border-[#9d4edd]'
                        : 'text-white/50 hover:text-white bg-white/5'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Kasklar, Maskeler & HUD ({ANIME_ACCESSORIES.length})</span>
                  </button>
                </div>

                {/* Sub Tab: Outfits */}
                {styleSubTab === 'outfit' && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-white/60 font-mono">SİBERPUNK ANİME ZIRH VE KIYAFETLERİ</span>
                      <span className="text-xs text-[#9d4edd] font-['JetBrains_Mono'] font-bold">
                        Seçili: {currentOutfit.name}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {filteredOutfits.map((outfit) => {
                        const isSelected = avatarData.clothing === outfit.id;
                        return (
                          <button
                            key={outfit.id}
                            onClick={() => setAvatarData({ ...avatarData, clothing: outfit.id })}
                            className={`group relative p-2 rounded-xl bg-[#131728] border transition-all text-left overflow-hidden flex flex-col gap-2 ${
                              isSelected
                                ? 'border-[#9d4edd] shadow-[0_0_18px_rgba(157,78,221,0.4)] bg-[#1a1f38]'
                                : 'border-white/10 hover:border-white/30 hover:bg-[#181d33]'
                            }`}
                          >
                            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#0a0d18]">
                              <img
                                src={outfit.previewSvg}
                                alt={outfit.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              {outfit.badge && (
                                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#ffd700] text-black">
                                  {outfit.badge}
                                </span>
                              )}
                              {isSelected && (
                                <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#9d4edd] text-white flex items-center justify-center shadow-md">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white truncate group-hover:text-[#d0bcff]">
                                {outfit.name}
                              </div>
                              <div className="text-[10px] text-white/40 font-mono truncate">{outfit.category}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sub Tab: Masks & Visors */}
                {styleSubTab === 'mask' && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-white/60 font-mono">SAVAŞÇI MASKELERİ, HUD VİZÖRLER & AKSESUARLAR</span>
                      <span className="text-xs text-[#9d4edd] font-['JetBrains_Mono'] font-bold">
                        Seçili: {currentAccessory.name}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[420px] overflow-y-auto pr-1">
                      {ANIME_ACCESSORIES.map((acc) => {
                        const isSelected = (avatarData.faceAccessory || 'acc_none') === acc.id;
                        return (
                          <button
                            key={acc.id}
                            onClick={() => setAvatarData({ ...avatarData, faceAccessory: acc.id })}
                            className={`group relative p-2 rounded-xl bg-[#131728] border transition-all text-left overflow-hidden flex flex-col gap-2 ${
                              isSelected
                                ? 'border-[#00f0ff] shadow-[0_0_18px_rgba(0,240,255,0.35)] bg-[#1a213a]'
                                : 'border-white/10 hover:border-white/30 hover:bg-[#181d33]'
                            }`}
                          >
                            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#0a0d18]">
                              <img
                                src={acc.previewSvg}
                                alt={acc.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              {acc.badge && (
                                <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#ff006e] text-white">
                                  {acc.badge}
                                </span>
                              )}
                              {isSelected && (
                                <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#00f0ff] text-black flex items-center justify-center shadow-md">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                              )}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white truncate group-hover:text-[#00f0ff]">
                                {acc.name}
                              </div>
                              <div className="text-[10px] text-white/40 font-mono truncate">{acc.category}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ========================================================= */}
            {/* 3. KARAKTER (CHARACTER) SEKMESİ (ARKETİP, SES, BÖLGE, KOD ADI) */}
            {/* ========================================================= */}
            {activeTab === 'character' && (
              <div className="flex flex-col gap-6">
                
                {/* Character Name & Codename */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-xl bg-[#111628] border border-white/10">
                    <label className="text-xs text-white/60 font-mono block mb-1.5 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-[#ffd700]" />
                      KARAKTER KOD ADI / NICKNAME
                    </label>
                    <input
                      type="text"
                      value={characterName}
                      onChange={(e) => setCharacterName(e.target.value)}
                      placeholder="Örn: Ghost_Runner_99"
                      className="w-full px-3 py-2 rounded-lg bg-[#080b16] border border-white/20 text-white font-['JetBrains_Mono'] text-sm focus:border-[#ffd700] focus:outline-none focus:ring-1 focus:ring-[#ffd700]"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#111628] border border-white/10">
                    <label className="text-xs text-white/60 font-mono block mb-1.5 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-[#00f0ff]" />
                      SEÇİLİ SINIF // ARKETİP
                    </label>
                    <div className="text-sm font-extrabold font-['JetBrains_Mono'] text-[#ffd700] flex items-center justify-between">
                      <span>{selectedArchetype}</span>
                      <span className="text-xs text-white/40 font-mono">{currentClass.category}</span>
                    </div>
                  </div>
                </div>

                {/* Class / Archetype Selection Cards */}
                <div>
                  <div className="text-xs text-white/60 font-mono mb-3">SAVAŞ VE UZMANLIK SINIFLARI ({ANIME_ARCHETYPES.length})</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto pr-1">
                    {ANIME_ARCHETYPES.map((arch) => {
                      const isSelected = selectedArchetype === arch.name;
                      return (
                        <button
                          key={arch.id}
                          onClick={() => setSelectedArchetype(arch.name)}
                          className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-1.5 ${
                            isSelected
                              ? 'border-[#ffd700] bg-[#1a1c2d] shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                              : 'border-white/10 bg-[#121629] hover:bg-[#181d36]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold font-['JetBrains_Mono'] text-white">{arch.name}</span>
                            {isSelected && <Check className="w-4 h-4 text-[#ffd700]" />}
                          </div>
                          <p className="text-[11px] text-white/60 line-clamp-2">{arch.desc}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Voice Module Synthesizer */}
                <div>
                  <div className="text-xs text-white/60 font-mono mb-3">SİBER SES MODÜLÜ VE NÖRAL SENTEZLEYİCİ</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {ANIME_VOICE_MODULES.map((vm) => {
                      const isSelected = avatarData.voiceModel === vm.id;
                      return (
                        <div
                          key={vm.id}
                          onClick={() => setAvatarData({ ...avatarData, voiceModel: vm.id })}
                          className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? 'border-[#00f0ff] bg-[#121b33] shadow-[0_0_15px_rgba(0,240,255,0.25)]'
                              : 'border-white/10 bg-[#101426] hover:bg-[#161c34]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{vm.icon}</span>
                            <div>
                              <div className="text-xs font-bold text-white">{vm.name}</div>
                              <div className="text-[10px] text-white/40 font-mono">{vm.tag}</div>
                            </div>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              playVoicePreview(vm.id);
                            }}
                            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#00f0ff] hover:text-black text-white flex items-center justify-center transition-all"
                            title="Dinle"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Tags & Interests */}
                <div>
                  <div className="text-xs text-white/60 font-mono mb-2">KARAKTER NİTELİKLERİ VE KİMLİK ETİKETLERİ</div>
                  <div className="flex flex-wrap gap-2">
                    {['Gaming', 'Cyberpunk', 'Mecha Pilot', 'Netrunner', 'Samurai', 'Synthwave', 'Anime', 'Valkyrie', 'Stealth', 'Hacker', 'Lüks'].map((tag) => {
                      const isSelected = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 rounded-lg text-xs font-['JetBrains_Mono'] font-bold transition-all ${
                            isSelected
                              ? 'bg-[#00f0ff] text-black shadow-[0_0_10px_#00f0ff]'
                              : 'bg-[#121628] text-white/60 hover:text-white border border-white/10'
                          }`}
                        >
                          #{tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* 4. AURA (VFX) SEKMESİ (20+ AURA EFEKTİ, RENKLER, HIZ & TOZLAR) */}
            {/* ========================================================= */}
            {activeTab === 'vfx' && (
              <div className="flex flex-col gap-6">
                
                {/* Aura Color Picker Bar */}
                <div className="p-4 rounded-xl bg-[#111628] border border-white/10">
                  <div className="text-xs text-white/60 font-mono mb-2.5 flex items-center justify-between">
                    <span>ENERJİ ÇEKİRDEĞİ VE AURA RENGİ</span>
                    <span className="font-['JetBrains_Mono'] font-bold" style={{ color: auraColor }}>
                      {auraColor.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {[
                      { name: 'Neon Cyan', hex: '#00f0ff' },
                      { name: 'Electric Purple', hex: '#9d4edd' },
                      { name: 'Crimson Pulse', hex: '#ff006e' },
                      { name: 'Solar Gold', hex: '#ffd700' },
                      { name: 'Toxic Acid', hex: '#39ff14' },
                      { name: 'Frost Byte', hex: '#90e0ef' },
                      { name: 'Flame Orange', hex: '#ff7700' },
                      { name: 'Void Cosmic', hex: '#7b2cbf' },
                      { name: 'Pure White', hex: '#ffffff' },
                    ].map((col) => (
                      <button
                        key={col.hex}
                        onClick={() => setAuraColor(col.hex)}
                        className={`w-9 h-9 rounded-xl transition-transform flex items-center justify-center ${
                          auraColor === col.hex ? 'scale-110 ring-2 ring-white shadow-[0_0_15px_currentColor]' : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: col.hex }}
                        title={col.name}
                      >
                        {auraColor === col.hex && <Check className="w-4 h-4 text-black stroke-[3]" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Aura Effects Grid (20+ Items) */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-white/60 font-mono">DÖNEN AURA VE PARÇACIK VORTEKS EFEKTLERİ</span>
                    <span className="text-xs text-[#ff006e] font-['JetBrains_Mono'] font-bold">
                      Seçili: {currentAura.name}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[360px] overflow-y-auto pr-1">
                    {ANIME_AURAS.map((aura) => {
                      const isSelected = avatarData.aura === aura.id;
                      return (
                        <button
                          key={aura.id}
                          onClick={() => {
                            setAvatarData({ ...avatarData, aura: aura.id });
                            if (aura.color) setAuraColor(aura.color);
                          }}
                          className={`group relative p-2 rounded-xl bg-[#131728] border transition-all text-left overflow-hidden flex flex-col gap-2 ${
                            isSelected
                              ? 'border-[#ff006e] shadow-[0_0_18px_rgba(255,0,110,0.4)] bg-[#1f162c]'
                              : 'border-white/10 hover:border-white/30 hover:bg-[#181d33]'
                          }`}
                        >
                          <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#0a0d18]">
                            <img
                              src={aura.previewSvg}
                              alt={aura.name}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {aura.badge && (
                              <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-[#ff006e] text-white">
                                {aura.badge}
                              </span>
                            )}
                            {isSelected && (
                              <div className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#ff006e] text-white flex items-center justify-center shadow-md">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </div>
                            )}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white truncate group-hover:text-[#ff5e7e]">
                              {aura.name}
                            </div>
                            <div className="text-[10px] text-white/40 font-mono truncate">{aura.category}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Particle Sliders (Speed & Density) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 rounded-xl bg-[#101426] border border-white/10">
                    <div className="flex justify-between text-xs text-white/70 font-mono mb-2">
                      <span>DÖNME HIZI (VORTEX SPEED)</span>
                      <span className="text-[#00f0ff] font-bold">{auraSpeed}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="3.0"
                      step="0.1"
                      value={auraSpeed}
                      onChange={(e) => setAuraSpeed(parseFloat(e.target.value))}
                      className="w-full accent-[#00f0ff]"
                    />
                  </div>

                  <div className="p-3 rounded-xl bg-[#101426] border border-white/10">
                    <div className="flex justify-between text-xs text-white/70 font-mono mb-2">
                      <span>NEON PARÇACIK YOĞUNLUĞU</span>
                      <span className="text-[#ff006e] font-bold">%{auraDensity}</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="100"
                      step="5"
                      value={auraDensity}
                      onChange={(e) => setAuraDensity(parseInt(e.target.value))}
                      className="w-full accent-[#ff006e]"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* 3D Hologram Inspection & Share Modal */}
      {isInspectionModalOpen && (
        <CharacterInspectionModal
          user={user}
          avatarData={{ ...avatarData, auraColor }}
          selectedArchetype={selectedArchetype}
          onClose={() => setIsInspectionModalOpen(false)}
          onConfirm={handleSaveAndConfirm}
        />
      )}
    </div>
  );
};
