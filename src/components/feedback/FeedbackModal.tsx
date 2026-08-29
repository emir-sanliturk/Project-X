import React, { useState } from 'react';
import { UserProfile, UserFeedbackRecord } from '../../types';
import { firestoreService } from '../../services/firestoreService';
import {
  Bug,
  Lightbulb,
  X,
  Send,
  Sparkles,
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Info,
  Layers,
  Volume2,
  Gamepad2,
  Shield,
  ShoppingBag,
} from 'lucide-react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  currentRoute?: string;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  onClose,
  user,
  currentRoute = 'discover',
}) => {
  const [tab, setTab] = useState<'bug' | 'feature_request'>('bug');
  const [category, setCategory] = useState<UserFeedbackRecord['category']>('audio');
  const [severity, setSeverity] = useState<NonNullable<UserFeedbackRecord['severity']>>('medium');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [expectedBehavior, setExpectedBehavior] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedToast, setSubmittedToast] = useState(false);

  if (!isOpen) return null;

  // Smart Device Diagnostics (Prompt 35)
  const diagnostics = {
    os: navigator.userAgent.includes('Mac')
      ? 'macOS'
      : navigator.userAgent.includes('Windows')
      ? 'Windows'
      : navigator.userAgent.includes('iPhone') || navigator.userAgent.includes('iPad')
      ? 'iOS'
      : navigator.userAgent.includes('Android')
      ? 'Android'
      : 'Linux / Web',
    platform: navigator.platform || 'Web Browser',
    screenResolution: `${window.innerWidth}x${window.innerHeight}`,
    appVersion: 'AETHER Core v3.2.0-PROD',
    deviceUuid: user.device_uuid || `dev_${Math.random().toString(36).substr(2, 8)}`,
    currentRoute,
    isOnline: navigator.onLine,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setIsSubmitting(true);
    await firestoreService.submitFeedback({
      userUid: user.uid,
      userName: user.displayName,
      userEmail: user.email,
      type: tab,
      category,
      severity: tab === 'bug' ? severity : undefined,
      title: title.trim(),
      description: description.trim(),
      expectedBehavior: expectedBehavior.trim() || undefined,
      deviceInfo: diagnostics,
    });

    setIsSubmitting(false);
    setSubmittedToast(true);

    setTimeout(() => {
      setSubmittedToast(false);
      setTitle('');
      setDescription('');
      setExpectedBehavior('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-lg bg-[#131314] border border-white/20 rounded-3xl p-6 shadow-[0_0_50px_rgba(87,27,193,0.35)] flex flex-col gap-4 max-h-[90vh] overflow-y-auto scrollbar-none">
        {/* Success Toast Overlay */}
        {submittedToast && (
          <div className="absolute inset-0 z-30 bg-black/90 backdrop-blur-xl rounded-3xl flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
            <div className="w-16 h-16 rounded-2xl bg-[#caff33]/20 border border-[#caff33] flex items-center justify-center text-[#caff33] shadow-[0_0_30px_#caff33] mb-3">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white font-['Montserrat']">
              Fikrin Evreni Şekillendiriyor! ✨
            </h3>
            <p className="text-xs text-[#c6c6cc] mt-1 max-w-xs leading-relaxed">
              Geri bildiriminiz ve otomatik sistem tanılama verileriniz geliştirici ekibimizin
              masasına iletildi.
            </p>
          </div>
        )}

        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#571bc1] border border-[#d0bcff]/40 flex items-center justify-center text-[#00f0ff] shadow-[0_0_15px_#571bc1]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-['Montserrat'] text-base font-bold text-white">
                Geri Bildirim & Hata Masası
              </h2>
              <p className="text-xs text-[#c6c6cc]">
                AETHER deneyimini mükemmelleştirmek için bize ilet.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dual Tab Switcher */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-white/5 border border-white/10">
          <button
            type="button"
            onClick={() => setTab('bug')}
            className={`py-2.5 px-3 rounded-xl font-['Montserrat'] font-bold text-xs flex items-center justify-center gap-2 transition ${
              tab === 'bug'
                ? 'bg-red-500/20 text-red-400 border border-red-500/40 shadow-sm'
                : 'text-[#c6c6cc] hover:text-white'
            }`}
          >
            <Bug className="w-4 h-4" />
            <span>Hata Bildir (Bug)</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('feature_request')}
            className={`py-2.5 px-3 rounded-xl font-['Montserrat'] font-bold text-xs flex items-center justify-center gap-2 transition ${
              tab === 'feature_request'
                ? 'bg-[#caff33]/20 text-[#caff33] border border-[#caff33]/40 shadow-sm'
                : 'text-[#c6c6cc] hover:text-white'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>Fikir Öner (Idea)</span>
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Category Selector */}
          <div>
            <label className="text-xs font-bold text-white font-['Montserrat'] block mb-2">
              Kategori
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'audio', label: 'AI Ses & Audio', icon: <Volume2 className="w-3.5 h-3.5" /> },
                { id: 'matching', label: 'Vibe Check', icon: <Gamepad2 className="w-3.5 h-3.5" /> },
                { id: 'avatar', label: '3D Avatar', icon: <Layers className="w-3.5 h-3.5" /> },
                { id: 'store', label: 'Mağaza & VIP', icon: <ShoppingBag className="w-3.5 h-3.5" /> },
                { id: 'feed', label: 'Akış & Hikaye', icon: <Sparkles className="w-3.5 h-3.5" /> },
                { id: 'other', label: 'Diğer / Sistem', icon: <Shield className="w-3.5 h-3.5" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id as any)}
                  className={`p-2 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 justify-center transition ${
                    category === item.id
                      ? 'bg-[#571bc1]/30 border-[#d0bcff] text-white'
                      : 'bg-white/5 border-white/10 text-[#c6c6cc] hover:bg-white/10'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Severity (only for bugs) */}
          {tab === 'bug' && (
            <div>
              <label className="text-xs font-bold text-white font-['Montserrat'] block mb-2">
                Hata Ciddiyeti
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'low', label: 'Düşük (Kozmetik)', color: 'text-[#00f0ff]' },
                  { id: 'medium', label: 'Orta (Akışı Bozuyor)', color: 'text-[#ffd700]' },
                  { id: 'critical', label: 'Kritik (Çökme)', color: 'text-red-400' },
                ].map((sev) => (
                  <button
                    key={sev.id}
                    type="button"
                    onClick={() => setSeverity(sev.id as any)}
                    className={`py-1.5 px-2 rounded-xl border text-[10px] font-bold font-['JetBrains_Mono'] transition ${
                      severity === sev.id
                        ? 'bg-white/15 border-white/40 ' + sev.color
                        : 'bg-white/5 border-white/10 text-[#c6c6cc]'
                    }`}
                  >
                    {sev.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Title Input */}
          <div>
            <label className="text-xs font-bold text-white font-['Montserrat'] block mb-1.5">
              {tab === 'bug' ? 'Hata Başlığı' : 'Fikir / Özellik Başlığı'}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                tab === 'bug'
                  ? 'Örn: Ses modülasyonu kaydederken mikrofon takıldı'
                  : 'Örn: Gece kulübü parti odalarına canlı DJ modu gelsin'
              }
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#c6c6cc]/40 focus:outline-none focus:border-[#00f0ff] transition"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-bold text-white font-['Montserrat'] block mb-1.5">
              Açıklama ve Detaylar
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={
                tab === 'bug'
                  ? 'Hatayı nasıl tetiklediniz? Adım adım anlatınız...'
                  : 'Bu özellik AETHER topluluğuna nasıl bir heyecan katar?'
              }
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-[#c6c6cc]/40 focus:outline-none focus:border-[#00f0ff] transition resize-none"
              required
            />
          </div>

          {/* Diagnostics Auto-Capture Display (Prompt 35) */}
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-3 text-[11px] font-['JetBrains_Mono'] text-[#c6c6cc]">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#00f0ff]" />
              <span>Otomatik Tanılama:</span>
            </div>
            <div className="text-right truncate">
              <span className="text-white font-bold">{diagnostics.os}</span> •{' '}
              <span className="text-[#caff33]">{diagnostics.appVersion}</span> •{' '}
              <span className="text-[#d0bcff]">{diagnostics.screenResolution}</span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || !title.trim() || !description.trim()}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] disabled:opacity-40 disabled:pointer-events-none text-white font-['Montserrat'] font-bold text-xs shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:opacity-95 active:scale-95 transition flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Kayıt Yapılıyor...' : 'Geri Bildirimi İlet'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
