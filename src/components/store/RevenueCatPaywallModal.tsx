import React, { useState } from 'react';
import { UserProfile, VIPPlanPackage } from '../../types';
import {
  revenueCatService,
  REVENUECAT_PACKAGES,
  REVENUECAT_COIN_PACKAGES,
} from '../../services/revenueCatService';
import { remoteConfigService } from '../../services/remoteConfigService';
import {
  Crown,
  Sparkles,
  Check,
  Zap,
  Coins,
  ShieldCheck,
  RotateCw,
  X,
  CreditCard,
  Flame,
  Star,
  Layers,
} from 'lucide-react';

interface RevenueCatPaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  initialTab?: 'vip' | 'coins';
}

export const RevenueCatPaywallModal: React.FC<RevenueCatPaywallModalProps> = ({
  isOpen,
  onClose,
  user,
  initialTab = 'vip',
}) => {
  const [activeTab, setActiveTab] = useState<'vip' | 'coins'>(initialTab);
  const [selectedVipPkg, setSelectedVipPkg] = useState<VIPPlanPackage>(
    REVENUECAT_PACKAGES.find((p) => p.popular) || REVENUECAT_PACKAGES[0]
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultStatus, setResultStatus] = useState<{ success: boolean; message: string } | null>(null);

  if (!isOpen) return null;

  const handlePurchaseVip = async () => {
    setIsProcessing(true);
    setResultStatus(null);

    const result = await revenueCatService.purchaseVIPPlan(selectedVipPkg, user);
    setIsProcessing(false);
    setResultStatus(result);

    if (result.success) {
      remoteConfigService.logExperimentConversion();
      setTimeout(() => {
        onClose();
      }, 2500);
    }
  };

  const handlePurchaseCoinPack = async (coinPack: (typeof REVENUECAT_COIN_PACKAGES)[0]) => {
    setIsProcessing(true);
    setResultStatus(null);

    const result = await revenueCatService.purchaseCoins(coinPack, user);
    setIsProcessing(false);
    setResultStatus(result);

    if (result.success) {
      setTimeout(() => {
        onClose();
      }, 2000);
    }
  };

  const handleRestorePurchases = async () => {
    setIsProcessing(true);
    const result = await revenueCatService.restorePurchases(user);
    setIsProcessing(false);
    setResultStatus({
      success: result.restored,
      message: result.message,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-2xl bg-[#141318] border border-[#ffd700]/30 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(255,215,0,0.25),0_0_80px_rgba(87,27,193,0.3)] max-h-[90vh] overflow-y-auto scrollbar-none">
        {/* Glow Spheres */}
        <div className="absolute top-0 right-1/4 w-60 h-60 bg-[#ffd700]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-[#571bc1]/25 rounded-full blur-[100px] pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#c6c6cc] hover:text-white transition z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="flex flex-col items-center text-center gap-2 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#ffd700] via-[#ffaa00] to-[#571bc1] p-0.5 shadow-[0_0_30px_rgba(255,215,0,0.4)] flex items-center justify-center">
            <div className="w-full h-full bg-[#131314] rounded-[14px] flex items-center justify-center">
              <Crown className="w-8 h-8 text-[#ffd700] animate-pulse" />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide flex items-center gap-2">
            <span>AETHER VIP ELITE PASS</span>
          </h2>
          <p className="text-xs md:text-sm text-[#c6c6cc] max-w-md">
            Siber evrenin tüm sınırlarını kaldır. Sınırsız AI rol yapma sohbeti, absürt 3D kıyafetler ve altın neon hologram!
          </p>
        </div>

        {/* Tab Switcher: VIP Plans vs Coin Packs */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="flex items-center bg-white/5 p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab('vip')}
              className={`px-5 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-bold transition flex items-center gap-1.5 ${
                activeTab === 'vip'
                  ? 'bg-gradient-to-r from-[#ffd700] to-[#ffaa00] text-black shadow-md'
                  : 'text-[#c6c6cc] hover:text-white'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>VIP Elite Abonelik</span>
            </button>

            <button
              onClick={() => setActiveTab('coins')}
              className={`px-5 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-bold transition flex items-center gap-1.5 ${
                activeTab === 'coins'
                  ? 'bg-gradient-to-r from-[#571bc1] to-[#d0bcff] text-white shadow-md'
                  : 'text-[#c6c6cc] hover:text-white'
              }`}
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Nebula Coin Paketleri</span>
            </button>
          </div>
        </div>

        {/* Tab 1: VIP Subscription Packages */}
        {activeTab === 'vip' && (
          <div className="space-y-4">
            {/* VIP Package Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {REVENUECAT_PACKAGES.map((pkg) => {
                const isSelected = selectedVipPkg.id === pkg.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => setSelectedVipPkg(pkg)}
                    className={`relative p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#ffd700]/15 to-[#571bc1]/20 border-[#ffd700] shadow-[0_0_25px_rgba(255,215,0,0.3)] scale-[1.02]'
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#ffd700] to-[#ffaa00] text-black text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-md uppercase font-['JetBrains_Mono']">
                        En Popüler
                      </div>
                    )}

                    <div>
                      <span className="text-[11px] font-['JetBrains_Mono'] text-[#ffd700] font-bold block mb-1">
                        {pkg.badge}
                      </span>
                      <h4 className="text-base font-bold text-white mb-0.5">{pkg.name}</h4>
                      <p className="text-[11px] text-[#c6c6cc] mb-3">{pkg.tagline}</p>

                      <div className="text-xl font-extrabold text-white font-['JetBrains_Mono'] mb-3">
                        {pkg.price}
                      </div>

                      <div className="space-y-1.5 text-[11px] text-[#e5e2e2] text-left">
                        {pkg.features.slice(0, 4).map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-[#ffd700] flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33] font-bold">
                        +{pkg.bonusCoins.toLocaleString()} NC
                      </span>
                      <div
                        className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                          isSelected
                            ? 'border-[#ffd700] bg-[#ffd700] text-black'
                            : 'border-white/30 bg-transparent'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Package Details & Buy Button */}
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 mt-4">
              <div className="text-left w-full md:w-auto">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-[#ffd700] fill-[#ffd700]" />
                  <span className="text-sm font-bold text-white">
                    Seçilen: {selectedVipPkg.name}
                  </span>
                  <span className="text-xs text-[#ffd700] font-['JetBrains_Mono']">
                    ({selectedVipPkg.price})
                  </span>
                </div>
                <p className="text-[11px] text-[#c6c6cc] mt-0.5">
                  RevenueCat & Stripe Güvenli Ödeme Altyapısı ile anında aktifleşir. İstediğin zaman iptal edebilirsin.
                </p>
              </div>

              <button
                id="revenuecat-subscribe-btn"
                onClick={handlePurchaseVip}
                disabled={isProcessing}
                className="w-full md:w-auto py-3.5 px-8 rounded-2xl hover:opacity-95 text-black font-extrabold text-sm flex items-center justify-center gap-2 transition active:scale-95 disabled:opacity-50 flex-shrink-0"
                style={{
                  backgroundColor: remoteConfigService.getString('vip_button_color') || '#ffd700',
                  boxShadow: `0 0 30px ${remoteConfigService.getString('vip_button_color') || '#ffd700'}80`,
                }}
              >
                <Crown className="w-4 h-4 text-black fill-black" />
                <span>
                  {isProcessing
                    ? 'Ödeme Doğrulanıyor...'
                    : remoteConfigService.getString('vip_button_text') || 'VIP Elite Ol'}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Nebula Coin Packages */}
        {activeTab === 'coins' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {REVENUECAT_COIN_PACKAGES.map((coinPack) => (
              <div
                key={coinPack.id}
                className="relative p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#d0bcff]/50 flex flex-col justify-between text-center transition hover:scale-[1.02]"
              >
                {coinPack.popular && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-[#571bc1] text-[#d0bcff] border border-[#d0bcff]/40 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase font-['JetBrains_Mono']">
                    Fırsat
                  </div>
                )}

                <div>
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-[#571bc1]/30 border border-[#d0bcff]/30 flex items-center justify-center mb-3 text-2xl">
                    🪙
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{coinPack.name}</h4>
                  <div className="text-xl font-extrabold text-[#d0bcff] font-['JetBrains_Mono'] mb-1">
                    {coinPack.coins.toLocaleString()} NC
                  </div>
                  {coinPack.bonus && (
                    <span className="text-[10px] text-[#caff33] font-['JetBrains_Mono'] block mb-2">
                      {coinPack.bonus}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handlePurchaseCoinPack(coinPack)}
                  disabled={isProcessing}
                  className="mt-4 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs font-['JetBrains_Mono'] transition flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  <span>{coinPack.price} ile Satın Al</span>
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Status Message Overlay */}
        {resultStatus && (
          <div
            className={`mt-4 p-3.5 rounded-2xl text-center text-xs font-['JetBrains_Mono'] animate-fadeIn ${
              resultStatus.success
                ? 'bg-[#caff33]/10 border border-[#caff33]/40 text-[#caff33]'
                : 'bg-red-500/10 border border-red-500/40 text-red-300'
            }`}
          >
            {resultStatus.message}
          </div>
        )}

        {/* Footer: Restore Purchases & Security */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#c6c6cc]">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#caff33]" />
            <span>256-Bit SSL & RevenueCat Güvenli Ödeme Doğrulaması</span>
          </div>

          <button
            onClick={handleRestorePurchases}
            disabled={isProcessing}
            className="flex items-center gap-1 text-[#d0bcff] hover:text-white font-['JetBrains_Mono'] transition hover:underline"
          >
            <RotateCw className="w-3 h-3" />
            <span>Satın Alımları Geri Yükle</span>
          </button>
        </div>
      </div>
    </div>
  );
};
