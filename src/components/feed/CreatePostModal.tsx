import React, { useState, useRef } from 'react';
import { UserProfile } from '../../types';
import {
  X,
  UploadCloud,
  Music,
  Tag,
  Send,
  Sparkles,
  User,
  Trash2,
  RefreshCw,
} from 'lucide-react';

interface CreatePostModalProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSubmitPost: (data: {
    mediaUrl: string;
    moodText: string;
    tags: string[];
    musicTrack: string;
  }) => void;
}

// Kategorize edilmiş zengin etiket havuzu
const TAG_CATEGORIES = [
  {
    category: 'Teknoloji & Siber',
    tags: [
      'Siberpunk',
      'Yazılım',
      'YapayZeka',
      'Web3',
      'Kripto',
      'OyunGeliştirme',
      'Donanım',
    ],
  },
  {
    category: 'Sanat & Tasarım',
    tags: [
      '3DSanat',
      'UIUX',
      'ModaTasarım',
      'SokakModası',
      'Fotoğrafçılık',
      'Animasyon',
      'DijitalÇizim',
    ],
  },
  {
    category: 'Müzik & Eğlence',
    tags: [
      'Synthwave',
      'LoFi',
      'Elektronik',
      'Rock',
      'HipHop',
      'Sinema',
      'Anime',
      'Konser',
      'Gaming',
    ],
  },
  {
    category: 'Yaşam & Spor',
    tags: [
      'Fitness',
      'Yoga',
      'Kamp',
      'Gastronomi',
      'KitapKurdu',
      'OtomobilTutkusu',
      'Seyahat',
      'Basketbol',
    ],
  },
  {
    category: 'Mod & Karakter',
    tags: ['GeceKuşu', 'RolYapma', 'Melankolik', 'Enerjik', 'Maceracı'],
  },
];

const TRACK_PRESETS = [
  'CyberPulse - Synthwave Dreams (110 BPM)',
  'Aether Echo - Neon Nights (95 BPM)',
  'Lyra 09 - Orbital Lounge (120 BPM)',
  'Nova Arc - Glitch Odyssey (128 BPM)',
  'NightCity - Cyber Drift (135 BPM)',
  'Parça Seçilmedi',
];

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  user,
  isOpen,
  onClose,
  onSubmitPost,
}) => {
  const [selectedMedia, setSelectedMedia] = useState<string>('');
  const [moodText, setMoodText] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Siberpunk', 'Synthwave']);
  const [selectedMusic, setSelectedMusic] = useState<string>(TRACK_PRESETS[0]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleTagToggle = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSelectedMedia(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!moodText.trim() && !selectedMedia) return;

    onSubmitPost({
      mediaUrl: selectedMedia,
      moodText: moodText.trim(),
      tags: selectedTags,
      musicTrack: selectedMusic === 'Parça Seçilmedi' ? '' : selectedMusic,
    });

    // Reset state & close
    setSelectedMedia('');
    setMoodText('');
    onClose();
  };

  // Dinamik profil bilgileri
  const avatarSrc = (user.avatar_url || user.photoURL || '').trim();
  const rawDisplayName = (user.displayName || user.display_name || '').trim();
  const displayNameText = rawDisplayName || 'Anonim Kullanıcı';

  return (
    <div className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 select-none">
      {/* Arka plan tıklama alanı */}
      <div className="fixed inset-0 bg-transparent" onClick={onClose} />

      {/* MODAL CONTAINER: 3 Kesin Parça (Header, Body, Footer) */}
      <div className="relative z-10 flex flex-col w-full max-w-2xl bg-gray-900 border border-gray-800 rounded-2xl h-[80vh] sm:h-[82vh] max-h-[720px] overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-white font-sans">
        
        {/* ========================================================= */}
        {/* 1. HEADER (SABİT - shrink-0) */}
        {/* ========================================================= */}
        <header className="shrink-0 px-5 sm:px-6 py-3.5 sm:py-4 border-b border-gray-800 bg-gray-900/95 backdrop-blur-md flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.25)]">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold tracking-tight text-white font-['Montserrat']">
                Topluluk Gönderisi Paylaş
              </h3>
              <p className="text-[11px] sm:text-xs text-gray-400">
                Aether evrenindeki gezginlerle anını paylaş
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer active:scale-95"
            title="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* ========================================================= */}
        {/* 2. BODY (SCROLL EDİLEBİLİR ORTA ALAN - flex-1 overflow-y-auto) */}
        {/* ========================================================= */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 sm:space-y-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          
          {/* Dinamik Kullanıcı Başlık Bilgisi */}
          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-gray-950/60 border border-gray-800">
            <div className="relative w-12 h-12 rounded-full p-[2px] bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 shrink-0 shadow-md">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={displayNameText}
                  className="w-full h-full rounded-full object-cover border-2 border-gray-900"
                />
              ) : rawDisplayName ? (
                <div className="w-full h-full rounded-full bg-gray-900 border-2 border-gray-900 flex items-center justify-center text-cyan-400 font-bold text-base">
                  {rawDisplayName.charAt(0).toUpperCase()}
                </div>
              ) : (
                <div className="w-full h-full rounded-full bg-gray-900 border-2 border-gray-900 flex items-center justify-center text-cyan-400">
                  <User className="w-6 h-6 text-cyan-400/80" />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white truncate">
                  {displayNameText}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                  {user.is_vip ? 'VIP Elite' : 'Topluluk Üyesi'}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Herkese Açık • Aether Genel Akışı
              </p>
            </div>
          </div>

          {/* Gönderi Metni */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center justify-between">
              <span>Evrenle ne paylaşmak istersin?</span>
              <span className="text-xs font-mono text-gray-500 normal-case">
                {moodText.length}/300
              </span>
            </label>
            <textarea
              rows={3}
              maxLength={300}
              placeholder="Toplulukla paylaşmak istediğin düşünceler, anılar veya ruh halin..."
              value={moodText}
              onChange={(e) => setMoodText(e.target.value)}
              className="w-full bg-gray-950/80 border border-gray-800 rounded-xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none leading-relaxed"
            />
          </div>

          {/* Medya Yükleme Alanı */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 block">
              Görsel / Fotoğraf
            </label>

            {selectedMedia ? (
              /* Yüklenen Görselin Önizlemesi */
              <div className="relative rounded-xl overflow-hidden border border-cyan-500/30 bg-gray-950 group shadow-[0_0_20px_rgba(6,182,212,0.15)]">
                <img
                  src={selectedMedia}
                  alt="Önizleme"
                  className="w-full max-h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white text-xs font-bold flex items-center gap-2 border border-gray-600 transition-all cursor-pointer active:scale-95"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Değiştir</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMedia('')}
                    className="px-4 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-300 text-xs font-bold flex items-center gap-2 border border-red-500/40 transition-all cursor-pointer active:scale-95"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Kaldır</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Kesik Çizgili Modern Upload Kutusu */
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 group ${
                  isDragging
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-[0_0_25px_rgba(6,182,212,0.25)]'
                    : 'border-gray-800 hover:border-cyan-500/60 bg-gray-950/40 hover:bg-gray-950/70'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-gray-800/80 border border-gray-700 flex items-center justify-center text-cyan-400 mb-3 group-hover:scale-110 group-hover:text-cyan-300 group-hover:border-cyan-500/50 transition-all">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                  Cihazdan Fotoğraf Seç veya Sürükle
                </span>
                <span className="text-xs text-gray-500 mt-1">
                  JPG, PNG, GIF veya WebP dosyaları desteklenir
                </span>
              </div>
            )}

            {/* Gizli Dosya Seçici Girişi */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Eşlik Eden Siber Parça */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <Music className="w-4 h-4 text-cyan-400" />
              <span>Eşlik Eden Siber Parça</span>
            </label>
            <div className="relative">
              <select
                value={selectedMusic}
                onChange={(e) => setSelectedMusic(e.target.value)}
                className="w-full bg-gray-950/80 border border-gray-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500 cursor-pointer appearance-none pr-10 transition-colors font-mono"
              >
                {TRACK_PRESETS.map((track, idx) => (
                  <option key={idx} value={track} className="bg-gray-900 text-white">
                    {track}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* İlgi Alanları & Etiketler (Kategorize Edilmiş Devasa Etiket Havuzu) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-purple-400" />
                <span>İlgi Alanları & Etiketler</span>
              </label>
              <span className="text-xs text-gray-500">
                {selectedTags.length} etiket seçildi
              </span>
            </div>

            <div className="space-y-3 p-4 rounded-xl bg-gray-950/40 border border-gray-800/80">
              {TAG_CATEGORIES.map((cat, catIdx) => (
                <div key={catIdx} className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider block">
                    {cat.category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {cat.tags.map((tag) => {
                      const isSelected = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleTagToggle(tag)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer active:scale-95 ${
                            isSelected
                              ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-[0_0_12px_rgba(6,182,212,0.4)] border border-cyan-400/50'
                              : 'bg-gray-800/80 border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700 hover:border-gray-600'
                          }`}
                        >
                          #{tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. FOOTER (SABİT - shrink-0 p-3.5 sm:p-4 border-t border-gray-800 bg-gray-900) */}
        {/* ========================================================= */}
        <footer className="shrink-0 p-3 sm:p-4 border-t border-gray-800 bg-gray-900 flex items-center justify-between gap-3 z-10">
          <button
            type="button"
            onClick={onClose}
            className="px-4 sm:px-5 py-2.5 rounded-xl border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer active:scale-95"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!moodText.trim() && !selectedMedia}
            className="flex-1 py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 hover:from-cyan-400 hover:to-pink-400 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.35)] active:scale-98 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Gönderiyi Paylaş</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
