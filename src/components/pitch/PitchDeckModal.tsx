import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Zap,
  Target,
  Coins,
  Cpu,
  Users,
  Award,
  DollarSign,
  Maximize2,
  Minimize2,
  FileText,
  PieChart,
  CheckCircle2,
} from 'lucide-react';

interface PitchDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PitchDeckModal: React.FC<PitchDeckModalProps> = ({ isOpen, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!isOpen) return null;

  const slides = [
    // Slide 1: Hero & Vision
    {
      id: 1,
      badge: 'GİRİŞ & VİZYON',
      title: 'AETHER: Geleceğin Sanal Sosyal & Flört Evreni',
      subtitle: 'Dış görünüş baskısı olmadan, ruh ve aura ile 3D biyometrik olmayan bağlantı.',
      render: () => (
        <div className="flex flex-col gap-5 text-left">
          <div className="p-6 rounded-2xl bg-gradient-to-r from-[#571bc1]/30 via-black to-[#00f0ff]/20 border border-white/15">
            <h4 className="text-xl font-extrabold text-white font-['Montserrat'] mb-2">
              "Önce Ruhun ve Tarzın, Sonra Biyometrin."
            </h4>
            <p className="text-sm text-[#c6c6cc] leading-relaxed">
              Z kuşağı, geleneksel flört uygulamalarındaki yüzeysellikten (Lookism) ve güvenlik
              kaygılarından yoruldu. AETHER, <strong>WebGL 3D Avatarlar</strong>,{' '}
              <strong>AI Ses Modülasyonu</strong> ve <strong>Gerçek Zamanlı AI Moderasyon</strong>{' '}
              ile sosyal keşfi tamamen yeniden tanımlıyor.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-2xl font-black text-[#00f0ff] font-['Montserrat'] block">
                %100
              </span>
              <span className="text-xs text-[#c6c6cc]">Avatar Tabanlı Gizlilik</span>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-2xl font-black text-[#caff33] font-['Montserrat'] block">
                0 Fotoğraf
              </span>
              <span className="text-xs text-[#c6c6cc]">Biyometrik Baskısızlık</span>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
              <span className="text-2xl font-black text-[#d0bcff] font-['Montserrat'] block">
                AI Kalkanı
              </span>
              <span className="text-xs text-[#c6c6cc]">UGC & Store Uyumlu</span>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 2: Problem
    {
      id: 2,
      badge: 'PAZAR PROBLEMİ',
      title: 'Geleneksel Flört ve Sosyal Ağların 3 Büyük Çöküşü',
      subtitle: 'Mevcut Tinder & Bumble modeli Z kuşağı için sürdürülemez hale geldi.',
      render: () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/30 flex flex-col gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
              1
            </div>
            <h4 className="font-bold text-white text-base">Lookism & Özgüven Çöküşü</h4>
            <p className="text-xs text-[#c6c6cc] leading-relaxed">
              Kullanıcıların %90’ı sadece fotoğrafın ilk 0.5 saniyesine göre eleniyor. Gençlerde
              ciddi anksiyete ve reddedilme travması yaratıyor.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              2
            </div>
            <h4 className="font-bold text-white text-base">Catfishing & Sahte Profiller</h4>
            <p className="text-xs text-[#c6c6cc] leading-relaxed">
              Mevcut ağlardaki hesapların %22’si sahte veya yanıltıcı görsellerden oluşuyor. Güven
              tamamen kaybolmuş durumda.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex flex-col gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
              3
            </div>
            <h4 className="font-bold text-white text-base">Toksisite & Taciz Riski</h4>
            <p className="text-xs text-[#c6c6cc] leading-relaxed">
              Yetersiz moderasyon nedeniyle özellikle kadın kullanıcılar rahatsız edici mesajlara
              maruz kalıp uygulamaları siliyor.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 3: Solution
    {
      id: 3,
      badge: 'ÇÖZÜMÜMÜZ',
      title: 'AETHER Ekosistemi: Özgür, Güvenli ve Eğlenceli',
      subtitle: 'Yeni nesil sosyal etkileşimin 4 temel direği.',
      render: () => (
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#571bc1] text-[#00f0ff] flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">3D WebGL Avatar & Tarz</h5>
              <p className="text-xs text-[#c6c6cc] mt-0.5">
                Kendi siberpunk avatarını tasarla, fiziksel yargılanma olmadan auranı yansıt.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#571bc1] text-[#caff33] flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">AI Ses Modülasyonu</h5>
              <p className="text-xs text-[#c6c6cc] mt-0.5">
                Suno/ElevenLabs filtreleriyle kendi sesini avatarının kimliğine büründür.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#571bc1] text-[#ff5e7e] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">AI Guardian (Sıfır Toksisite)</h5>
              <p className="text-xs text-[#c6c6cc] mt-0.5">
                Mesajları anında analiz edip toksik içeriği durduran çift aşamalı AI filtresi.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#571bc1] text-[#ffd700] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h5 className="font-bold text-white text-sm">Vibe Check & Mini Oyunlar</h5>
              <p className="text-xs text-[#c6c6cc] mt-0.5">
                10 saniyelik ahlaki ve felsefi ikilemlerle anında kader eşleşmesi.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 4: Market Size
    {
      id: 4,
      badge: 'PAZAR BÜYÜKLÜĞÜ',
      title: 'Piyasa Fırsatı (TAM / SAM / SOM)',
      subtitle: 'Global Sanal Sosyalleşme ve Avatar Ekonomisinin Patlaması.',
      render: () => (
        <div className="flex flex-col gap-4 text-left">
          <div className="grid grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-[#571bc1]/20 border border-[#d0bcff]/40 text-center">
              <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">TAM (Global)</span>
              <span className="text-3xl font-black text-white font-['Montserrat'] my-1 block">
                $14.8 Milyar
              </span>
              <span className="text-[11px] text-[#c6c6cc]">
                Global Çevrimiçi Arkadaşlık & Metaverse
              </span>
            </div>
            <div className="p-5 rounded-2xl bg-[#00f0ff]/15 border border-[#00f0ff]/40 text-center">
              <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">SAM (Z Kuşağı)</span>
              <span className="text-3xl font-black text-[#00f0ff] font-['Montserrat'] my-1 block">
                $3.4 Milyar
              </span>
              <span className="text-[11px] text-[#c6c6cc]">
                Avatar & Gaming Öncelikli Gen-Z Sosyal Ağı
              </span>
            </div>
            <div className="p-5 rounded-2xl bg-[#caff33]/15 border border-[#caff33]/40 text-center">
              <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">SOM (Hedef Pazar)</span>
              <span className="text-3xl font-black text-[#caff33] font-['Montserrat'] my-1 block">
                $180 Milyon
              </span>
              <span className="text-[11px] text-[#c6c6cc]">
                Türkiye, MENA ve Doğu Avrupa Gen-Z Hedefi
              </span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-[#c6c6cc] flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-[#caff33] shrink-0" />
            <span>
              Z kuşağının %64’ü avatar tabanlı dijital kimliklere gerçek fotoğraflarından daha çok
              bağlandığını ve para harcadığını belirtiyor (Roblox & Newzoo 2025 Raporu).
            </span>
          </div>
        </div>
      ),
    },

    // Slide 5: Tech Stack
    {
      id: 5,
      badge: 'ÜRÜN & TEKNOLOJİ',
      title: 'Yüksek Performanslı Siber Mimari',
      subtitle: 'Sıfır gecikme, tarayıcı tabanlı 3D ve ölçeklenebilir altyapı.',
      render: () => (
        <div className="grid grid-cols-3 gap-3 text-left">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-xs font-bold text-[#00f0ff] font-['JetBrains_Mono'] block">
              3D GRAFİK
            </span>
            <h5 className="font-bold text-white text-sm mt-1">WebGL / Three.js</h5>
            <p className="text-[11px] text-[#c6c6cc] mt-1">
              Düşük donanımlı cihazlarda bile 60 FPS çalışan hafif 3D avatar motoru.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-xs font-bold text-[#caff33] font-['JetBrains_Mono'] block">
              GERÇEK ZAMANLI
            </span>
            <h5 className="font-bold text-white text-sm mt-1">WebRTC & Firestore</h5>
            <p className="text-[11px] text-[#c6c6cc] mt-1">
              Uçtan uca şifreli sesli/görüntülü görüşme ve anlık mesajlaşma aboneliği.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-xs font-bold text-[#d0bcff] font-['JetBrains_Mono'] block">
              YAPAY ZEKA
            </span>
            <h5 className="font-bold text-white text-sm mt-1">Gemini 2.5 Flash</h5>
            <p className="text-[11px] text-[#c6c6cc] mt-1">
              Toxicity filtreleme, akıllı buz kırıcılar ve profil uyum analizleri.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-xs font-bold text-[#ffd700] font-['JetBrains_Mono'] block">
              SES İŞLEME
            </span>
            <h5 className="font-bold text-white text-sm mt-1">Web Audio API + AI</h5>
            <p className="text-[11px] text-[#c6c6cc] mt-1">
              İstemci tarafında ses modülasyonu ve vocoder frekans filtreleme zinciri.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-xs font-bold text-[#ff5e7e] font-['JetBrains_Mono'] block">
              MONETIZATION
            </span>
            <h5 className="font-bold text-white text-sm mt-1">RevenueCat & Stripe</h5>
            <p className="text-[11px] text-[#c6c6cc] mt-1">
              Cross-platform IAP abonelik yönetimi ve sanal token cüzdanı.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
            <span className="text-xs font-bold text-[#00f0ff] font-['JetBrains_Mono'] block">
              GÜVENLİK
            </span>
            <h5 className="font-bold text-white text-sm mt-1">EULA & Store Shield</h5>
            <p className="text-[11px] text-[#c6c6cc] mt-1">
              Apple App Store 1.2 ve Google Play UGC kurallarına tam uyumlu mimari.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 6: Monetization
    {
      id: 6,
      badge: 'GELİR MODELİ',
      title: 'Çok Katmanlı Gelir Kanalları & Tokenomik',
      subtitle: 'Sürdürülebilir, yüksek marjlı ve tekrarlayan gelir akışları.',
      render: () => (
        <div className="grid grid-cols-3 gap-4 text-left">
          <div className="p-5 rounded-2xl bg-gradient-to-b from-[#571bc1]/25 to-black border border-[#d0bcff]/30 flex flex-col justify-between">
            <div>
              <span className="text-xs font-['JetBrains_Mono'] text-[#ffd700] font-bold">
                1. VIP ABONELİK (MRR)
              </span>
              <h4 className="text-base font-bold text-white mt-1">AETHER VIP Pass</h4>
              <p className="text-xs text-[#c6c6cc] mt-2">
                Aylık $9.99 / Yıllık $69.99. Sınırsız Vibe Check, özel VIP auralar, öncelikli eşleşme
                ve tüm AI ses modelleri kilidi.
              </p>
            </div>
            <span className="text-xs font-bold text-[#caff33] mt-3">
              Tahmini Gelir Payı: %45
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-b from-[#00f0ff]/20 to-black border border-[#00f0ff]/30 flex flex-col justify-between">
            <div>
              <span className="text-xs font-['JetBrains_Mono'] text-[#00f0ff] font-bold">
                2. DİJİTAL KOZMETİKLER
              </span>
              <h4 className="text-base font-bold text-white mt-1">3D Wearables Mağazası</h4>
              <p className="text-xs text-[#c6c6cc] mt-2">
                Sanal montlar, neon kanatlar, özel spawn efektleri ve hologram konuşma balonları
                ($1.00 - $15.00).
              </p>
            </div>
            <span className="text-xs font-bold text-[#00f0ff] mt-3">
              Tahmini Gelir Payı: %35
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-gradient-to-b from-[#caff33]/15 to-black border border-[#caff33]/30 flex flex-col justify-between">
            <div>
              <span className="text-xs font-['JetBrains_Mono'] text-[#caff33] font-bold">
                3. NEBULA COIN & BAHŞİŞ
              </span>
              <h4 className="text-base font-bold text-white mt-1">Lounge Komisyonları</h4>
              <p className="text-xs text-[#c6c6cc] mt-2">
                Sanal parti odalarında kokteyl ısmarlama, canlı DJ bahşişleri ve hediyeleşme
                üzerinden %30 platform komisyonu.
              </p>
            </div>
            <span className="text-xs font-bold text-[#ffd700] mt-3">
              Tahmini Gelir Payı: %20
            </span>
          </div>
        </div>
      ),
    },

    // Slide 7: Go-to-Market
    {
      id: 7,
      badge: 'BÜYÜME STRATEJİSİ',
      title: 'Pazara Giriş & Kullanıcı Kazanımı (GTM)',
      subtitle: 'Viral, komünite odaklı ve düşük maliyetli büyüme motoru.',
      render: () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
            <span className="text-xs font-['JetBrains_Mono'] text-[#00f0ff] font-bold">
              FAZ 1: GAMING & DISCORD
            </span>
            <h5 className="font-bold text-white text-sm">50+ RPG & Anime Sunucusu</h5>
            <p className="text-xs text-[#c6c6cc]">
              Valorant, Genshin ve Cyberpunk Türk topluluklarında sanal lansman partileri ve
              turnuva partnerlikleri.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
            <span className="text-xs font-['JetBrains_Mono'] text-[#ff5e7e] font-bold">
              FAZ 2: VTUBER & TIKTOK
            </span>
            <h5 className="font-bold text-white text-sm">#AetherVibeCheck Akımı</h5>
            <p className="text-xs text-[#c6c6cc]">
              Twitch VTuber'ları ve TikTok içerik üreticileri ile canlı yayında ses modülasyonlu
              kader eşleşmesi meydan okumaları.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
            <span className="text-xs font-['JetBrains_Mono'] text-[#caff33] font-bold">
              FAZ 3: KAMPÜS ELÇİLERİ
            </span>
            <h5 className="font-bold text-white text-sm">Üniversite Teknoloji Festivalleri</h5>
            <p className="text-xs text-[#c6c6cc]">
              İTÜ, ODTÜ, Boğaziçi ve YTÜ teknoloji/oyun kulüpleriyle kampüs elçilik programı.
            </p>
          </div>
        </div>
      ),
    },

    // Slide 8: Traction & Metrics
    {
      id: 8,
      badge: 'BİRİM EKONOMİSİ',
      title: 'Büyüme Metrikleri ve Karlılık Göstergeleri',
      subtitle: 'Düşük CAC ve yüksek LTV ile sürdürülebilir büyüme matematiği.',
      render: () => (
        <div className="grid grid-cols-4 gap-3 text-left">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">Müşteri Kazanım</span>
            <span className="text-2xl font-black text-[#00f0ff] font-['Montserrat'] my-1 block">
              $0.42
            </span>
            <span className="text-[10px] text-[#c6c6cc]">CAC (Organik Ağırlıklı)</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">Yaşam Boyu Değer</span>
            <span className="text-2xl font-black text-[#caff33] font-['Montserrat'] my-1 block">
              $14.20
            </span>
            <span className="text-[10px] text-[#c6c6cc]">LTV (Abonelik + Kozmetik)</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">LTV / CAC Oranı</span>
            <span className="text-2xl font-black text-[#ffd700] font-['Montserrat'] my-1 block">
              33.8x
            </span>
            <span className="text-[10px] text-[#c6c6cc]">Sektör Ortalaması: 3.5x</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
            <span className="text-xs font-['JetBrains_Mono'] text-[#c6c6cc]">D30 Retention</span>
            <span className="text-2xl font-black text-[#d0bcff] font-['Montserrat'] my-1 block">
              %44
            </span>
            <span className="text-[10px] text-[#c6c6cc]">Yüksek Sosyal Bağlılık</span>
          </div>
        </div>
      ),
    },

    // Slide 9: Moat
    {
      id: 9,
      badge: 'REKABET AVANTAJI',
      title: 'AETHER Savunma Hattı & Hendek (Moat)',
      subtitle: 'Rakiplerin kolayca kopyalayamayacağı tescilli değerlerimiz.',
      render: () => (
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#caff33] shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-white text-sm">Hafif WebGL & 3D Varlık Kütüphanesi</h5>
              <p className="text-xs text-[#c6c6cc] mt-1">
                İndirme gerektirmeyen, tarayıcıda 1 saniyede yüklenen patentlenebilir 3D işleme
                boru hattı.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#caff33] shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-white text-sm">Zaman Kısıtlı Vibe Check Algoritması</h5>
              <p className="text-xs text-[#c6c6cc] mt-1">
                Yüzeysel fotoğrafları değil, karar alma süresi ve zihniyet benzerliğini eşleştiren
                derin öğrenme modeli.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#caff33] shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-white text-sm">Gerçek Zamanlı AI Ses Motoru</h5>
              <p className="text-xs text-[#c6c6cc] mt-1">
                WebRTC görüşmelerinde gecikmesiz istemci içi ses modülasyonu.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#caff33] shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold text-white text-sm">Topluluk Sahipliği & Kültür</h5>
              <p className="text-xs text-[#c6c6cc] mt-1">
                Sıradan bir flört app'i değil, Z kuşağı için bir siberpunk altkültür evi.
              </p>
            </div>
          </div>
        </div>
      ),
    },

    // Slide 10: The Ask
    {
      id: 10,
      badge: 'YATIRIM TALEBİ',
      title: 'Tohum Yatırım Turu: $1,500,000',
      subtitle: '18 Aylık Büyüme ve Global Genleşme Planı.',
      render: () => (
        <div className="flex flex-col gap-4 text-left">
          <div className="p-5 rounded-2xl bg-gradient-to-r from-[#571bc1]/40 to-[#00f0ff]/30 border border-[#00f0ff]/50 flex items-center justify-between">
            <div>
              <span className="text-xs font-['JetBrains_Mono'] text-[#ffd700] font-bold">
                SEED ROUND DEĞERLEME
              </span>
              <h4 className="text-2xl font-black text-white font-['Montserrat']">
                $1.5M Yatırım Talebi
              </h4>
              <p className="text-xs text-[#c6c6cc] mt-1">
                %15 Hisse Payı ile 18 Aylık Runway ve 500K Aktif Kullanıcı Hedefi.
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-black/50 border border-white/20 flex items-center justify-center text-[#caff33] shadow-[0_0_20px_#caff33]">
              <DollarSign className="w-8 h-8" />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-base font-bold text-[#00f0ff] block">%45</span>
              <span className="text-[11px] text-[#c6c6cc]">Ürün, 3D & AI Ar-Ge</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-base font-bold text-[#caff33] block">%35</span>
              <span className="text-[11px] text-[#c6c6cc]">Pazarlama & Discord Büyüme</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-base font-bold text-[#ffd700] block">%12</span>
              <span className="text-[11px] text-[#c6c6cc]">Hukuk & Güvenlik Sunucuları</span>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-base font-bold text-[#ff5e7e] block">%8</span>
              <span className="text-[11px] text-[#c6c6cc]">Operasyon & Çekirdek Ekip</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const current = slides[currentSlide];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl animate-fadeIn font-['Inter']">
      <div
        className={`relative w-full ${
          isFullscreen ? 'h-full max-w-none' : 'max-w-4xl max-h-[90vh]'
        } bg-[#131314] border border-white/20 rounded-3xl p-6 sm:p-8 shadow-[0_0_80px_rgba(87,27,193,0.5)] flex flex-col justify-between overflow-hidden transition-all duration-300`}
      >
        {/* Background Ambient Aura */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-[#571bc1]/30 via-[#00f0ff]/10 to-transparent blur-3xl pointer-events-none" />

        {/* Top Control Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#571bc1] border border-[#d0bcff]/40 flex items-center justify-center text-white shadow-[0_0_15px_#571bc1]">
              <FileText className="w-5 h-5 text-[#00f0ff]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-['Montserrat'] text-base font-bold text-white">
                  AETHER Pitch Deck & İş Planı
                </span>
                <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full bg-[#571bc1]/40 border border-[#d0bcff]/40 text-[#d0bcff] font-bold">
                  v3.2 YATIRIMCI SUNUMU
                </span>
              </div>
              <span className="text-xs text-[#c6c6cc]">
                Slayt {currentSlide + 1} / {slides.length}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition"
              title={isFullscreen ? 'Küçült' : 'Tam Ekran'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Content Arena */}
        <div className="relative z-10 my-auto py-6 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-['JetBrains_Mono'] font-bold px-3 py-1 rounded-full bg-[#571bc1]/30 border border-[#d0bcff]/40 text-[#d0bcff] tracking-wider uppercase">
              {current.badge}
            </span>
          </div>

          <div>
            <h3 className="font-['Montserrat'] text-2xl sm:text-3xl font-black text-white leading-tight">
              {current.title}
            </h3>
            <p className="text-sm text-[#c6c6cc] mt-1 font-medium">{current.subtitle}</p>
          </div>

          <div className="mt-2">{current.render()}</div>
        </div>

        {/* Bottom Slide Navigation Bar */}
        <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none text-xs font-semibold text-white transition"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Önceki Slayt</span>
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlide
                    ? 'w-6 bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]'
                    : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide((prev) => Math.min(slides.length - 1, prev + 1))}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] disabled:opacity-30 disabled:pointer-events-none text-xs font-bold text-white shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:opacity-95 transition"
          >
            <span>Sonraki Slayt</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
