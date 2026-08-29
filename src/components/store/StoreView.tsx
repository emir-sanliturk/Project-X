import React, { useState, useEffect } from 'react';
import { UserProfile, StoreItem } from '../../types';
import { STORE_ITEMS } from '../../data/mockData';
import { firebaseAuth } from '../../services/firebase';
import { revenueCatService } from '../../services/revenueCatService';
import { gamificationService } from '../../services/gamificationService';
import { remoteConfigService } from '../../services/remoteConfigService';
import { RevenueCatPaywallModal } from './RevenueCatPaywallModal';
import { DailyQuestsPanel } from '../gamification/DailyQuestsPanel';
import { DailyBonusModal } from '../gamification/DailyBonusModal';
import {
  Sparkles,
  Coins,
  Crown,
  Check,
  ShoppingBag,
  Zap,
  Package,
  Layers,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Trophy,
  Flame,
} from 'lucide-react';

interface StoreViewProps {
  user: UserProfile;
  onEquipItem: (itemId: string) => void;
  onNavigateToAvatarCreator: () => void;
  onNavigateAction?: (category: 'swipe' | 'story' | 'chat') => void;
}

export const StoreView: React.FC<StoreViewProps> = ({
  user,
  onEquipItem,
  onNavigateToAvatarCreator,
  onNavigateAction,
}) => {
  const [activeTab, setActiveTab] = useState<'store' | 'inventory' | 'quests'>('store');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [purchaseStatus, setPurchaseStatus] = useState<{ id: string; message: string; success: boolean } | null>(null);
  const [isPaywallOpen, setIsPaywallOpen] = useState(false);
  const [paywallTab, setPaywallTab] = useState<'vip' | 'coins'>('vip');
  const [isDailyBonusOpen, setIsDailyBonusOpen] = useState(false);
  const [streakData, setStreakData] = useState(gamificationService.getStreakData(user.uid));

  // Check VIP Subscription Expiry Status (Prompt 16)
  useEffect(() => {
    revenueCatService.checkSubscriptionStatus(user);
    setStreakData(gamificationService.getStreakData(user.uid));
  }, [user]);

  const handlePurchase = (item: StoreItem) => {
    const res = firebaseAuth.purchaseItem(item.id, item.price);
    setPurchaseStatus({
      id: item.id,
      message: res.message,
      success: res.success,
    });
    setTimeout(() => {
      setPurchaseStatus(null);
    }, 3500);
  };

  const handleOpenVipPaywall = () => {
    setPaywallTab('vip');
    setIsPaywallOpen(true);
  };

  const handleOpenCoinPacks = () => {
    setPaywallTab('coins');
    setIsPaywallOpen(true);
  };

  const filteredStoreItems = STORE_ITEMS.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const ownedItems = STORE_ITEMS.filter((item) => user.inventory.includes(item.id));

  return (
    <div className="relative min-h-screen w-full flex flex-col pt-16 pb-28 md:pb-24 px-4 md:px-8 bg-[#131314] overflow-x-hidden font-['Inter']">
      {/* Mesh Background */}
      <div className="absolute inset-0 z-0 bg-radial from-[#571bc1]/15 via-[#131314] to-[#131314] pointer-events-none" />
      <div className="absolute top-10 right-1/4 w-80 h-80 bg-[#d0bcff]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Profile Section */}
      <section className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center gap-3 pt-4 pb-6">
        <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full p-1 group">
          {/* Rotating halo */}
          <div className="absolute inset-[-4px] rounded-full bg-[conic-gradient(from_0deg,#d0bcff,#571bc1,#caff33,#d0bcff)] opacity-80 blur-[2px] animate-[spin_6s_linear_infinite]" />

          <div className="relative w-full h-full rounded-full overflow-hidden bg-[#1c1b1c] z-10 border border-white/20">
            <img
              src={user.photoURL}
              alt={user.displayName}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* VIP Badge */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#1c1b1c] border border-[#d0bcff] rounded-full px-3 py-0.5 flex items-center gap-1 shadow-[0_0_15px_rgba(208,188,255,0.5)] z-20">
            <span className="w-1.5 h-1.5 rounded-full bg-[#caff33] shadow-[0_0_6px_#caff33]" />
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#d0bcff] font-bold tracking-widest uppercase">
              {user.is_vip ? 'VIP ELITE' : 'VIP'}
            </span>
          </div>
        </div>

        <div className="mt-2">
          <h2 className="font-['Montserrat'] text-xl md:text-2xl font-bold text-white tracking-wide">
            @{user.displayName}
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div className="bg-white/5 border border-white/10 rounded-full py-1.5 px-4 backdrop-blur-sm flex items-center gap-2">
              <Coins className="w-4 h-4 text-[#d0bcff]" />
              <span className="font-['JetBrains_Mono'] text-xs text-white font-bold">
                {user.nebula_coins.toLocaleString()} Nebula Coins
              </span>
            </div>

            {/* Quick Coin Booster */}
            <button
              onClick={handleOpenCoinPacks}
              className="bg-[#571bc1]/40 hover:bg-[#571bc1] border border-[#d0bcff]/40 text-[#d0bcff] hover:text-white text-xs font-['JetBrains_Mono'] px-3.5 py-1.5 rounded-full transition-all active:scale-95 shadow-[0_0_10px_rgba(87,27,193,0.3)] flex items-center gap-1"
              title="Nebula Coin Paketleri"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>+NC Satın Al</span>
            </button>
          </div>
        </div>
      </section>

      {/* Premium VIP Banner */}
      <section className="relative z-10 max-w-4xl mx-auto w-full mb-8">
        <div className="relative overflow-hidden rounded-2xl md:rounded-3xl border border-[#d0bcff]/30 p-6 md:p-8 bg-gradient-to-br from-[#2a2a2b]/80 via-[#1c1b1c]/90 to-[#0e0e0f] shadow-[0_0_40px_rgba(87,27,193,0.25)] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#571bc1]/20 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 mb-2 px-2.5 py-0.5 rounded-full bg-[#571bc1]/40 border border-[#d0bcff]/30 text-[#d0bcff] text-[10px] font-['JetBrains_Mono'] font-bold tracking-widest uppercase">
              <Crown className="w-3.5 h-3.5 text-[#caff33]" />
              {user.is_vip ? `VIP ELITE AKTİF (${user.vip_plan ? user.vip_plan.toUpperCase() : 'PASS'})` : 'VIP ELITE AYRICALIĞI'}
            </div>
            <h3 className="font-['Montserrat'] text-xl md:text-2xl font-bold text-white mb-1.5">
              {user.is_vip ? 'Ayrıcalıklı Statünüz Devrede' : 'VIP Elite Üye Ol'}
            </h3>
            <p className="font-['Inter'] text-xs md:text-sm text-[#c6c6cc] max-w-md leading-relaxed">
              Sınırları kaldır. Sınırsız Swipe, Profil Boost, +5,000 Nebula Coin ve efsanevi Aura efektlerine anında erişim.
            </p>
          </div>

          <button
            onClick={handleOpenVipPaywall}
            className={`relative z-10 px-8 py-3.5 rounded-full font-['Montserrat'] font-bold text-xs md:text-sm tracking-wider uppercase transition-all whitespace-nowrap active:scale-95 flex-shrink-0 flex items-center gap-2 ${
              user.is_vip
                ? 'bg-white/10 text-[#caff33] border border-[#caff33]/40 shadow-[0_0_15px_rgba(202,255,51,0.2)] hover:bg-white/20'
                : 'hover:opacity-95 text-black'
            }`}
            style={
              !user.is_vip
                ? {
                    backgroundColor: remoteConfigService.getString('vip_button_color') || '#ffd700',
                    boxShadow: `0 0 25px ${remoteConfigService.getString('vip_button_color') || '#ffd700'}90`,
                  }
                : undefined
            }
          >
            <Crown className={`w-4 h-4 ${user.is_vip ? 'text-[#caff33]' : 'text-black'}`} />
            <span>
              {user.is_vip
                ? 'VIP YÖNET / YENİLE'
                : remoteConfigService.getString('vip_button_text') || 'VIP ELITE ÜYE OL'}
            </span>
          </button>
        </div>
      </section>

      {/* Notification Toast */}
      {purchaseStatus && (
        <div
          className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl border backdrop-blur-2xl text-xs md:text-sm font-['Inter'] font-semibold shadow-[0_10px_35px_rgba(0,0,0,0.8)] flex items-center gap-2 animate-fadeIn ${
            purchaseStatus.success
              ? 'bg-[#571bc1]/90 border-[#d0bcff] text-white shadow-[0_0_25px_rgba(208,188,255,0.4)]'
              : 'bg-[#93000a]/90 border-[#ffb4ab] text-white'
          }`}
        >
          <Sparkles className="w-4 h-4 text-[#caff33]" />
          {purchaseStatus.message}
        </div>
      )}

      {/* Main Tabs (Store vs Inventory) */}
      <section className="relative z-10 max-w-4xl mx-auto w-full">
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-3">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('store')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-['JetBrains_Mono'] font-bold transition-all ${
                activeTab === 'store'
                  ? 'bg-[#571bc1] text-white shadow-[0_0_15px_rgba(87,27,193,0.5)]'
                  : 'text-[#c6c6cc] hover:bg-white/5'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-[#d0bcff]" />
              Kozmetik Mağaza
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-['JetBrains_Mono'] font-bold transition-all ${
                activeTab === 'inventory'
                  ? 'bg-[#571bc1] text-white shadow-[0_0_15px_rgba(87,27,193,0.5)]'
                  : 'text-[#c6c6cc] hover:bg-white/5'
              }`}
            >
              <Package className="w-4 h-4 text-[#d0bcff]" />
              Envanterim ({ownedItems.length})
            </button>
            <button
              onClick={() => setActiveTab('quests')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-['JetBrains_Mono'] font-bold transition-all ${
                activeTab === 'quests'
                  ? 'bg-[#571bc1] text-white shadow-[0_0_15px_rgba(87,27,193,0.5)]'
                  : 'text-[#c6c6cc] hover:bg-white/5'
              }`}
            >
              <Trophy className="w-4 h-4 text-[#ffaa00]" />
              Görevler & Seri
            </button>
          </div>

          {activeTab === 'store' && (
            <div className="hidden sm:flex items-center gap-1">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 rounded-lg text-xs font-['JetBrains_Mono'] ${
                  selectedCategory === 'all' ? 'text-[#d0bcff] bg-white/10' : 'text-[#c6c6cc]'
                }`}
              >
                Tümü
              </button>
              <button
                onClick={() => setSelectedCategory('clothing')}
                className={`px-3 py-1 rounded-lg text-xs font-['JetBrains_Mono'] ${
                  selectedCategory === 'clothing' ? 'text-[#d0bcff] bg-white/10' : 'text-[#c6c6cc]'
                }`}
              >
                Kıyafet
              </button>
              <button
                onClick={() => setSelectedCategory('aura')}
                className={`px-3 py-1 rounded-lg text-xs font-['JetBrains_Mono'] ${
                  selectedCategory === 'aura' ? 'text-[#d0bcff] bg-white/10' : 'text-[#c6c6cc]'
                }`}
              >
                Aura
              </button>
              <button
                onClick={() => setSelectedCategory('bubble')}
                className={`px-3 py-1 rounded-lg text-xs font-['JetBrains_Mono'] ${
                  selectedCategory === 'bubble' ? 'text-[#d0bcff] bg-white/10' : 'text-[#c6c6cc]'
                }`}
              >
                Balon
              </button>
            </div>
          )}
        </div>

        {/* Store Grid */}
        {activeTab === 'store' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredStoreItems.map((item) => {
              const isOwned = user.inventory.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-[#1c1b1c]/80 backdrop-blur-xl border border-white/15 rounded-2xl p-4 flex flex-col justify-between shadow-lg hover:border-[#d0bcff]/40 transition-all group"
                >
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc] uppercase tracking-wider">
                        {item.categoryLabel}
                      </span>
                      <span
                        className={`text-[9px] font-['JetBrains_Mono'] px-2 py-0.5 rounded font-bold uppercase ${
                          item.rarity === 'legendary'
                            ? 'bg-[#ec4899]/30 text-[#ec4899] border border-[#ec4899]/40'
                            : item.rarity === 'epic'
                            ? 'bg-[#571bc1]/40 text-[#d0bcff] border border-[#d0bcff]/40'
                            : 'bg-white/10 text-white'
                        }`}
                      >
                        {item.rarity}
                      </span>
                    </div>

                    {/* Item Image Showcase */}
                    <div className="aspect-square rounded-xl overflow-hidden relative mb-3 bg-black/40 border border-white/5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-2 left-2 right-2">
                        <p className="font-['Montserrat'] text-sm font-bold text-white drop-shadow">
                          {item.title}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[#c6c6cc] font-['Inter'] mb-4 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Purchase or Owned Button */}
                  {isOwned ? (
                    <button
                      onClick={() => onEquipItem(item.id)}
                      className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-[#571bc1]/40 border border-white/20 text-[#caff33] font-['JetBrains_Mono'] text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Sahipsiniz - Karakterde Kuşan
                    </button>
                  ) : (
                    <button
                      onClick={() => handlePurchase(item)}
                      className="w-full py-2.5 rounded-xl bg-[#571bc1] hover:bg-[#6e25ed] text-white font-['JetBrains_Mono'] text-xs font-bold shadow-[0_0_15px_rgba(87,27,193,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <span>SATIN AL</span>
                      <span className="text-[#caff33]">{item.price.toLocaleString()} NC</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Inventory View */}
        {activeTab === 'inventory' && (
          <div className="space-y-6">
            {ownedItems.length === 0 ? (
              <div className="p-12 text-center bg-white/5 rounded-2xl border border-white/10">
                <Package className="w-12 h-12 text-[#c6c6cc] mx-auto mb-3 opacity-50" />
                <p className="text-sm text-[#c6c6cc]">Envanterinizde henüz eşya bulunmuyor.</p>
                <button
                  onClick={() => setActiveTab('store')}
                  className="mt-4 px-6 py-2 bg-[#571bc1] text-white rounded-xl text-xs font-['JetBrains_Mono'] font-bold"
                >
                  Mağazayı Keşfet
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {ownedItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#1c1b1c] rounded-2xl border border-[#d0bcff]/30 flex items-center gap-4 shadow-md"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 rounded-xl object-cover bg-black border border-white/10 flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] font-['JetBrains_Mono'] text-[#d0bcff] uppercase">
                        {item.categoryLabel}
                      </span>
                      <h4 className="text-sm font-bold text-white truncate font-['Montserrat']">
                        {item.title}
                      </h4>
                      <button
                        onClick={() => {
                          onEquipItem(item.id);
                          onNavigateToAvatarCreator();
                        }}
                        className="mt-2 text-[11px] font-['JetBrains_Mono'] text-[#caff33] hover:underline font-bold flex items-center gap-1"
                      >
                        Karakteri Düzenle <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Quests & Streak View (Prompt 24) */}
        {activeTab === 'quests' && (
          <div className="space-y-6">
            {/* Daily Streak Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#571bc1]/30 via-[#1c1b1c] to-[#ffaa00]/20 border border-[#d0bcff]/40 shadow-[0_0_30px_rgba(87,27,193,0.3)] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#571bc1] to-[#ffaa00] flex items-center justify-center shadow-[0_0_20px_rgba(255,170,0,0.4)]">
                  <Flame className="w-8 h-8 text-white animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] font-['JetBrains_Mono'] text-[#ffaa00] font-bold uppercase tracking-wider">
                    Giriş Serisi (Streak)
                  </span>
                  <h3 className="text-lg font-bold font-['Montserrat'] text-white">
                    {streakData.currentStreak}. Gün Serisi Aktif 🔥
                  </h3>
                  <p className="text-xs text-[#c6c6cc]">
                    7 gün boyunca her gün girerek Genesis Flame rozetini ve 1.000 NC bonusunu kap!
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsDailyBonusOpen(true)}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-[#571bc1] to-[#ffaa00] text-black font-['Montserrat'] font-bold text-xs shadow-[0_0_20px_rgba(255,170,0,0.5)] hover:opacity-90 active:scale-95 transition-all whitespace-nowrap"
              >
                {streakData.canClaimToday ? '⚡ Günlük Bonusu Al' : '✓ Bugünün Bonusu Alındı'}
              </button>
            </div>

            {/* Daily Quests List */}
            <DailyQuestsPanel
              userUid={user.uid}
              onQuestClaimed={() => {
                // updates automatically via auth/gamification
              }}
              onNavigateAction={onNavigateAction}
            />
          </div>
        )}
      </section>

      {/* Daily Bonus Streak Modal (Prompt 24) */}
      <DailyBonusModal
        isOpen={isDailyBonusOpen}
        onClose={() => {
          setIsDailyBonusOpen(false);
          setStreakData(gamificationService.getStreakData(user.uid));
        }}
        streakData={streakData}
        onBonusClaimed={() => {
          setStreakData(gamificationService.getStreakData(user.uid));
        }}
      />

      {/* RevenueCat & Stripe VIP / Coins Paywall Modal (Prompt 16) */}
      <RevenueCatPaywallModal
        isOpen={isPaywallOpen}
        onClose={() => setIsPaywallOpen(false)}
        user={user}
        initialTab={paywallTab}
      />
    </div>
  );
};
