import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types';
import { X, Save, Sparkles, MapPin, Calendar, MessageSquareQuote } from 'lucide-react';

interface EditBioModalProps {
  user?: UserProfile | null;
  currentBio?: string;
  currentStatus?: string;
  currentAge?: number;
  currentLocation?: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: {
    bio: string;
    status_text: string;
    age: number;
    location: string;
  }) => void;
}

export const EditBioModal: React.FC<EditBioModalProps> = ({
  user,
  currentBio,
  currentStatus,
  currentAge,
  currentLocation,
  isOpen,
  onClose,
  onSave,
}) => {
  const initialBio = user?.bio || currentBio || '';
  const initialStatus = user?.status_text || currentStatus || '';
  const initialAge = user?.age !== undefined && user?.age !== null ? String(user.age) : (currentAge !== undefined && currentAge !== null ? String(currentAge) : '');
  const initialLocation = user?.location || currentLocation || '';

  const [bio, setBio] = useState(initialBio);
  const [statusText, setStatusText] = useState(initialStatus);
  const [age, setAge] = useState(initialAge);
  const [location, setLocation] = useState(initialLocation);

  useEffect(() => {
    if (isOpen) {
      setBio(user?.bio || currentBio || '');
      setStatusText(user?.status_text || currentStatus || '');
      setAge(user?.age !== undefined && user?.age !== null ? String(user.age) : (currentAge !== undefined && currentAge !== null ? String(currentAge) : ''));
      setLocation(user?.location || currentLocation || '');
    }
  }, [isOpen, user, currentBio, currentStatus, currentAge, currentLocation]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAge = age ? parseInt(age, 10) : undefined;
    onSave({
      bio: bio.trim(),
      status_text: statusText.trim(),
      age: !isNaN(parsedAge as number) ? (parsedAge as number) : (undefined as any),
      location: location.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#1b1b1c] rounded-3xl border border-white/15 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex flex-col max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#d0bcff]" />
            <h3 className="text-base font-semibold text-white font-['JetBrains_Mono']">
              Biyografi & Kişisel Bilgileri Düzenle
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
          {/* Status Text (Mood / Slogan) */}
          <div>
            <label className="text-xs font-semibold text-[#c6c6cc] mb-1.5 flex items-center gap-1.5">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#00f0ff]" />
              <span>Güncel Ruh Hali & Durum Mesajı</span>
            </label>
            <input
              type="text"
              placeholder="Örn: Siberpunk ve synthwave tutkunu..."
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#00f0ff]"
              maxLength={80}
            />
          </div>

          {/* Hakkımda (Bio) */}
          <div>
            <label className="text-xs font-semibold text-[#c6c6cc] mb-1.5 block">
              Hakkımda (Kişisel Tanıtım)
            </label>
            <textarea
              rows={4}
              placeholder="Kendinizi, yaşam tarzınızı, sevdiğiniz oyunları ve müzikleri tanıtın..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-2xl p-3 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#d0bcff] resize-none"
              maxLength={300}
            />
            <span className="text-[10px] text-[#c6c6cc]/60 block text-right mt-1">
              {bio.length}/300 karakter
            </span>
          </div>

          {/* Age & Location Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-[#c6c6cc] mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#caff33]" />
                <span>Yaş</span>
              </label>
              <input
                type="number"
                min={18}
                max={99}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#caff33]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-[#c6c6cc] mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ff5e7e]" />
                <span>Konum / Sektör</span>
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#ff5e7e]"
              />
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="mt-2 w-full py-3 rounded-2xl bg-gradient-to-r from-[#571bc1] to-[#d0bcff] hover:opacity-90 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(87,27,193,0.5)] transition"
          >
            <Save className="w-4 h-4" />
            <span>Firestore Profilini Güncelle</span>
          </button>
        </form>
      </div>
    </div>
  );
};
