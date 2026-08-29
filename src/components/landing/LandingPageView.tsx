import React, { useState, useEffect, useRef } from 'react';
import { WaitlistEntry } from '../../types';
import { firestoreService } from '../../services/firestoreService';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Copy,
  ArrowRight,
  Globe,
  Users,
  Flame,
  Radio,
  Share2,
  Cpu,
  Layers,
  ChevronRight,
  LogIn,
} from 'lucide-react';
import { ProjectXLogo } from '../common/ProjectXLogo';

interface LandingPageViewProps {
  onEnterApp: () => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onEnterApp }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [waitlistSuccess, setWaitlistSuccess] = useState<WaitlistEntry | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [totalWaitlistCount, setTotalWaitlistCount] = useState(482);

  // Parallax 3D tilt tracking
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const heroCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = firestoreService.getWaitlist();
    setTotalWaitlistCount(458 + list.length);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroCardRef.current) return;
    const rect = heroCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotateY((x / rect.width) * 24);
    setRotateX((-y / rect.height) * 24);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleSubmitWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) return;

    setIsSubmitting(true);
    try {
      const entry = await firestoreService.joinWaitlist(email);
      setWaitlistSuccess(entry);
      setTotalWaitlistCount((prev) => Math.max(prev, entry.queueNumber));
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReferral = () => {
    if (!waitlistSuccess) return;
    const referralLink = `https://aether.social/invite?ref=${waitlistSuccess.referralCode}`;
    navigator.clipboard.writeText(referralLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white overflow-x-hidden font-['Inter'] relative selection:bg-[#571bc1] selection:text-[#caff33]">
      {/* Background Animated Cyber Ambient FX */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[20%] w-[600px] h-[600px] bg-[#571bc1]/20 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[15%] w-[500px] h-[500px] bg-[#00f0ff]/15 rounded-full blur-[130px]" />
        <div className="absolute top-[40%] left-[-10%] w-[400px] h-[400px] bg-[#ff0055]/15 rounded-full blur-[120px]" />
        {/* Subtle Cyber Grid Overlay */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Top Navbar */}
      <header className="relative z-30 w-full border-b border-white/10 bg-black/40 backdrop-blur-xl sticky top-0">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ProjectXLogo size="sm" showText={true} showSubtitle={false} className="!flex-row gap-2 items-center !mt-0" />
            <span className="hidden sm:inline text-[10px] font-['JetBrains_Mono'] px-1.5 py-0.5 rounded bg-white/10 text-[#c6c6cc]">
              v1.0 BETA
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-[#c6c6cc]">
              <span className="w-2 h-2 rounded-full bg-[#caff33] animate-ping" />
              <span>{totalWaitlistCount.toLocaleString()} Gezgin Sırada</span>
            </div>

            <button
              onClick={onEnterApp}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] hover:opacity-95 text-black font-semibold text-xs font-['Montserrat'] flex items-center gap-1.5 shadow-[0_0_15px_rgba(87,27,193,0.5)] transition hover:scale-105"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Uygulamaya Gir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 pt-12 pb-20 sm:pt-20 sm:pb-28 flex flex-col items-center text-center">
        {/* Neon Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#571bc1]/20 border border-[#d0bcff]/40 text-[#d0bcff] text-xs font-['JetBrains_Mono'] mb-6 backdrop-blur-md shadow-[0_0_20px_rgba(87,27,193,0.3)] animate-fadeIn">
          <Zap className="w-3.5 h-3.5 text-[#caff33]" />
          <span>Fütüristik 3D Avatar & AI Rol Yapma Sosyal Ağı</span>
        </div>

        {/* Big Neon Slogan (Prompt 36 Mandate) */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-['Montserrat'] tracking-tight max-w-4xl leading-[1.1] mb-6">
          <span className="text-white">Gerçek Yüzünü Değil,</span>{' '}
          <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] via-[#d0bcff] to-[#caff33] drop-shadow-[0_0_35px_rgba(0,240,255,0.4)]">
            Gerçek Auranı Göster
          </span>
        </h1>

        <p className="text-[#c6c6cc] text-base sm:text-xl max-w-2xl leading-relaxed mb-10">
          Kamera baskısından ve sahte filtrelerden kurtul. Kendi 3D siberpunk avatarını yarat,
          AI destekli rol yapma sohbetlerinde kaybol ve uzamsal sesli siber partilere katıl.
        </p>

        {/* 3D Interactive Parallax Avatar Card (Prompt 36 Mandate) */}
        <div
          ref={heroCardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative w-full max-w-sm sm:max-w-md h-80 sm:h-96 my-4 perspective-1000 cursor-pointer group select-none"
        >
          <div
            className="w-full h-full rounded-3xl p-1 bg-gradient-to-br from-[#571bc1] via-[#00f0ff]/50 to-[#caff33]/40 shadow-[0_0_50px_rgba(87,27,193,0.4)] transition-transform duration-200 ease-out"
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="w-full h-full bg-[#131318]/90 backdrop-blur-xl rounded-[22px] p-6 flex flex-col items-center justify-between relative overflow-hidden border border-white/10">
              {/* Holographic Scanline */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f0ff]/10 to-transparent animate-pulse pointer-events-none" />

              <div className="w-full flex items-center justify-between z-10">
                <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full bg-[#00f0ff]/20 text-[#00f0ff] border border-[#00f0ff]/40">
                  ⚡ 3D HOLOGRAPHIC RIG
                </span>
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33]">
                  UYUMLULUK %98
                </span>
              </div>

              {/* Avatar Image in 3D frame */}
              <div className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden border-2 border-[#d0bcff]/40 shadow-[0_0_30px_rgba(0,240,255,0.3)]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrGmXV3cYMGEM-oDcF4ifiZgRlWgbHTnz_IHGUtbPdYwpQuarDsdii0pC35-o0xBooBTgUA70vOQIe-6mYneG8cM6xYhNNJ_Nfec2W-fc3uinVNXkyv0sfW7AVBDs_YGC38kmD64E0UJ6Rti7IGMfgiYsx_m5kI6Kvgcz2_KLoal2OrSBRMj3mzSdKxvYMyjXtErLtPohbegx-WPWU72hBrtNN9acfWjKeKr-ILBZjg3EaN6a2M2M"
                  alt="AETHER 3D Avatar"
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition duration-500"
                />
                <div className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded bg-black/70 backdrop-blur-md border border-white/10 text-center">
                  <span className="text-[11px] font-bold text-white font-['Montserrat']">
                    Lyra_09 • Siber Büyücü
                  </span>
                </div>
              </div>

              <div className="w-full z-10 flex items-center justify-between text-xs text-[#c6c6cc] font-['JetBrains_Mono']">
                <span>[X: {rotateY.toFixed(1)}°]</span>
                <span className="text-[#d0bcff]">🖱️ Parallaks Etkileşimli</span>
                <span>[Y: {rotateX.toFixed(1)}°]</span>
              </div>
            </div>
          </div>
        </div>

        {/* Waitlist Form Section (Prompt 36 Mandate) */}
        <div className="w-full max-w-xl mx-auto mt-10 p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)]">
          {!waitlistSuccess ? (
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Radio className="w-4 h-4 text-[#caff33] animate-pulse" />
                <h2 className="text-xl font-bold font-['Montserrat'] text-white">
                  Kuantum Bekleme Listesine Katıl
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#c6c6cc] mb-6">
                Erken erişim sıranı kap. İlk 500 kişiye özel sınırlı sayıda Kozmik Aura ve VIP Rozeti hediye!
              </p>

              <form onSubmit={handleSubmitWaitlist} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="siber_kullanici@evren.com"
                    className="w-full h-12 px-4 rounded-xl bg-black/60 border border-white/15 focus:border-[#00f0ff] focus:outline-none text-white placeholder:text-white/30 text-sm font-['JetBrains_Mono'] transition shadow-inner"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 px-6 rounded-xl bg-gradient-to-r from-[#571bc1] via-[#00f0ff] to-[#caff33] text-black font-bold text-sm font-['Montserrat'] hover:opacity-95 transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Erken Sıra Al</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-[#c6c6cc]">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#caff33]" /> Spam Yok
                </span>
                <span>•</span>
                <span>Anında Davetiye Kodu</span>
                <span>•</span>
                <span>%100 Ücretsiz</span>
              </div>
            </div>
          ) : (
            /* Gamified Confirmation Screen (Prompt 36) */
            <div className="text-center animate-fadeIn py-2">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#caff33]/20 border border-[#caff33] flex items-center justify-center text-[#caff33] shadow-[0_0_25px_rgba(202,255,51,0.5)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <span className="px-3 py-1 rounded-full bg-[#caff33]/20 text-[#caff33] text-xs font-['JetBrains_Mono'] font-bold border border-[#caff33]/40">
                EVRENE KABUL EDİLDİN! 🚀
              </span>

              <h3 className="text-2xl sm:text-3xl font-black font-['Montserrat'] text-white mt-3 mb-1">
                #{waitlistSuccess.queueNumber}. Sıradasın
              </h3>
              <p className="text-xs text-[#c6c6cc] mb-6">
                E-posta adresin (<span className="text-[#00f0ff]">{waitlistSuccess.email}</span>) başarıyla şifrelendi ve Firebase bekleme listesine eklendi.
              </p>

              {/* Referral Box */}
              <div className="p-4 rounded-2xl bg-black/60 border border-[#d0bcff]/30 text-left mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#d0bcff] flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5" /> Sırada Öne Geç (Referral Kodu)
                  </span>
                  <span className="text-[10px] text-[#caff33] font-['JetBrains_Mono'] font-bold">
                    +1 Davet = +50 Sıra İlerle
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={`https://aether.social/invite?ref=${waitlistSuccess.referralCode}`}
                    className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-['JetBrains_Mono'] text-white select-all"
                  />
                  <button
                    onClick={handleCopyReferral}
                    className="px-3 py-2 rounded-lg bg-[#571bc1] hover:bg-[#571bc1]/80 text-white text-xs font-semibold flex items-center gap-1 transition"
                  >
                    {copiedLink ? <CheckCircle2 className="w-3.5 h-3.5 text-[#caff33]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedLink ? 'Kopyalandı' : 'Kopyala'}</span>
                  </button>
                </div>
              </div>

              <button
                onClick={onEnterApp}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] text-black font-bold text-sm font-['Montserrat'] hover:opacity-90 transition shadow-[0_0_20px_rgba(87,27,193,0.4)]"
              >
                Beta Uygulamayı Doğrudan Keşfet →
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Feature Highlights Bento Grid */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 py-16 border-t border-white/10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold font-['Montserrat'] text-white mb-3">
            Geleneksel Sosyal Ağları Unut
          </h2>
          <p className="text-sm text-[#c6c6cc]">
            AETHER, fiziksel dünya yerine siber persona ve zihinsel uyum üzerine inşa edilmiştir.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-[#00f0ff]/50 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[#00f0ff]/10 border border-[#00f0ff]/30 flex items-center justify-center text-[#00f0ff] mb-4 group-hover:scale-110 transition">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-['Montserrat'] text-white mb-2">
              3D Holografik Persona
            </h3>
            <p className="text-xs text-[#c6c6cc] leading-relaxed">
              Kozmik saçlar, siber gözlükler, dinamik auralar ve AR zemin projeksiyonu ile gerçek kimliğini sıfırdan tasarla.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-[#d0bcff]/50 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[#d0bcff]/10 border border-[#d0bcff]/30 flex items-center justify-center text-[#d0bcff] mb-4 group-hover:scale-110 transition">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-['Montserrat'] text-white mb-2">
              AI Ses & Aura Modülasyonu
            </h3>
            <p className="text-xs text-[#c6c6cc] leading-relaxed">
              Mikrofona konuş; sesin anında seçtiğin Siberpunk, Anime veya Kuantum AI avatar tonuna dönüştürülsün.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-[#caff33]/50 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-[#caff33]/10 border border-[#caff33]/30 flex items-center justify-center text-[#caff33] mb-4 group-hover:scale-110 transition">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold font-['Montserrat'] text-white mb-2">
              Uzamsal Sesli Parti Odaları
            </h3>
            <p className="text-xs text-[#c6c6cc] leading-relaxed">
              Neon gece kulüplerinde avatarını yürüt, yaklaştığın kişilerin sesini daha net duyarak organik bağ kur.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 bg-black/60">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#c6c6cc]">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white font-['Montserrat']">AETHER</span>
            <span>• © 2026 Tüm Hakları Saklıdır.</span>
          </div>
          <div className="flex items-center gap-4 font-['JetBrains_Mono']">
            <span>KVKK / GDPR Uyumlu</span>
            <span>•</span>
            <span>Şifreli Veri Transferi</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
