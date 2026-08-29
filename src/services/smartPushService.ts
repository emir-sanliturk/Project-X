import { QueuedPushNotification, SmartPushSchedule } from '../types';
import { firebaseAuth } from './firebase';

const STORAGE_KEY_SMART_PUSH = 'aether_smart_push_schedule';

class SmartPushService {
  private defaultDistribution = [
    1, 0, 0, 0, 0, 0, 1, 2, 4, 3, 5, 6, 8, 9, 7, 6, 8, 12, 18, 26, 38, 42, 30, 14,
  ]; // Peak at 21:00 (hour 21 = 42 points)

  private lastLoggedHour: number = -1;

  public getActiveHours(userUid?: string): number[] {
    const user = firebaseAuth.getCurrentUser();
    const uid = userUid || user?.uid || 'guest';
    try {
      const stored = localStorage.getItem(`aether_active_hours_${uid}`);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      // ignore
    }
    return user?.last_active_hours || [20, 21, 21, 22, 22, 21, 23, 19, 21, 22, 14, 15];
  }

  /**
   * Calculates the Golden Hour (Peak Engagement Hour) from user's active history
   */
  public calculateSmartSchedule(userUid?: string): SmartPushSchedule {
    const user = firebaseAuth.getCurrentUser();
    const activeHours = this.getActiveHours(userUid);

    // Build 24-hour distribution
    const distribution = new Array(24).fill(0);
    this.defaultDistribution.forEach((base, h) => {
      distribution[h] = base;
    });

    activeHours.forEach((hour) => {
      if (hour >= 0 && hour < 24) {
        distribution[hour] += 10;
      }
    });

    // Find peak hour
    let maxHour = 21;
    let maxVal = -1;
    distribution.forEach((val, hour) => {
      if (val > maxVal) {
        maxVal = val;
        maxHour = hour;
      }
    });

    const totalPoints = distribution.reduce((a, b) => a + b, 0);
    const confidenceScore = Math.min(98, Math.round((maxVal / totalPoints) * 350));

    const queuedNotifications: QueuedPushNotification[] = [
      {
        id: 'q_notif_1',
        title: '🎮 Yeni Cyber-Hack Mini Oyunu Başladı!',
        body: 'Neon rıhtımında 500 Nebula Coin ödüllü siber yarış başladı. Altın saatinde seni bekliyoruz.',
        type: 'event_drop',
        scheduledForHour: maxHour,
        scheduledTimeFormatted: `${maxHour.toString().padStart(2, '0')}:00`,
        targetUid: userUid || user?.uid || 'user_1',
        status: 'queued',
        predictedOpenProbability: 92,
        goldenHourSlot: true,
      },
      {
        id: 'q_notif_2',
        title: '💜 Lyra seninle 3D Cyberpunk Lounge\'da sohbet etmek istiyor',
        body: 'Son konuşmanızın ardından yeni bir ipucu veritabanına eklendi.',
        type: 'match',
        scheduledForHour: (maxHour + 1) % 24,
        scheduledTimeFormatted: `${((maxHour + 1) % 24).toString().padStart(2, '0')}:30`,
        targetUid: userUid || user?.uid || 'user_1',
        status: 'queued',
        predictedOpenProbability: 86,
        goldenHourSlot: false,
      },
      {
        id: 'q_notif_3',
        title: '🎁 Günlük Giriş ve Vibe Bonusu Hazır!',
        body: 'Serini 7 güne tamamlayarak Özel Neon Kanat avatar efektini aç.',
        type: 'daily_quest',
        scheduledForHour: maxHour,
        scheduledTimeFormatted: `${maxHour.toString().padStart(2, '0')}:15`,
        targetUid: userUid || user?.uid || 'user_1',
        status: 'queued',
        predictedOpenProbability: 95,
        goldenHourSlot: true,
      },
    ];

    const schedule: SmartPushSchedule = {
      userUid: userUid || user?.uid || 'guest_user',
      calculatedGoldenHour: maxHour,
      confidenceScore,
      activeHoursDistribution: distribution,
      deliveryMode: 'smart_ai',
      queuedNotifications,
      lastCalculated: Date.now(),
    };

    return schedule;
  }

  /**
   * Simulates queuing a new push notification to the user's Golden Hour
   */
  public queueSmartNotification(
    title: string,
    body: string,
    type: 'match' | 'daily_quest' | 'party_invite' | 'event_drop'
  ): QueuedPushNotification {
    const schedule = this.calculateSmartSchedule();
    const goldenHour = schedule.calculatedGoldenHour;

    const newQueued: QueuedPushNotification = {
      id: `q_notif_${Date.now()}`,
      title,
      body,
      type,
      scheduledForHour: goldenHour,
      scheduledTimeFormatted: `${goldenHour.toString().padStart(2, '0')}:00`,
      targetUid: schedule.userUid,
      status: 'queued',
      predictedOpenProbability: 94,
      goldenHourSlot: true,
    };

    return newQueued;
  }

  /**
   * Records user activity at current hour to refine Golden Hour model
   */
  public recordUserActivity(userUid?: string): void {
    const currentHour = new Date().getHours();
    if (this.lastLoggedHour === currentHour) {
      return;
    }
    this.lastLoggedHour = currentHour;

    const user = firebaseAuth.getCurrentUser();
    const uid = userUid || user?.uid || 'guest';
    try {
      const existing = this.getActiveHours(uid);
      const updated = [...existing.slice(-19), currentHour];
      localStorage.setItem(`aether_active_hours_${uid}`, JSON.stringify(updated));
    } catch (e) {
      // ignore
    }
  }
}

export const smartPushService = new SmartPushService();
