import React, { useState } from 'react';
import { Tag, Plus, X, Sparkles } from 'lucide-react';

interface InterestsTagManagerProps {
  interests: string[];
  onChange: (updatedInterests: string[]) => void;
}

const PRESET_INTERESTS = [
  'Yazılım',
  'Siberpunk',
  'Melankolik',
  'Gece Kuşu',
  'Synthwave',
  'Gaming',
  'Lo-Fi',
  'Anime Core',
  '3D Sanat',
  'AI Explorer',
  'Cryptoverse',
  'Rol Yapıcı (Roleplay)',
  'Hacking & Güvenlik',
  'Holo-Fashion',
];

export const InterestsTagManager: React.FC<InterestsTagManagerProps> = ({
  interests = [],
  onChange,
}) => {
  const [newTagInput, setNewTagInput] = useState('');

  const handleAddTag = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed || interests.includes(trimmed)) return;
    onChange([...interests, trimmed]);
  };

  const handleRemoveTag = (tag: string) => {
    onChange(interests.filter((t) => t !== tag));
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTagInput.trim()) {
      handleAddTag(newTagInput.trim());
      setNewTagInput('');
    }
  };

  return (
    <div className="bg-[#1b1b1c]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-[#d0bcff]" />
          <h3 className="text-sm font-bold text-white font-['JetBrains_Mono']">
            Hobiler & İlgi Alanı Etiketleri
          </h3>
        </div>
        <span className="text-[11px] font-['JetBrains_Mono'] text-[#c6c6cc]">
          {interests.length} Etiket Seçili
        </span>
      </div>

      {/* Selected Tags Display */}
      <div className="flex flex-wrap gap-2 mb-4">
        {interests.length === 0 ? (
          <span className="text-xs text-[#c6c6cc]/60 italic">
            Henüz etiket eklenmedi. Aşağıdaki hazır etiketlerden seçin veya özel ekleyin.
          </span>
        ) : (
          interests.map((interest) => (
            <span
              key={interest}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#571bc1]/40 border border-[#d0bcff]/40 text-white text-xs font-['JetBrains_Mono'] shadow-[0_0_10px_rgba(87,27,193,0.3)] animate-in zoom-in-95 duration-150"
            >
              <span>#{interest}</span>
              <button
                type="button"
                onClick={() => handleRemoveTag(interest)}
                className="w-3.5 h-3.5 rounded-full bg-white/10 hover:bg-white/30 text-white/80 hover:text-white flex items-center justify-center transition"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            </span>
          ))
        )}
      </div>

      {/* Custom Tag Input */}
      <form onSubmit={handleCustomSubmit} className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="Özel ilgi alanı yazın (Örn: Pixel Art)..."
          value={newTagInput}
          onChange={(e) => setNewTagInput(e.target.value)}
          className="flex-1 bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#d0bcff]"
          maxLength={25}
        />
        <button
          type="submit"
          disabled={!newTagInput.trim()}
          className="px-3 py-2 rounded-xl bg-[#571bc1] text-white disabled:opacity-40 hover:bg-[#6c28e8] text-xs font-semibold flex items-center gap-1 transition shadow-[0_0_10px_rgba(87,27,193,0.4)]"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Ekle</span>
        </button>
      </form>

      {/* Preset Suggestions */}
      <div>
        <span className="text-[11px] font-semibold text-[#c6c6cc] block mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 text-[#caff33]" />
          <span>Önerilen Popüler Siberpunk Etiketleri</span>
        </span>
        <div className="flex flex-wrap gap-1.5">
          {PRESET_INTERESTS.filter((p) => !interests.includes(p)).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleAddTag(preset)}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-[#e5e2e2] text-[11px] font-['JetBrains_Mono'] flex items-center gap-1 transition"
            >
              <Plus className="w-3 h-3 text-[#00f0ff]" />
              <span>{preset}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
