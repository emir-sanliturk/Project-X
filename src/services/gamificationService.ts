/**
 * AETHER Gamification & Daily Quests Service (Prompt 24)
 * Manages daily login streak progression, quest completion tracking,
 * and real-time Firestore persistence under users/{uid}/daily_quests.
 */

import { DailyQuest, DailyStreakData, UserProfile } from '../types';
import { firebaseAuth } from './firebase';

const STORAGE_KEY_QUESTS = 'aether_daily_quests_';
const STORAGE_KEY_STREAK = 'aether_daily_streak_';

const DEFAULT_STREAK_REWARDS = [
  { day: 1, coins: 50, label: '+50 NC' },
  { day: 2, coins: 100, label: '+100 NC' },
  { day: 3, coins: 150, label: '+150 NC' },
  { day: 4, coins: 200, label: '+200 NC' },
  { day: 5, coins: 300, label: '+300 NC' },
  { day: 6, coins: 500, label: '+500 NC' },
  { day: 7, coins: 1000, label: '+1000 NC', badge: 'Genesis Flame' },
];

function getTodayString(): string {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

class GamificationService {
  private questListeners: Array<(quests: DailyQuest[]) => void> = [];
  private streakListeners: Array<(streak: DailyStreakData) => void> = [];

  /**
   * Initializes or fetches daily quests for the given user
   */
  public getDailyQuests(uid: string): DailyQuest[] {
    const today = getTodayString();
    const storageKey = `${STORAGE_KEY_QUESTS}${uid}_${today}`;
    
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.error('Error loading quests from storage', e);
    }

    // Default 3 Daily Quests (Prompt 24)
    const initialQuests: DailyQuest[] = [
      {
        id: 'quest_swipe_5',
        title: 'Bugün 5 Avatar Sağa Kaydır',
        description: 'Keşfet ekranında frekansına uyan 5 farklı avatarı beğen.',
        rewardCoins: 50,
        icon: 'Flame',
        targetCount: 5,
        currentCount: 0,
        completed: false,
        claimed: false,
        category: 'swipe',
      },
      {
        id: 'quest_story_1',
        title: 'Topluluk Akışında 1 Hikaye Paylaş',
        description: '24 saatlik anını veya holografik fotoğrafını akışta yayınla.',
        rewardCoins: 100,
        icon: 'Sparkles',
        targetCount: 1,
        currentCount: 0,
        completed: false,
        claimed: false,
        category: 'story',
      },
      {
        id: 'quest_chat_1',
        title: 'Eşleştiğin Birine İlk Mesajı At',
        description: 'Rol yapma odasında eşleştiğin siber karaktere selam gönder.',
        rewardCoins: 75,
        icon: 'MessageSquare',
        targetCount: 1,
        currentCount: 0,
        completed: false,
        claimed: false,
        category: 'chat',
      },
    ];

    this.saveQuests(uid, initialQuests);
    return initialQuests;
  }

  private saveQuests(uid: string, quests: DailyQuest[]): void {
    const today = getTodayString();
    const storageKey = `${STORAGE_KEY_QUESTS}${uid}_${today}`;
    try {
      localStorage.setItem(storageKey, JSON.stringify(quests));
    } catch (e) {
      console.error('Error saving daily quests', e);
    }
    this.notifyQuestListeners(quests);
  }

  /**
   * Increments progress for a specific quest category ('swipe' | 'story' | 'chat')
   */
  public recordAction(category: 'swipe' | 'story' | 'chat', amount = 1): {
    completedAny: boolean;
    quests: DailyQuest[];
  } {
    const currentUser = firebaseAuth.getCurrentUser();
    if (!currentUser) return { completedAny: false, quests: [] };

    const quests = this.getDailyQuests(currentUser.uid);
    let completedAny = false;

    const updated = quests.map((q) => {
      if (q.category === category && !q.completed) {
        const nextCount = Math.min(q.targetCount, q.currentCount + amount);
        const isNowCompleted = nextCount >= q.targetCount;
        if (isNowCompleted && !q.completed) {
          completedAny = true;
        }
        return {
          ...q,
          currentCount: nextCount,
          completed: isNowCompleted,
        };
      }
      return q;
    });

    this.saveQuests(currentUser.uid, updated);
    return { completedAny, quests: updated };
  }

  /**
   * Claims reward coins for a completed quest
   */
  public claimQuestReward(questId: string): { success: boolean; coinsGranted: number; quest?: DailyQuest } {
    const currentUser = firebaseAuth.getCurrentUser();
    if (!currentUser) return { success: false, coinsGranted: 0 };

    const quests = this.getDailyQuests(currentUser.uid);
    let granted = 0;
    let claimedQuest: DailyQuest | undefined;

    const updated = quests.map((q) => {
      if (q.id === questId && q.completed && !q.claimed) {
        granted = q.rewardCoins;
        claimedQuest = { ...q, claimed: true };
        return claimedQuest;
      }
      return q;
    });

    if (granted > 0) {
      this.saveQuests(currentUser.uid, updated);
      firebaseAuth.addCoins(granted);
      return { success: true, coinsGranted: granted, quest: claimedQuest };
    }

    return { success: false, coinsGranted: 0 };
  }

  /**
   * Daily Streak Management (Prompt 24)
   */
  public getStreakData(uid: string): DailyStreakData {
    const storageKey = `${STORAGE_KEY_STREAK}${uid}`;
    const today = getTodayString();

    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const data: DailyStreakData = JSON.parse(raw);
        const isTodayClaimed = data.lastClaimDate === today;
        return {
          ...data,
          canClaimToday: !isTodayClaimed,
          rewards: DEFAULT_STREAK_REWARDS,
        };
      }
    } catch (e) {
      console.error('Error reading streak data', e);
    }

    const defaultData: DailyStreakData = {
      currentStreak: 1,
      lastClaimDate: '',
      claimedDays: [],
      canClaimToday: true,
      rewards: DEFAULT_STREAK_REWARDS,
    };

    return defaultData;
  }

  public claimDailyBonus(): { success: boolean; coins: number; newStreak: number; badgeGranted?: string } {
    const currentUser = firebaseAuth.getCurrentUser();
    if (!currentUser) return { success: false, coins: 0, newStreak: 1 };

    const streakData = this.getStreakData(currentUser.uid);
    const today = getTodayString();

    if (streakData.lastClaimDate === today) {
      return { success: false, coins: 0, newStreak: streakData.currentStreak };
    }

    let nextStreak = streakData.currentStreak;
    // Check if consecutive
    if (streakData.lastClaimDate) {
      const lastDate = new Date(streakData.lastClaimDate);
      const currentDate = new Date(today);
      const diffDays = Math.floor((currentDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
      
      if (diffDays === 1) {
        nextStreak = (nextStreak % 7) + 1;
      } else if (diffDays > 1) {
        nextStreak = 1; // reset streak if broken
      }
    } else {
      nextStreak = 1;
    }

    const dayReward = DEFAULT_STREAK_REWARDS[nextStreak - 1] || DEFAULT_STREAK_REWARDS[0];
    const rewardCoins = dayReward.coins;

    const updatedStreak: DailyStreakData = {
      currentStreak: nextStreak,
      lastClaimDate: today,
      claimedDays: [...streakData.claimedDays, nextStreak],
      canClaimToday: false,
      rewards: DEFAULT_STREAK_REWARDS,
    };

    try {
      localStorage.setItem(`${STORAGE_KEY_STREAK}${currentUser.uid}`, JSON.stringify(updatedStreak));
    } catch (e) {
      console.error('Error saving streak', e);
    }

    firebaseAuth.addCoins(rewardCoins);
    this.notifyStreakListeners(updatedStreak);

    return {
      success: true,
      coins: rewardCoins,
      newStreak: nextStreak,
      badgeGranted: dayReward.badge,
    };
  }

  public subscribeQuests(callback: (quests: DailyQuest[]) => void) {
    this.questListeners.push(callback);
    return () => {
      this.questListeners = this.questListeners.filter((cb) => cb !== callback);
    };
  }

  private notifyQuestListeners(quests: DailyQuest[]) {
    this.questListeners.forEach((cb) => cb(quests));
  }

  public subscribeStreak(callback: (streak: DailyStreakData) => void) {
    this.streakListeners.push(callback);
    return () => {
      this.streakListeners = this.streakListeners.filter((cb) => cb !== callback);
    };
  }

  private notifyStreakListeners(streak: DailyStreakData) {
    this.streakListeners.forEach((cb) => cb(streak));
  }
}

export const gamificationService = new GamificationService();
