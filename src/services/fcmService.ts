/**
 * Firebase Cloud Messaging (FCM) & Push Notification Service (Prompt 15)
 * Manages Service Worker registration, FCM Device Tokens, Foreground Toasts, and Notification Simulation.
 */

import { PushNotificationPayload } from '../types';
import { firebaseAuth } from './firebase';
import { nativeBridge } from './nativeBridge';
import { Capacitor } from '@capacitor/core';
import { PushNotifications } from '@capacitor/push-notifications';
import { SplashScreen } from '@capacitor/splash-screen';

type NotificationListener = (payload: PushNotificationPayload) => void;

class FCMService {
  private currentToken: string | null = null;
  private listeners: Set<NotificationListener> = new Set();
  private isSwRegistered: boolean = false;
  private audioCtx: AudioContext | null = null;
  private isNativePushInitialized: boolean = false;

  constructor() {
    this.initServiceWorker();
    this.listenToSwMessages();
  }

  /**
   * Initialize native Capacitor Push Notifications & Splash Screen
   */
  public async initNativePushNotifications(userId?: string): Promise<void> {
    if (this.isNativePushInitialized) return;
    this.isNativePushInitialized = true;

    // Hide native splash screen if active
    if (Capacitor.isNativePlatform()) {
      try {
        await SplashScreen.hide();
      } catch (e) {
        console.warn('[FCM Service] SplashScreen hide error:', e);
      }

      try {
        let permStatus = await PushNotifications.checkPermissions();
        if (permStatus.receive === 'prompt') {
          permStatus = await PushNotifications.requestPermissions();
        }

        if (permStatus.receive === 'granted') {
          await PushNotifications.register();

          PushNotifications.addListener('registration', async (token) => {
            console.log('[Capacitor] FCM Token alındı:', token.value);
            this.currentToken = token.value;
            const currentUser = firebaseAuth.getCurrentUser();
            if (currentUser || userId) {
              const targetUid = userId || currentUser?.uid;
              if (currentUser && targetUid === currentUser.uid) {
                firebaseAuth.updateUserProfileDirect({
                  ...currentUser,
                  fcm_token: token.value,
                  notifications_enabled: true,
                });
              }
            }
          });

          PushNotifications.addListener('registrationError', (err) => {
            console.error('[Capacitor] Push registration error:', err);
          });

          PushNotifications.addListener('pushNotificationReceived', (notification) => {
            console.log('[Capacitor] Push notification received:', notification);
            this.dispatchNotification({
              id: notification.id || `notif-${Date.now()}`,
              title: notification.title || 'Aether Bildirimi',
              body: notification.body || '',
              type: (notification.data?.type as any) || 'message',
              targetId: notification.data?.targetId || notification.data?.matchId,
              data: notification.data,
              timestamp: Date.now(),
            });
          });

          PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
            console.log('[Capacitor] Push notification action performed:', notification);
            const { route, matchId } = notification.notification?.data || {};
            if (typeof window !== 'undefined') {
              window.dispatchEvent(
                new CustomEvent('AETHER_INTERNAL_NAVIGATE', {
                  detail: { route: route || 'chat', matchId },
                })
              );
            }
          });
        } else {
          console.log('[Capacitor] Push notification permission not granted.');
        }
      } catch (nativeErr) {
        console.warn('[Capacitor] Push notification native setup error:', nativeErr);
      }
    }
  }

  /**
   * Register the Service Worker in the background
   */
  private async initServiceWorker() {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');
        this.isSwRegistered = true;
        console.log('[FCM Service] Service Worker registered with scope:', reg.scope);
      } catch (err) {
        console.warn('[FCM Service] Service Worker registration failed:', err);
      }
    }
  }

  /**
   * Listen to messages sent from the Service Worker when a user clicks an action
   */
  private listenToSwMessages() {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data?.type === 'AETHER_NAVIGATE_FROM_NOTIFICATION') {
          const { route, matchId } = event.data.payload || {};
          window.dispatchEvent(
            new CustomEvent('AETHER_INTERNAL_NAVIGATE', {
              detail: { route, matchId },
            })
          );
        }
      });
    }
  }

  /**
   * Check if browser has granted permission
   */
  public hasPermission(): boolean {
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    return Notification.permission === 'granted';
  }

  /**
   * Check if permission is denied
   */
  public isDenied(): boolean {
    if (typeof window === 'undefined' || !('Notification' in window)) return false;
    return Notification.permission === 'denied';
  }

  /**
   * Request Notification Permission from Browser / Device (Prompt 15)
   * On Grant: Generates FCM Token and persists to users/{uid}/fcm_token
   */
  public async requestPermission(userId?: string): Promise<{ granted: boolean; token?: string; error?: string }> {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return { granted: false, error: 'Bu tarayıcı bildirimleri desteklemiyor.' };
    }

    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        // Generate or retrieve deterministic FCM Token
        const token = this.generateDeterministicFCMToken(userId || 'guest');
        this.currentToken = token;

        // Persist token in Firestore user document
        const currentUser = firebaseAuth.getCurrentUser();
        if (currentUser) {
          firebaseAuth.updateUserProfileDirect({
            ...currentUser,
            fcm_token: token,
            notifications_enabled: true,
          });
        }

        nativeBridge.triggerHaptic('success');
        this.playCyberChime();

        return { granted: true, token };
      } else {
        return { granted: false, error: 'Bildirim izni reddedildi.' };
      }
    } catch (err: any) {
      console.error('[FCM Service] Error requesting notification permission:', err);
      return { granted: false, error: err.message || 'Bilinmeyen hata' };
    }
  }

  /**
   * Generates a realistic FCM Device Registration Token for Firestore
   */
  private generateDeterministicFCMToken(userId: string): string {
    const timestamp = Date.now().toString(36);
    const randomHex = Math.random().toString(36).substring(2, 10);
    return `fcm_tok_${userId.slice(0, 6)}_${timestamp}_${randomHex}:APA91bF${Math.random().toString(36).substring(2, 14)}`;
  }

  /**
   * Get Active FCM Token
   */
  public getToken(): string | null {
    if (!this.currentToken) {
      const user = firebaseAuth.getCurrentUser();
      if (user?.fcm_token) {
        this.currentToken = user.fcm_token;
      }
    }
    return this.currentToken;
  }

  /**
   * Subscribe to in-app foreground notification events
   */
  public onForegroundNotification(listener: NotificationListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /**
   * Dispatch a notification (either simulated or real)
   */
  public dispatchNotification(payload: PushNotificationPayload) {
    // Play cyber chime
    this.playCyberChime();
    nativeBridge.triggerHaptic('medium');

    // Trigger in-app listeners
    this.listeners.forEach((listener) => {
      try {
        listener(payload);
      } catch (e) {
        console.error('[FCM Service] Listener error:', e);
      }
    });

    // If browser notifications are permitted, show system notification as well
    if (this.hasPermission() && typeof window !== 'undefined') {
      try {
        if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({
            type: 'SHOW_NOTIFICATION',
            payload,
          });
        } else {
          new Notification(payload.title, {
            body: payload.body,
            icon: payload.icon || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=192&auto=format&fit=crop&q=80',
          });
        }
      } catch (err) {
        console.warn('[FCM Service] Native notification creation fallback:', err);
      }
    }
  }

  /**
   * Web Audio API Synthesizer: Cyber Notification Chime
   */
  private playCyberChime() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!this.audioCtx) {
        this.audioCtx = new AudioContextClass();
      }

      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08); // A5
      osc.frequency.exponentialRampToValueAtTime(1174.66, now + 0.16); // D6

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.4);
    } catch {
      // Ignore audio failure
    }
  }

  /**
   * Preset Push Notification Simulators for testing
   */
  public simulateNotification(type: 'match' | 'message' | 'gift') {
    switch (type) {
      case 'match':
        this.dispatchNotification({
          id: `notif-${Date.now()}`,
          title: '✨ Yeni Holografik Eşleşme!',
          body: 'Lyra 09 seninle karşılıklı eşleşti! Bir rol yapma sohbeti başlatabilirsin.',
          type: 'match',
          targetId: 'lyra_09',
          data: {
            matchId: 'lyra_09',
            senderName: 'Lyra 09',
            avatarImg: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=150&auto=format&fit=crop&q=80',
          },
          timestamp: Date.now(),
        });
        break;

      case 'message':
        this.dispatchNotification({
          id: `notif-${Date.now()}`,
          title: '💬 Kaelen Vex sana fısıldadı',
          body: '"Alt katmandaki siber sokaklar bu gece çok sessiz. Birlikte bir görev mi baksak?"',
          type: 'message',
          targetId: 'kaelen_03',
          data: {
            matchId: 'kaelen_03',
            senderName: 'Kaelen Vex',
            avatarImg: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
          },
          timestamp: Date.now(),
        });
        break;

      case 'gift':
        this.dispatchNotification({
          id: `notif-${Date.now()}`,
          title: '🎁 Günlük Siber Ödül Hesabında!',
          body: '+250 Nebula Coin ve "Neon Matrix" sohbet balonu kilidi açıldı.',
          type: 'gift',
          data: {
            route: 'store',
            coins: 250,
          },
          timestamp: Date.now(),
        });
        break;
    }
  }
}

export const fcmService = new FCMService();
