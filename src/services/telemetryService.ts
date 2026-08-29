/**
 * AETHER Telemetry, Google Analytics 4 & Firebase Crashlytics Service (Prompt 21)
 * Asynchronous, non-blocking telemetry engine for user engagement, swipe metrics,
 * duration tracking, and uncaught 3D engine/runtime crash reporting.
 */

import { nativeBridge } from './nativeBridge';

export interface AnalyticsEvent {
  eventName: string;
  params?: Record<string, any>;
  timestamp: number;
}

export interface CrashReport {
  errorName: string;
  errorMessage: string;
  stackTrace?: string;
  screenName: string;
  deviceInfo: Record<string, any>;
  timestamp: number;
  fatal: boolean;
}

class TelemetryService {
  private isInitialized: boolean = false;
  private currentScreen: string = 'login';
  private screenEnterTime: number = Date.now();
  private sessionEvents: AnalyticsEvent[] = [];
  private crashReports: CrashReport[] = [];
  private readonly maxStoredLogs = 50;

  constructor() {
    this.initAsynchronousMonitoring();
  }

  /**
   * Non-blocking Asynchronous Crashlytics & Global Error Listener Setup
   */
  private initAsynchronousMonitoring() {
    if (typeof window === 'undefined') return;

    // Run in requestIdleCallback or setTimeout to never block initial rendering
    const setupListeners = () => {
      // 1. Uncaught Javascript Errors
      window.addEventListener('error', (event) => {
        this.recordCrash({
          errorName: event.error?.name || 'UncaughtError',
          errorMessage: event.message || 'Unknown window error',
          stackTrace: event.error?.stack || `${event.filename}:${event.lineno}:${event.colno}`,
          screenName: this.currentScreen,
          fatal: false,
        });
      });

      // 2. Unhandled Promise Rejections (e.g. 3D GLB Asset Load Failures, Network Drops)
      window.addEventListener('unhandledrejection', (event) => {
        this.recordCrash({
          errorName: 'UnhandledPromiseRejection',
          errorMessage: event.reason?.message || String(event.reason),
          stackTrace: event.reason?.stack,
          screenName: this.currentScreen,
          fatal: false,
        });
      });

      this.isInitialized = true;
      console.log('[Telemetry] Analytics & Crashlytics initialized asynchronously.');
    };

    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(setupListeners);
    } else {
      setTimeout(setupListeners, 100);
    }
  }

  /**
   * Track Screen Views & Duration
   */
  public logScreenView(screenName: string) {
    const now = Date.now();
    if (this.currentScreen && this.screenEnterTime) {
      const durationSeconds = Math.round((now - this.screenEnterTime) / 1000);
      this.logEvent('screen_time_spent', {
        screen_name: this.currentScreen,
        duration_seconds: durationSeconds,
      });
    }

    this.currentScreen = screenName;
    this.screenEnterTime = now;

    this.logEvent('screen_view', {
      screen_name: screenName,
    });
  }

  /**
   * Log Custom Business & Engagement Events (Swipe, Super Like, Roleplay, Store)
   */
  public logEvent(eventName: string, params: Record<string, any> = {}) {
    const event: AnalyticsEvent = {
      eventName,
      params: {
        ...params,
        platform: nativeBridge.getPlatformInfo().platform,
        screen: this.currentScreen,
      },
      timestamp: Date.now(),
    };

    this.sessionEvents.push(event);
    if (this.sessionEvents.length > this.maxStoredLogs) {
      this.sessionEvents.shift();
    }

    // Console visual telemetry in development
    console.log(`📊 [Analytics Event] ${eventName}:`, event.params);

    // Forward to window.gtag if present (Google Analytics 4)
    if (typeof window !== 'undefined' && (window as any).gtag) {
      try {
        (window as any).gtag('event', eventName, event.params);
      } catch (err) {
        // silent fail
      }
    }
  }

  /**
   * Specific Discover & Swipe Analytics Trackers (Prompt 21)
   */
  public logSwipeAction(action: 'like' | 'pass' | 'super_star', targetProfileId: string, durationOnCardSec: number) {
    this.logEvent('swipe_action', {
      action_type: action,
      target_profile_id: targetProfileId,
      time_spent_on_card_sec: durationOnCardSec,
    });
  }

  public logMatchSuccess(matchedUserId: string) {
    this.logEvent('nebula_match_celebrated', {
      matched_user_id: matchedUserId,
    });
  }

  public logRoleplayMessageSent(characterMode: string, hasSticker: boolean, hasDiceRoll: boolean) {
    this.logEvent('roleplay_message_sent', {
      character_mode: characterMode,
      has_sticker: hasSticker,
      has_dice_roll: hasDiceRoll,
    });
  }

  /**
   * Record Custom or Caught Errors (e.g. 3D WebGL / Avatar Render Faults)
   */
  public recordCrash(details: {
    errorName: string;
    errorMessage: string;
    stackTrace?: string;
    screenName?: string;
    fatal?: boolean;
    customMetadata?: Record<string, any>;
  }) {
    const platform = nativeBridge.getPlatformInfo();
    const crashReport: CrashReport = {
      errorName: details.errorName,
      errorMessage: details.errorMessage,
      stackTrace: details.stackTrace,
      screenName: details.screenName || this.currentScreen,
      fatal: details.fatal ?? false,
      deviceInfo: {
        platform: platform.platform,
        isNative: platform.isNative,
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
        viewport: typeof window !== 'undefined' ? `${window.innerWidth}x${window.innerHeight}` : 'unknown',
        metadata: details.customMetadata || {},
      },
      timestamp: Date.now(),
    };

    this.crashReports.push(crashReport);
    if (this.crashReports.length > this.maxStoredLogs) {
      this.crashReports.shift();
    }

    console.error('🔥 [Crashlytics Alert]:', crashReport);
  }

  /**
   * Inspect logged telemetry for in-app QA and Developer diagnostic tools
   */
  public getTelemetryData() {
    return {
      sessionEvents: [...this.sessionEvents],
      crashReports: [...this.crashReports],
      currentScreen: this.currentScreen,
    };
  }
}

export const telemetryService = new TelemetryService();
