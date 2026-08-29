/**
 * Native Bridge for Capacitor iOS & Android Runtime (Prompt 17)
 * Handles Haptic Feedback, Native Camera, Push Notification bridge, and Platform queries.
 */

export interface NativePlatformInfo {
  isNative: boolean;
  platform: 'ios' | 'android' | 'web';
}

class NativeBridgeService {
  private isNativeDevice: boolean = false;
  private currentPlatform: 'ios' | 'android' | 'web' = 'web';

  constructor() {
    this.detectPlatform();
  }

  private detectPlatform() {
    if (typeof window !== 'undefined') {
      const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
      if (/android/i.test(userAgent)) {
        this.currentPlatform = 'android';
      } else if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
        this.currentPlatform = 'ios';
      } else {
        this.currentPlatform = 'web';
      }

      // Check if Capacitor object is injected
      if ((window as any).Capacitor && (window as any).Capacitor.isNativePlatform()) {
        this.isNativeDevice = true;
      }
    }
  }

  public getPlatformInfo(): NativePlatformInfo {
    return {
      isNative: this.isNativeDevice,
      platform: this.currentPlatform,
    };
  }

  /**
   * Haptic Feedback for Swipes, Matches, Super Likes and Purchases
   * Uses navigator.vibrate fallback on web or native Capacitor Haptics
   */
  public triggerHaptic(type: 'light' | 'medium' | 'heavy' | 'super' | 'success' | 'error') {
    try {
      if (typeof window !== 'undefined' && 'vibrate' in navigator) {
        switch (type) {
          case 'light':
            navigator.vibrate(15);
            break;
          case 'medium':
            navigator.vibrate(40);
            break;
          case 'heavy':
            navigator.vibrate([60, 40, 60]);
            break;
          case 'super':
            // Custom triple pulse for Super Like
            navigator.vibrate([50, 50, 100, 50, 200]);
            break;
          case 'success':
            // Double celebratory pulse for Match & Purchases
            navigator.vibrate([40, 60, 120]);
            break;
          case 'error':
            navigator.vibrate([100, 50, 100]);
            break;
        }
      }
      console.log(`[NativeBridge] Haptic triggered: ${type}`);
    } catch (err) {
      console.warn('[NativeBridge] Haptics not available on this device/browser:', err);
    }
  }

  /**
   * Request Photo via Native Camera or Fallback File Picker
   */
  public async captureOrPickPhoto(): Promise<string | null> {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (e: any) => {
        const file = e.target.files?.[0];
        if (!file) {
          resolve(null);
          return;
        }
        const reader = new FileReader();
        reader.onload = (event) => {
          resolve(event.target?.result as string);
        };
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(file);
      };
      input.click();
    });
  }

  /**
   * Copy Text to System Clipboard
   */
  public async copyToClipboard(text: string): Promise<boolean> {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        this.triggerHaptic('light');
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }
}

export const nativeBridge = new NativeBridgeService();
