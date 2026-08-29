import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { X, Image as ImageIcon, Sparkles, Send } from 'lucide-react';

interface CreateStoryModalProps {
  user: UserProfile;
  isOpen: boolean;
  onClose: () => void;
  onSubmitStory: (data: { mediaUrl: string; caption: string; auraColor: string }) => void;
}

const STORY_MEDIA_PRESETS = [
  {
    name: 'Siber Kuleler (Cyber Vista)',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBf9kyQG3KsiEt6Lk5GkpDauRCz8FXBFSM6fdP_5ZwvklBrPuY6ragYDjzokwArGdLO66FT3rh1UDjbqzXI3ik6G8PO-RPpAhTZZx9qE2sRQU4oxTGQ_TJUdE59bHI5oyZGCd8PNDgQTpd0QYdoEMIy0H2WcKcN_GnpelpDZLntB_8OLvxepvCQcKyNcLf9Jc2TVRJOyobtesy_KFdtWyjU_nJudDIbZimGagZivorrlTgwcX5Ywk8',
  },
  {
    name: 'Neon Gece Kulübü',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnx5_JGNRnx2z4sk19cIqkkudXYigOoE10Mss3dZ0Pu0lkIPrciVA6zvy-BUKNfLZPAcXBKl5FeWWetM_uu622Oyv2z1C6IT22gdIEyCX-PJ7iFwYat0y2TZYKpAjj_EGcUe5GyyH-CYzz4LlBo9L46gcSb71z2xJEh_mcJ4WenJM4sVMgTp1GHe2ldjZHxfbra8wEapDOdQef84o4LEQYv8LmXUFUm2MkywzwB7w9Qtb26Cjghc8',
  },
  {
    name: 'Alev Magma Enerjisi',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDLtvd3ONAK4ukLOFuMr6cFioiCtuLwDHjUyvsV60d4PRsYrLu8Uf45j23gKAdsW6xq7kewkF_wOUteMkOPHTHiwfccYQxYXNYx7qe_-f4wBnhJjiXWrqHp6qI6zVVQ_R1djUhrAM210W5dDFFGp13LiueYdveYAQT3uAk6poFwWqYse8-Ci1CRQ9_UhbF9MEevV5_1X5mc-UCRPgjv5XvLyQJNBP1JbAHo7BWyXw6sE9FqGNFFNQ',
  },
  {
    name: 'Kozmik Matriks',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpPRxaiYei5d0oTUdDSHgRfv80ll6ti5bZXSlOoiqYt-_W_fbX-VwxlLXkyNSu4naRjlVTAb1JPNkpIVCQ2CH0QiGPlPbYR3ugyAwn_y3LjPlhvmd79toml87wD03l522wAtK9JvIu68-UMCa3UCdOmzoNwhamf_L0g-BgMbgiDZMCDSNrUooroYjd8ORwitRxdEBwz7pGp1Pjck-V-T4CQERl9WXVmzw-sDWXW3yfAZXuJGCZyfM',
  },
];

export const CreateStoryModal: React.FC<CreateStoryModalProps> = ({
  user,
  isOpen,
  onClose,
  onSubmitStory,
}) => {
  const [selectedMedia, setSelectedMedia] = useState<string>(STORY_MEDIA_PRESETS[0].url);
  const [caption, setCaption] = useState<string>('');
  const [auraColor, setAuraColor] = useState<string>('#d0bcff');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitStory({
      mediaUrl: selectedMedia,
      caption: caption.trim() || 'Neon gecesinden bir an ✨',
      auraColor,
    });
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setSelectedMedia(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1b1b1c] rounded-3xl border border-white/15 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.8)] flex flex-col max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#d0bcff]" />
            <h3 className="text-base font-semibold text-white font-['JetBrains_Mono']">
              24 Saatlik Hikaye Paylaş
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
          {/* Media Preview Box */}
          <div className="relative w-full h-52 rounded-2xl overflow-hidden border border-white/10 bg-[#131314]">
            <img
              src={selectedMedia}
              alt="Story Preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3">
              <span className="text-xs text-white/90 font-['JetBrains_Mono']">
                Önizleme • 24 saat sonra silinir
              </span>
            </div>
          </div>

          {/* Upload or Choose Presets */}
          <div>
            <label className="text-xs font-semibold text-[#c6c6cc] mb-2 block">
              Görsel Seçimi veya Cihazdan Yükleme
            </label>
            <div className="grid grid-cols-4 gap-2 mb-2">
              {STORY_MEDIA_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedMedia(preset.url)}
                  className={`h-14 rounded-xl overflow-hidden border-2 transition ${
                    selectedMedia === preset.url
                      ? 'border-[#d0bcff] scale-95'
                      : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <label className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-white/5 border border-dashed border-white/20 hover:bg-white/10 cursor-pointer transition text-xs text-[#d0bcff]">
              <ImageIcon className="w-4 h-4" />
              <span>Galeriden Fotoğraf Seç</span>
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          {/* Caption Input */}
          <div>
            <label className="text-xs font-semibold text-[#c6c6cc] mb-1.5 block">
              Hikaye Notu & Ruh Hali
            </label>
            <input
              type="text"
              placeholder="Neon sokaklarında bu gece... 🔮"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#d0bcff]"
              maxLength={120}
            />
          </div>

          {/* Aura Color Ring */}
          <div>
            <label className="text-xs font-semibold text-[#c6c6cc] mb-1.5 block">
              Hikaye Halkası Neon Işığı
            </label>
            <div className="flex gap-2">
              {[
                { color: '#d0bcff', label: 'Elektrik Mor' },
                { color: '#caff33', label: 'Siber Yeşil' },
                { color: '#00f0ff', label: 'Camgöbeği' },
                { color: '#ff5e7e', label: 'Nebula Ateşi' },
              ].map((c) => (
                <button
                  key={c.color}
                  type="button"
                  onClick={() => setAuraColor(c.color)}
                  className={`flex-1 py-1.5 rounded-lg text-[10px] font-['JetBrains_Mono'] border transition flex items-center justify-center gap-1 ${
                    auraColor === c.color
                      ? 'border-white text-white font-bold bg-white/10'
                      : 'border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: c.color }}
                  />
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-2xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] hover:opacity-90 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(87,27,193,0.5)] transition"
          >
            <Send className="w-4 h-4" />
            <span>Hikayeyi Yayınla (24 Saat)</span>
          </button>
        </form>
      </div>
    </div>
  );
};
