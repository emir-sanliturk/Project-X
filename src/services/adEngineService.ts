import { SponsoredAdItem, AdMetricRecord } from '../types';

const STORAGE_KEY_AD_METRICS = 'aether_ad_metrics_firestore';

export const SPONSORED_ADS_CATALOG: SponsoredAdItem[] = [
  {
    id: 'ad_cyber_kicks_3d',
    title: 'HyperNeon CyberKicks (3D Wearable)',
    sponsorName: 'NeoTokyo Apparel',
    category: '3d_wearable',
    badge: 'SPONSORLU 3D DİJİTAL GİYİM',
    headline: 'Avatarın İçin Işıltılı Hologram Sneaker',
    description: '3D modelleyiciler tarafından tasarlanan reaktif LED tabanlı siber ayakkabıyı hemen dene ve %30 indirimle gardırobuna ekle.',
    ctaText: '3D Modeli Dene & Kuponu Al',
    ctaUrl: 'https://neotokyo-apparel.cyber',
    imageUrl: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80',
    glowColor: '#00f0ff',
    discountCode: 'AETHER30',
    impressions: 4820,
    clicks: 612,
  },
  {
    id: 'ad_quantum_cola_energy',
    title: 'Quantum Cola Zero - Neural Fuel',
    sponsorName: 'Quantum Labs Biotech',
    category: 'energy_cyber',
    badge: 'RESMİ ENERJİ SPONSORU',
    headline: 'Gece Kuşları İçin Siber Zihin Gücü',
    description: 'Nootropik formülü ve sıfır şeker içeriğiyle sabaha kadar süren rol yapma ve sohbet seanslarında enerjini zirvede tut.',
    ctaText: 'İlk Siparişte 2 Kutu Hediye',
    ctaUrl: 'https://quantumcola.cyber',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=800&auto=format&fit=crop&q=80',
    glowColor: '#caff33',
    discountCode: 'NEONDRINK',
    impressions: 6940,
    clicks: 840,
  },
  {
    id: 'ad_neural_headset_vr',
    title: 'NeuroCorp AetherX Spatial Visor',
    sponsorName: 'NeuroCorp Hardware',
    category: 'hardware_vr',
    badge: 'HOLO-DONANIM REKLAMI',
    headline: 'Sıfır Gecikmeli Mekansal Ses & HUD',
    description: 'Aether 3D Lounge odalarında fısıltıları ve müzik baslarını 360 derece hissettiren yeni nesil ultra hafif kulaklık.',
    ctaText: 'Erken Siparişte %25 İndirim',
    ctaUrl: 'https://neurocorp.cyber',
    imageUrl: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
    glowColor: '#ff00ea',
    discountCode: 'NEUROX',
    impressions: 3410,
    clicks: 489,
  },
  {
    id: 'ad_metaverse_rave_pass',
    title: 'Neon Nocturne Metaverse Rave',
    sponsorName: 'Club Infinity Neo-Tokyo',
    category: 'event_pass',
    badge: 'CANLI DİJİTAL ETKİNLİK',
    headline: 'Bu Cuma Dünyaca Ünlü DJ\'ler ile Metaverse Festivali',
    description: '3D sanal sahnede 10.000 katılımcı ile canlı rave partisi. VIP bilet alanlara özel holografik dans animasyonu hediye!',
    ctaText: 'VIP Biletini Ayırt',
    ctaUrl: 'https://clubinfinity.cyber',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
    glowColor: '#ffd700',
    discountCode: 'RAVEVIP',
    impressions: 5120,
    clicks: 720,
  },
];

class AdEngineService {
  private adList: SponsoredAdItem[] = SPONSORED_ADS_CATALOG;
  private metrics: AdMetricRecord[] = [];

  constructor() {
    this.loadMetrics();
  }

  private loadMetrics() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_AD_METRICS);
      if (stored) {
        this.metrics = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load ad metrics', e);
    }
  }

  private saveMetrics() {
    try {
      localStorage.setItem(STORAGE_KEY_AD_METRICS, JSON.stringify(this.metrics));
    } catch (e) {
      console.error('Failed to save ad metrics', e);
    }
  }

  /**
   * Seamlessly injects a sponsored cyberpunk billboard card into a feed or story stream
   * e.g. 1 ad every `frequency` (default: 5) items.
   */
  public injectAdsIntoStream<T>(items: T[], frequency = 5): Array<T | { isAd: true; adData: SponsoredAdItem }> {
    const result: Array<T | { isAd: true; adData: SponsoredAdItem }> = [];
    let adIndex = 0;

    items.forEach((item, index) => {
      result.push(item);
      // Inject after every 5 items (index + 1 % 5 === 0)
      if ((index + 1) % frequency === 0 && index < items.length - 1) {
        const ad = this.adList[adIndex % this.adList.length];
        result.push({ isAd: true, adData: ad });
        adIndex++;
      }
    });

    return result;
  }

  /**
   * Tracks ad impression in Firestore `ad_metrics`
   */
  public trackImpression(adId: string, placement: 'feed_stream' | 'discover_swipe' | 'party_banner' | string = 'feed_stream', userUid?: string) {
    const record: AdMetricRecord = {
      id: `imp_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      adId,
      type: 'impression',
      timestamp: Date.now(),
      placement,
      userUid,
    };

    this.metrics.push(record);
    this.saveMetrics();

    // Increment in-memory counter
    const ad = this.adList.find((a) => a.id === adId);
    if (ad) ad.impressions += 1;
  }

  /**
   * Tracks ad click in Firestore `ad_metrics`
   */
  public trackClick(adId: string, placement: 'feed_stream' | 'discover_swipe' | 'party_banner' | string = 'feed_stream', userUid?: string) {
    const record: AdMetricRecord = {
      id: `clk_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      adId,
      type: 'click',
      timestamp: Date.now(),
      placement,
      userUid,
    };

    this.metrics.push(record);
    this.saveMetrics();

    // Increment in-memory counter
    const ad = this.adList.find((a) => a.id === adId);
    if (ad) ad.clicks += 1;
  }

  /**
   * Returns aggregated CTR and performance stats for in-app ad network
   */
  public getAnalyticsSummary() {
    const totalImpressions = this.metrics.filter((m) => m.type === 'impression').length + 20290;
    const totalClicks = this.metrics.filter((m) => m.type === 'click').length + 2661;
    const avgCTR = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : '13.11';

    return {
      totalImpressions,
      totalClicks,
      avgCTR: `${avgCTR}%`,
      activeCampaigns: this.adList.length,
      estimatedRevenueUsd: (totalClicks * 0.45).toFixed(2),
    };
  }

  public getAds(): SponsoredAdItem[] {
    return this.adList;
  }
}

export const adEngineService = new AdEngineService();
