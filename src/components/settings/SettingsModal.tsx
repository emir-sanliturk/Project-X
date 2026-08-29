import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { useTranslation } from '../../services/i18n';
import { ambientAudio } from '../../services/audioSynthesizer';
import { NotificationPermissionModal } from '../common/NotificationPermissionModal';
import { CapacitorBuildGuideModal } from './CapacitorBuildGuideModal';
import { RevenueCatPaywallModal } from '../store/RevenueCatPaywallModal';
import { BlockedUsersModal } from '../ugc/BlockedUsersModal';
import { DeleteAccountModal } from '../ugc/DeleteAccountModal';
import { FeedbackModal } from '../feedback/FeedbackModal';
import { PitchDeckModal } from '../pitch/PitchDeckModal';
import { DataPrivacyHubModal } from './DataPrivacyHubModal';
import { SpotifyConnectModal } from '../spotify/SpotifyConnectModal';
import { ServerlessCostOptimizationModal } from './ServerlessCostOptimizationModal';
import { Web3WalletModal } from '../web3/Web3WalletModal';
import { SmartPushSchedulerModal } from '../notifications/SmartPushSchedulerModal';
import { ABTestingDashboardModal } from './ABTestingDashboardModal';
import { presenceService } from '../../services/presenceService';
import { firebaseAuth } from '../../services/firebase';
import {
  X,
  Volume2,
  VolumeX,
  LogOut,
  RotateCcw,
  Sparkles,
  Shield,
  Coins,
  Bell,
  Smartphone,
  Crown,
  Globe,
  UserX,
  Trash2,
  ShieldAlert,
  MessageSquarePlus,
  Presentation,
  Database,
  Download,
  ShieldCheck,
  Eye,
  EyeOff,
  Music,
  Server,
  Wallet,
  Clock,
  Split,
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  user: UserProfile | null;
  onClose: () => void;
  onLogout: () => void;
  onOpenLegal: () => void;
  onNavigateToAdmin?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  user,
  onClose,
  onLogout,
  onOpenLegal,
  onNavigateToAdmin,
}) => {
  const { t, language, setLanguage } = useTranslation();
  const [isPlaying, setIsPlaying] = React.useState(ambientAudio.getStatus().isPlaying);
  const [isNotificationModalOpen, setIsNotificationModalOpen] = useState(false);
  const [isCapacitorModalOpen, setIsCapacitorModalOpen] = useState(false);
  const [isPaywallModalOpen, setIsPaywallModalOpen] = useState(false);
  const [isBlockedUsersOpen, setIsBlockedUsersOpen] = useState(false);
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false);
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isPitchDeckModalOpen, setIsPitchDeckModalOpen] = useState(false);
  const [isDataPrivacyHubOpen, setIsDataPrivacyHubOpen] = useState(false);
  const [isSpotifyModalOpen, setIsSpotifyModalOpen] = useState(false);
  const [isCostModalOpen, setIsCostModalOpen] = useState(false);
  const [isWeb3ModalOpen, setIsWeb3ModalOpen] = useState(false);
  const [isSmartPushModalOpen, setIsSmartPushModalOpen] = useState(false);
  const [isABTestingModalOpen, setIsABTestingModalOpen] = useState(false);
  const [hideLastSeen, setHideLastSeen] = useState<boolean>(
    user?.hide_last_seen ?? presenceService.getHideLastSeen(user?.uid || '')
  );

  React.useEffect(() => {
    if (user?.uid) {
      setHideLastSeen(presenceService.getHideLastSeen(user.uid));
    }
  }, [user?.uid]);

  const handleToggleHideLastSeen = () => {
    if (!user) return;
    const newVal = !hideLastSeen;
    setHideLastSeen(newVal);
    presenceService.setHideLastSeen(user.uid, newVal);
    firebaseAuth.updateProfileDetails({ hide_last_seen: newVal });
  };

  React.useEffect(() => {
    const unsub = ambientAudio.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return unsub;
  }, []);

  if (!isOpen || !user) return null;

  const handleToggleAudio = () => {
    ambientAudio.togglePlay();
  };

  const handleResetData = () => {
    if (window.confirm('Karakter ve mağaza verilerini sıfırlamak istiyor musunuz?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#131314] border border-white/20 rounded-3xl p-6 shadow-[0_0_50px_rgba(87,27,193,0.3)] flex flex-col gap-5 max-h-[90vh] overflow-y-auto scrollbar-none">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#571bc1]/30 border border-[#d0bcff]/30 flex items-center justify-center text-[#d0bcff]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-['Montserrat'] text-base font-bold text-white">
                {t('settings.title')}
              </h2>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">AETHER Core v3.2 i18n Engine</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Profile overview */}
        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/10">
          <img
            src={user.photoURL}
            alt={user.displayName}
            className="w-12 h-12 rounded-xl object-cover border border-[#d0bcff]/40"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-white truncate font-['Montserrat']">
              {user.displayName}
            </h3>
            <span className="text-[11px] text-[#c6c6cc] truncate block">{user.email}</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff] font-semibold flex items-center gap-1">
                <Coins className="w-3 h-3" /> {user.nebula_coins.toLocaleString()} NC
              </span>
              {user.is_vip && (
                <span className="text-[9px] font-['JetBrains_Mono'] text-[#ffd700] bg-[#ffd700]/10 px-1.5 py-0.2 rounded border border-[#ffd700]/30 font-bold">
                  VIP
                </span>
              )}
              {user.role === 'admin' && (
                <span className="text-[9px] font-['JetBrains_Mono'] text-[#00f0ff] bg-[#00f0ff]/10 px-1.5 py-0.2 rounded border border-[#00f0ff]/30 font-bold">
                  ADMIN
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Options list */}
        <div className="space-y-2.5 font-['Inter']">
          {/* Language Switcher (Prompt 31) */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#00f0ff]" />
              <div>
                <span className="text-xs font-semibold text-white block">{t('settings.language')}</span>
                <span className="text-[10px] text-[#c6c6cc]">{language === 'tr' ? 'Türkçe (TR)' : 'English (EN)'}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setLanguage('tr')}
                className={`px-2.5 py-1 rounded-lg text-xs font-['JetBrains_Mono'] font-bold transition ${
                  language === 'tr' ? 'bg-[#571bc1] text-white shadow-sm' : 'text-[#c6c6cc] hover:text-white'
                }`}
              >
                TR
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-['JetBrains_Mono'] font-bold transition ${
                  language === 'en' ? 'bg-[#571bc1] text-white shadow-sm' : 'text-[#c6c6cc] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Admin Dashboard shortcut if admin */}
          {onNavigateToAdmin && (
            <button
              onClick={() => {
                onClose();
                onNavigateToAdmin();
              }}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#571bc1]/30 to-[#00f0ff]/20 hover:from-[#571bc1]/40 hover:to-[#00f0ff]/30 border border-[#00f0ff]/30 text-left transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#00f0ff]" />
                <div>
                  <span className="text-xs font-semibold text-white block">{t('admin.title')}</span>
                  <span className="text-[10px] text-[#c6c6cc]">Moderasyon & DAU Komuta Merkezi</span>
                </div>
              </div>
              <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono']">Yönetici</span>
            </button>
          )}

          {/* Push Notifications */}
          <button
            onClick={() => setIsNotificationModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-[#d0bcff]/20 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-[#00f0ff]" />
              <div>
                <span className="text-xs font-semibold text-white block">{t('settings.notifications')}</span>
                <span className="text-[10px] text-[#c6c6cc]">
                  {user.fcm_token ? 'İzin Verildi (Token Aktif)' : 'İzin İste & Token Kaydet'}
                </span>
              </div>
            </div>
            <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono']">
              {user.fcm_token ? 'Aktif' : 'Ayarla'}
            </span>
          </button>

          {/* RevenueCat VIP Paywall */}
          <button
            onClick={() => setIsPaywallModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-[#ffd700]/20 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Crown className="w-4 h-4 text-[#ffd700]" />
              <div>
                <span className="text-xs font-semibold text-white block">{t('settings.vipSubscription')}</span>
                <span className="text-[10px] text-[#c6c6cc]">RevenueCat & Stripe Abonelik Yönetimi</span>
              </div>
            </div>
            <span className="text-xs text-[#ffd700] font-['JetBrains_Mono']">
              {user.is_vip ? 'Yönet' : 'Abone Ol'}
            </span>
          </button>

          {/* Blocked Users Manager (Prompt 30) */}
          <button
            onClick={() => setIsBlockedUsersOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <UserX className="w-4 h-4 text-[#ff5e7e]" />
              <div>
                <span className="text-xs font-semibold text-white block">{t('ugc.blockedUsersTitle')}</span>
                <span className="text-[10px] text-[#c6c6cc]">{(user.blocked_users || []).length} Engellenen Kullanıcı</span>
              </div>
            </div>
            <span className="text-xs text-[#d0bcff] font-['JetBrains_Mono']">Listele</span>
          </button>

          {/* Capacitor Mobile Transformation Center */}
          <button
            onClick={() => setIsCapacitorModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Smartphone className="w-4 h-4 text-[#caff33]" />
              <div>
                <span className="text-xs font-semibold text-white block">{t('settings.capacitorGuide')}</span>
                <span className="text-[10px] text-[#c6c6cc]">iOS (.IPA) & Android (.APK) CLI</span>
              </div>
            </div>
            <span className="text-[10px] text-[#caff33] bg-[#caff33]/10 px-2 py-0.5 rounded-full font-['JetBrains_Mono']">
              Aç
            </span>
          </button>

          {/* User Feedback & Bug Report (Prompt 35) */}
          <button
            onClick={() => setIsFeedbackModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-[#00f0ff]/20 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <MessageSquarePlus className="w-4 h-4 text-[#00f0ff]" />
              <div>
                <span className="text-xs font-semibold text-white block">Geri Bildirim & Hata Bildir</span>
                <span className="text-[10px] text-[#c6c6cc]">Otomatik cihaz tanıları ile rapor gönder</span>
              </div>
            </div>
            <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono']">Gönder</span>
          </button>

          {/* Investor Pitch Deck (Prompt 34) */}
          <button
            onClick={() => setIsPitchDeckModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#ffd700]/10 to-[#571bc1]/20 hover:from-[#ffd700]/20 hover:to-[#571bc1]/30 border border-[#ffd700]/30 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Presentation className="w-4 h-4 text-[#ffd700]" />
              <div>
                <span className="text-xs font-semibold text-white block">Yatırımcı Sunumu (Pitch Deck)</span>
                <span className="text-[10px] text-[#c6c6cc]">10 Slaytlık AETHER iş planı & finansal model</span>
              </div>
            </div>
            <span className="text-xs text-[#ffd700] font-['JetBrains_Mono']">10 Slayt</span>
          </button>

          {/* Web3 Cüzdan & NFT Avatar Yöneticisi (Prompt 44) */}
          <button
            onClick={() => setIsWeb3ModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#ffd700]/10 via-[#ff00ea]/10 to-[#00f0ff]/10 hover:opacity-90 border border-[#ffd700]/30 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Wallet className="w-4 h-4 text-[#ffd700]" />
              <div>
                <span className="text-xs font-semibold text-white block">Web3 Cüzdan & NFT Avatar</span>
                <span className="text-[10px] text-[#c6c6cc]">MetaMask/Polygon doğrulanmış VIP çerçevesi</span>
              </div>
            </div>
            <span className="text-[10px] text-[#ffd700] bg-[#ffd700]/10 px-2 py-0.5 rounded-full font-['JetBrains_Mono'] font-bold">
              Web3
            </span>
          </button>

          {/* AI Akıllı Bildirim & Golden Hour (Prompt 46) */}
          <button
            onClick={() => setIsSmartPushModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-[#00f0ff]/20 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#00f0ff]" />
              <div>
                <span className="text-xs font-semibold text-white block">AI Akıllı Push & Golden Hour</span>
                <span className="text-[10px] text-[#c6c6cc]">Kullanıcı aktivitesine göre optimize edilmiş bildirimler</span>
              </div>
            </div>
            <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono']">Zamanlayıcı</span>
          </button>

          {/* Firebase Remote Config & A/B Testing (Prompt 47) */}
          <button
            onClick={() => setIsABTestingModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-[#ff00ea]/30 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Split className="w-4 h-4 text-[#ff00ea]" />
              <div>
                <span className="text-xs font-semibold text-white block">Remote Config & A/B Test</span>
                <span className="text-[10px] text-[#c6c6cc]">Canlı varyant değişimi & dönüşüm istatistikleri</span>
              </div>
            </div>
            <span className="text-[10px] text-[#ff00ea] bg-[#ff00ea]/10 px-2 py-0.5 rounded-full font-['JetBrains_Mono'] font-bold">
              A/B Test
            </span>
          </button>

          {/* Audio toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-2.5">
              {isPlaying ? (
                <Volume2 className="w-4 h-4 text-[#caff33]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#c6c6cc]" />
              )}
              <div>
                <span className="text-xs font-semibold text-white block">{t('settings.audioAmbient')}</span>
                <span className="text-[10px] text-[#c6c6cc]">Web Audio API Ortam Müziği</span>
              </div>
            </div>
            <button
              onClick={handleToggleAudio}
              className={`px-3 py-1 rounded-full text-xs font-['JetBrains_Mono'] font-bold transition-all ${
                isPlaying
                  ? 'bg-[#571bc1] text-[#e9ddff] border border-[#d0bcff]'
                  : 'bg-white/10 text-[#c6c6cc]'
              }`}
            >
              {isPlaying ? 'AÇIK' : 'KAPALI'}
            </button>
          </div>

          {/* Hide Last Seen Privacy Toggle (Prompt 40) */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-2.5">
              {hideLastSeen ? (
                <EyeOff className="w-4 h-4 text-[#ff5e7e]" />
              ) : (
                <Eye className="w-4 h-4 text-[#caff33]" />
              )}
              <div>
                <span className="text-xs font-semibold text-white block">Son Görülmemi Gizle</span>
                <span className="text-[10px] text-[#c6c6cc]">
                  {hideLastSeen
                    ? 'Durumun diğer kullanıcılara gizleniyor'
                    : 'Çevrim içi ve son görülme saatin görünür'}
                </span>
              </div>
            </div>
            <button
              onClick={handleToggleHideLastSeen}
              className={`px-3 py-1 rounded-full text-xs font-['JetBrains_Mono'] font-bold transition-all ${
                hideLastSeen
                  ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                  : 'bg-[#caff33]/20 text-[#caff33] border border-[#caff33]/40'
              }`}
            >
              {hideLastSeen ? 'GİZLİ' : 'AÇIK'}
            </button>
          </div>

          {/* Spotify Live Vibe Integration (Prompt 42) */}
          <button
            onClick={() => setIsSpotifyModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-[#1DB954]/10 hover:bg-[#1DB954]/20 border border-[#1DB954]/30 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Music className="w-4 h-4 text-[#1DB954]" />
              <div>
                <span className="text-xs font-semibold text-white block">Spotify Live Vibe & Aura</span>
                <span className="text-[10px] text-[#c6c6cc]">Canlı çalan şarkıyı profiline yansıt</span>
              </div>
            </div>
            <span className="text-xs text-[#1DB954] font-['JetBrains_Mono']">Senkronize Et</span>
          </button>

          {/* Serverless Cost Optimization & SWR Caching (Prompt 43) */}
          <button
            onClick={() => setIsCostModalOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 border border-[#00f0ff]/30 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Server className="w-4 h-4 text-[#00f0ff]" />
              <div>
                <span className="text-xs font-semibold text-white block">Sunucu Maliyet & SWR Önbellek</span>
                <span className="text-[10px] text-[#c6c6cc]">IndexedDB 3D hafızası & DB okuma tasarrufu</span>
              </div>
            </div>
            <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono']">%78 Tasarruf</span>
          </button>

          {/* KVKK & GDPR Data Hub & Export (Prompt 39) */}
          <button
            onClick={() => setIsDataPrivacyHubOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-[#00f0ff]/10 hover:bg-[#00f0ff]/20 border border-[#00f0ff]/30 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Database className="w-4 h-4 text-[#00f0ff]" />
              <div>
                <span className="text-xs font-semibold text-white block">KVKK & GDPR Veri Merkezi</span>
                <span className="text-[10px] text-[#c6c6cc]">Tüm verilerini indir (.JSON) veya incele</span>
              </div>
            </div>
            <span className="text-xs text-[#00f0ff] font-['JetBrains_Mono'] flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> İndir
            </span>
          </button>

          {/* Legal modal button */}
          <button
            onClick={() => {
              onClose();
              onOpenLegal();
            }}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Shield className="w-4 h-4 text-[#d0bcff]" />
              <div>
                <span className="text-xs font-semibold text-white block">{t('settings.terms')}</span>
                <span className="text-[10px] text-[#c6c6cc]">KVKK, EULA ve AI Moderasyon</span>
              </div>
            </div>
            <span className="text-xs text-[#d0bcff] font-['JetBrains_Mono']">Görüntüle</span>
          </button>

          {/* Delete Account (Apple Store Compliance) */}
          <button
            onClick={() => setIsDeleteAccountOpen(true)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-left transition-colors text-red-300"
          >
            <div className="flex items-center gap-2.5">
              <Trash2 className="w-4 h-4 text-red-400" />
              <div>
                <span className="text-xs font-semibold block">{t('ugc.deleteAccountButton')}</span>
                <span className="text-[10px] text-[#ffdad6]/70">Apple Store Guideline 5.1.1(v) & GDPR</span>
              </div>
            </div>
          </button>

          {/* Reset App Data */}
          <button
            onClick={handleResetData}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-[#93000a]/20 border border-white/5 text-left transition-colors text-[#ffb4ab]"
          >
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-[#ffb4ab]" />
              <div>
                <span className="text-xs font-semibold block">{t('settings.resetData')}</span>
                <span className="text-[10px] text-[#c6c6cc]">Yerel depolamayı ve karakteri temizle</span>
              </div>
            </div>
          </button>
        </div>

        {/* Logout button */}
        <div className="pt-2 border-t border-white/10">
          <button
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full py-3 rounded-xl bg-[#93000a]/40 hover:bg-[#93000a] text-[#ffdad6] font-['Montserrat'] text-xs font-bold transition-all flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            {t('settings.logout')}
          </button>
        </div>
      </div>

      {/* Embedded Modals */}
      <NotificationPermissionModal
        isOpen={isNotificationModalOpen}
        onClose={() => setIsNotificationModalOpen(false)}
        user={user}
      />

      <CapacitorBuildGuideModal
        isOpen={isCapacitorModalOpen}
        onClose={() => setIsCapacitorModalOpen(false)}
      />

      <RevenueCatPaywallModal
        isOpen={isPaywallModalOpen}
        onClose={() => setIsPaywallModalOpen(false)}
        user={user}
      />

      <BlockedUsersModal
        isOpen={isBlockedUsersOpen}
        onClose={() => setIsBlockedUsersOpen(false)}
        user={user}
      />

      <DeleteAccountModal
        isOpen={isDeleteAccountOpen}
        onClose={() => setIsDeleteAccountOpen(false)}
        user={user}
        onAccountDeleted={() => {
          onClose();
          onLogout();
        }}
      />

      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        onClose={() => setIsFeedbackModalOpen(false)}
        user={user}
        currentRoute="settings"
      />

      <PitchDeckModal
        isOpen={isPitchDeckModalOpen}
        onClose={() => setIsPitchDeckModalOpen(false)}
      />

      {user && (
        <DataPrivacyHubModal
          isOpen={isDataPrivacyHubOpen}
          onClose={() => setIsDataPrivacyHubOpen(false)}
          user={user}
          onOpenDeleteAccount={() => setIsDeleteAccountOpen(true)}
        />
      )}

      <SpotifyConnectModal
        isOpen={isSpotifyModalOpen}
        onClose={() => setIsSpotifyModalOpen(false)}
      />

      <ServerlessCostOptimizationModal
        isOpen={isCostModalOpen}
        onClose={() => setIsCostModalOpen(false)}
      />

      {/* Web3 Wallet & NFT Avatar Modal (Prompt 44) */}
      <Web3WalletModal
        isOpen={isWeb3ModalOpen}
        onClose={() => setIsWeb3ModalOpen(false)}
        currentUser={user}
      />

      {/* AI Smart Push & Golden Hour Scheduler Modal (Prompt 46) */}
      <SmartPushSchedulerModal
        isOpen={isSmartPushModalOpen}
        onClose={() => setIsSmartPushModalOpen(false)}
        user={user}
      />

      {/* Firebase Remote Config & A/B Testing Live Dashboard (Prompt 47) */}
      <ABTestingDashboardModal
        isOpen={isABTestingModalOpen}
        onClose={() => setIsABTestingModalOpen(false)}
      />
    </div>
  );
};
