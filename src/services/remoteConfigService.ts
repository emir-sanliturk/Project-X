import { RemoteConfigParameters, ABTestExperiment } from '../types';
import { firebaseAuth } from './firebase';

const STORAGE_KEY_REMOTE_CONFIG = 'aether_remote_config_values';
const STORAGE_KEY_AB_EXPERIMENT = 'aether_ab_experiment_metrics';

export const DEFAULT_CONFIG_PARAMS: RemoteConfigParameters = {
  vip_button_color: '#caff33',
  vip_button_text: 'Sınırları Kaldır',
  vip_hero_tagline: 'Sonsuz Eşleşme & 3D Avatar Gücü',
  vip_discount_badge: '%50 Özel İndirim',
  enable_nft_avatars: true,
  enable_sponsored_ads: true,
  ad_injection_frequency: 5,
  smart_push_enabled: true,
};

class RemoteConfigService {
  private config: RemoteConfigParameters = { ...DEFAULT_CONFIG_PARAMS };
  private experiment: ABTestExperiment;
  private listeners: Array<(config: RemoteConfigParameters) => void> = [];

  constructor() {
    this.experiment = this.loadExperiment();
    this.loadConfig();
  }

  private loadExperiment(): ABTestExperiment {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_AB_EXPERIMENT);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load AB experiment metrics', e);
    }

    // Default experiment
    const user = firebaseAuth.getCurrentUser();
    // Deterministic split based on user UID or random seed (50/50)
    const assignedVariant: 'A' | 'B' =
      user?.uid && user.uid.charCodeAt(user.uid.length - 1) % 2 === 0 ? 'B' : 'A';

    return {
      experimentId: 'exp_vip_cta_2026',
      experimentName: 'VIP Üyelik CTA & Renk Dönüşüm A/B Testi',
      assignedVariant,
      impressionsCount: { A: 1840, B: 1910 },
      conversionsCount: { A: 272, B: 351 },
      conversionRateA: 14.78,
      conversionRateB: 18.37,
      variantA: {
        vip_button_color: '#caff33',
        vip_button_text: 'Sınırları Kaldır',
        vip_hero_tagline: 'Sonsuz Eşleşme & 3D Avatar Gücü',
      },
      variantB: {
        vip_button_color: '#00f0ff',
        vip_button_text: "Premium'a Geç",
        vip_hero_tagline: 'Aether Elite Seviyesine Yüksel',
      },
    };
  }

  private saveExperiment() {
    try {
      localStorage.setItem(STORAGE_KEY_AB_EXPERIMENT, JSON.stringify(this.experiment));
    } catch (e) {
      console.error('Failed to save AB experiment metrics', e);
    }
  }

  private loadConfig() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_REMOTE_CONFIG);
      if (stored) {
        this.config = { ...DEFAULT_CONFIG_PARAMS, ...JSON.parse(stored) };
      } else {
        // Apply active variant params
        this.applyVariantToConfig();
      }
    } catch (e) {
      console.error('Failed to load remote config', e);
    }
  }

  private applyVariantToConfig() {
    const isB = this.experiment.assignedVariant === 'B';
    const variantData = isB ? this.experiment.variantB : this.experiment.variantA;

    this.config = {
      ...this.config,
      vip_button_color: variantData.vip_button_color,
      vip_button_text: variantData.vip_button_text,
      vip_hero_tagline: variantData.vip_hero_tagline,
    };
  }

  private saveConfig() {
    try {
      localStorage.setItem(STORAGE_KEY_REMOTE_CONFIG, JSON.stringify(this.config));
    } catch (e) {
      console.error('Failed to save remote config', e);
    }
  }

  /**
   * Simulates Firebase Remote Config fetchAndActivate()
   */
  public async fetchAndActivate(): Promise<boolean> {
    await new Promise((r) => setTimeout(r, 400));
    this.applyVariantToConfig();
    this.saveConfig();
    this.notify();
    return true;
  }

  public subscribe(callback: (config: RemoteConfigParameters) => void): () => void {
    this.listeners.push(callback);
    callback(this.config);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => cb(this.config));
  }

  public getConfig(): RemoteConfigParameters {
    return this.config;
  }

  public getString(key: keyof RemoteConfigParameters): string {
    return String(this.config[key] || '');
  }

  public getBoolean(key: keyof RemoteConfigParameters): boolean {
    return Boolean(this.config[key]);
  }

  public getNumber(key: keyof RemoteConfigParameters): number {
    return Number(this.config[key] || 0);
  }

  public getExperiment(): ABTestExperiment {
    return this.experiment;
  }

  /**
   * Switch active variant for testing (Force Variant A / B)
   */
  public forceVariant(variant: 'A' | 'B') {
    this.experiment.assignedVariant = variant;
    this.applyVariantToConfig();
    this.saveExperiment();
    this.saveConfig();
    this.notify();
  }

  /**
   * Log Impression event in A/B test
   */
  public logExperimentImpression() {
    const variant = this.experiment.assignedVariant;
    this.experiment.impressionsCount[variant] += 1;
    this.recalculateRates();
    this.saveExperiment();
  }

  /**
   * Log Conversion event (e.g. VIP purchase) in A/B test
   */
  public logExperimentConversion() {
    const variant = this.experiment.assignedVariant;
    this.experiment.conversionsCount[variant] += 1;
    this.recalculateRates();
    this.saveExperiment();
  }

  private recalculateRates() {
    const { impressionsCount, conversionsCount } = this.experiment;
    this.experiment.conversionRateA =
      impressionsCount.A > 0
        ? Number(((conversionsCount.A / impressionsCount.A) * 100).toFixed(2))
        : 0;
    this.experiment.conversionRateB =
      impressionsCount.B > 0
        ? Number(((conversionsCount.B / impressionsCount.B) * 100).toFixed(2))
        : 0;
  }

  /**
   * Override a specific parameter
   */
  public overrideParameter(key: keyof RemoteConfigParameters, value: any) {
    this.config = {
      ...this.config,
      [key]: value,
    };
    this.saveConfig();
    this.notify();
  }
}

export const remoteConfigService = new RemoteConfigService();
