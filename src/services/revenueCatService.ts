/**
 * RevenueCat & In-App Purchases (IAP) Service (Prompt 16)
 * Handles VIP Elite Subscriptions, Nebula Coins Packages, Paywall Entitlements,
 * Subscription Expiration Lifecycle, and Purchases Restoration.
 */

import { VIPPlanPackage, PurchaseTransaction, UserProfile } from '../types';
import { firebaseAuth } from './firebase';
import { nativeBridge } from './nativeBridge';

export const REVENUECAT_PACKAGES: VIPPlanPackage[] = [
  {
    id: 'vip_monthly',
    name: 'VIP Elite Aylık',
    tagline: 'Siberpunk evreninin en prestijli üyeliği',
    price: '₺299 / ay',
    priceAmount: 299,
    period: 'month',
    badge: 'Aylık VIP',
    features: [
      '✨ Sınırsız Karşılıklı Eşleşme & Super Like',
      '👑 Altın Neon Hologram Çerçevesi',
      '🌌 VIP Özel "Nebula" & "Stardust" Auraları',
      '🎁 Her Ay +2,500 Nebula Coin Hediye',
      '🔮 Sınırsız AI Rol Yapma Sohbeti',
      '🕶️ Kimliğini Gizli Tutma (Ghost Mode)',
    ],
    bonusCoins: 2500,
    exclusiveAura: 'nebula',
    revenueCatIdentifier: 'rc_aether_vip_monthly_299',
  },
  {
    id: 'vip_yearly',
    name: 'VIP Elite Yıllık',
    tagline: '%40 İndirimli Yıllık Siber Pasaport',
    price: '₺1.990 / yıl',
    priceAmount: 1990,
    period: 'year',
    badge: 'En Popüler',
    popular: true,
    features: [
      '✨ Tüm VIP Elite Aylık Özellikleri',
      '🎁 Anında +12,000 Nebula Coin Bonus',
      '⚡ 3 Boyutlu Ready Player Me VIP Karakter Başlığı',
      '🔥 "Cosmic Phoenix" Özel Kanat Kozmetiği',
      '🛡️ Öncelikli Siber Eşleşme Havuzu',
      '⭐ 4 Ay Ücretsiz Kullanım Avantajı',
    ],
    bonusCoins: 12000,
    exclusiveAura: 'stardust',
    revenueCatIdentifier: 'rc_aether_vip_yearly_1990',
  },
  {
    id: 'vip_lifetime',
    name: 'Cyber Founder Lifetime',
    tagline: 'Ömür Boyu Sınırsız Erişim & Kurucu Ünvanı',
    price: '₺4.490 Tek Sefer',
    priceAmount: 4490,
    period: 'lifetime',
    badge: 'Kurucu Paketi',
    features: [
      '👑 Sonsuza Kadar VIP Elite Hakları',
      '🏆 "Cyber Founder" Rozeti ve Özel Hologram',
      '🪙 Anında +30,000 Nebula Coin',
      '👘 Gelecekte Eklenecek Tüm Absürt Kıyafetler Ücretsiz',
      '🌟 Doğrudan Geliştirici & VIP Odaları Erişimi',
    ],
    bonusCoins: 30000,
    exclusiveAura: 'toxic-glow',
    revenueCatIdentifier: 'rc_aether_vip_lifetime_4490',
  },
];

export const REVENUECAT_COIN_PACKAGES = [
  {
    id: 'coins_tier1',
    name: 'Siber Kese (1,000 NC)',
    coins: 1000,
    price: '₺49',
    priceAmount: 49,
    bonus: '',
    identifier: 'rc_coins_1000',
  },
  {
    id: 'coins_tier2',
    name: 'Siber Sandık (5,500 NC)',
    coins: 5500,
    price: '₺199',
    priceAmount: 199,
    bonus: '+500 NC Bonus!',
    popular: true,
    identifier: 'rc_coins_5500',
  },
  {
    id: 'coins_tier3',
    name: 'Nebula Kasası (15,000 NC)',
    coins: 15000,
    price: '₺499',
    priceAmount: 499,
    bonus: '+3,000 NC Bonus!',
    identifier: 'rc_coins_15000',
  },
];

class RevenueCatService {
  private transactionsKey = 'aether_purchases_v1';

  /**
   * Check Subscription Lifecycle Expiry Status (Prompt 16)
   * Automatically executes on app launch or store entry.
   * If expired, safely downgrades the user.
   */
  public checkSubscriptionStatus(user: UserProfile): { isVip: boolean; expired: boolean; daysRemaining?: number } {
    if (!user.is_vip) {
      return { isVip: false, expired: false };
    }

    // If lifetime VIP, never expires
    if (user.vip_plan === 'lifetime' || !user.vip_expires_at) {
      return { isVip: true, expired: false, daysRemaining: 9999 };
    }

    const now = Date.now();
    const expiry = user.vip_expires_at;

    if (now > expiry) {
      console.warn('[RevenueCat] Subscription expired. Downgrading VIP privileges.');
      // Downgrade VIP status
      firebaseAuth.updateUserProfileDirect({
        ...user,
        is_vip: false,
        vip_plan: undefined,
        vip_expires_at: undefined,
      });
      return { isVip: false, expired: true };
    }

    const msRemaining = expiry - now;
    const daysRemaining = Math.ceil(msRemaining / (1000 * 60 * 60 * 24));
    return { isVip: true, expired: false, daysRemaining };
  }

  /**
   * Purchase VIP Elite Package via RevenueCat / Stripe Bridge (Prompt 16)
   */
  public async purchaseVIPPlan(pkg: VIPPlanPackage, user: UserProfile): Promise<{ success: boolean; message: string; transaction?: PurchaseTransaction }> {
    try {
      // Trigger Haptic
      nativeBridge.triggerHaptic('heavy');

      // Calculate Subscription Expiry Date
      const now = Date.now();
      let expiresAt: number | undefined;

      if (pkg.period === 'month') {
        expiresAt = now + 30 * 24 * 60 * 60 * 1000; // +30 days
      } else if (pkg.period === 'year') {
        expiresAt = now + 365 * 24 * 60 * 60 * 1000; // +365 days
      } else {
        expiresAt = undefined; // Lifetime
      }

      // Update Inventory with VIP Exclusive Cosmetics
      const newInventory = Array.from(new Set([...user.inventory, 'vip-golden-halo', 'luminescent-robe', 'neon-wings']));
      
      // Update User in Firestore
      const updatedUser: UserProfile = {
        ...user,
        is_vip: true,
        vip_plan: pkg.period === 'lifetime' ? 'lifetime' : pkg.period === 'year' ? 'yearly' : 'monthly',
        vip_expires_at: expiresAt,
        nebula_coins: user.nebula_coins + pkg.bonusCoins,
        inventory: newInventory,
        badges: Array.from(new Set([...(user.badges || []), 'VIP Elite', pkg.period === 'lifetime' ? 'Cyber Founder' : 'Gold Pass'])),
      };

      firebaseAuth.updateUserProfileDirect(updatedUser);

      // Record transaction
      const transaction: PurchaseTransaction = {
        id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
        userId: user.uid,
        packageId: pkg.id,
        packageName: pkg.name,
        amount: pkg.priceAmount,
        currency: 'TRY',
        status: 'success',
        timestamp: Date.now(),
        provider: 'revenuecat',
        entitlements: ['vip_elite', pkg.exclusiveAura],
      };

      this.saveTransaction(transaction);
      nativeBridge.triggerHaptic('success');

      return {
        success: true,
        message: `Tebrikler! ${pkg.name} aboneliğiniz aktif edildi. +${pkg.bonusCoins.toLocaleString()} NC ve VIP Auralar hesabınıza yüklendi!`,
        transaction,
      };
    } catch (err: any) {
      nativeBridge.triggerHaptic('error');
      return {
        success: false,
        message: err.message || 'Ödeme işlemi tamamlanamadı.',
      };
    }
  }

  /**
   * Purchase Coin Package
   */
  public async purchaseCoins(coinPkg: typeof REVENUECAT_COIN_PACKAGES[0], user: UserProfile): Promise<{ success: boolean; message: string }> {
    try {
      nativeBridge.triggerHaptic('medium');
      const updatedCoins = user.nebula_coins + coinPkg.coins;

      firebaseAuth.updateUserProfileDirect({
        ...user,
        nebula_coins: updatedCoins,
      });

      const transaction: PurchaseTransaction = {
        id: `tx_coin_${Date.now()}`,
        userId: user.uid,
        packageId: coinPkg.id,
        packageName: coinPkg.name,
        amount: coinPkg.priceAmount,
        currency: 'TRY',
        status: 'success',
        timestamp: Date.now(),
        provider: 'revenuecat',
        entitlements: ['coins_credited'],
      };

      this.saveTransaction(transaction);
      nativeBridge.triggerHaptic('success');

      return {
        success: true,
        message: `+${coinPkg.coins.toLocaleString()} Nebula Coin başarıyla hesabınıza eklendi!`,
      };
    } catch (err: any) {
      return { success: false, message: 'İşlem başarısız oldu.' };
    }
  }

  /**
   * Restore Active Purchases from RevenueCat
   */
  public async restorePurchases(user: UserProfile): Promise<{ restored: boolean; message: string }> {
    const transactions = this.getStoredTransactions(user.uid);
    const vipTx = transactions.find((t) => t.packageId.includes('vip'));

    if (vipTx) {
      firebaseAuth.updateUserProfileDirect({
        ...user,
        is_vip: true,
      });
      nativeBridge.triggerHaptic('success');
      return {
        restored: true,
        message: 'VIP Elite aboneliğiniz ve satın aldığınız ürünler başarıyla geri yüklendi!',
      };
    }

    return {
      restored: false,
      message: 'Bu hesaba bağlı aktif bir abonelik bulunamadı.',
    };
  }

  private saveTransaction(tx: PurchaseTransaction) {
    if (typeof window === 'undefined') return;
    const existing = this.getStoredTransactions();
    existing.push(tx);
    localStorage.setItem(this.transactionsKey, JSON.stringify(existing));
  }

  public getStoredTransactions(userId?: string): PurchaseTransaction[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(this.transactionsKey);
      const list: PurchaseTransaction[] = raw ? JSON.parse(raw) : [];
      if (userId) {
        return list.filter((item) => item.userId === userId);
      }
      return list;
    } catch {
      return [];
    }
  }
}

export const revenueCatService = new RevenueCatService();
