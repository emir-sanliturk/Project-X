import { UserPresence } from '../types';

const PRESENCE_STORAGE_KEY = 'aether_presence_registry';
const TYPING_STORAGE_KEY = 'aether_typing_registry';

type PresenceCallback = (presence: UserPresence) => void;
type TypingCallback = (isTyping: boolean, typingUserId: string) => void;

class PresenceService {
  private presenceSubscribers: Map<string, Set<PresenceCallback>> = new Map();
  private typingSubscribers: Map<string, Set<TypingCallback>> = new Map();
  private heartbeatInterval: number | null = null;
  private currentUserId: string | null = null;
  private typingTimeouts: Map<string, number> = new Map();

  constructor() {
    this.initWindowListeners();
  }

  private initWindowListeners() {
    if (typeof window === 'undefined') return;

    // Listen for tab focus / active
    window.addEventListener('focus', () => {
      if (this.currentUserId) {
        this.setUserPresence(this.currentUserId, 'online');
      }
    });

    // Listen for tab blur / inactive
    window.addEventListener('blur', () => {
      // Keep online or set last_seen timestamp
      if (this.currentUserId) {
        this.updateLastSeen(this.currentUserId);
      }
    });

    // Listen for tab visibility changes
    document.addEventListener('visibilitychange', () => {
      if (this.currentUserId) {
        if (document.visibilityState === 'visible') {
          this.setUserPresence(this.currentUserId, 'online');
        } else {
          this.updateLastSeen(this.currentUserId);
        }
      }
    });

    // Listen for window close / unload
    window.addEventListener('beforeunload', () => {
      if (this.currentUserId) {
        this.setUserPresence(this.currentUserId, 'offline');
      }
    });

    // Broadcast channel / cross-tab storage listener
    window.addEventListener('storage', (e) => {
      if (e.key === PRESENCE_STORAGE_KEY && e.newValue) {
        try {
          const all: Record<string, UserPresence> = JSON.parse(e.newValue);
          for (const [uid, presence] of Object.entries(all)) {
            this.notifyPresenceSubscribers(uid, presence);
          }
        } catch {
          // ignore parsing error
        }
      } else if (e.key === TYPING_STORAGE_KEY && e.newValue) {
        try {
          const typingMap: Record<string, { userId: string; isTyping: boolean; timestamp: number }> = JSON.parse(e.newValue);
          for (const [roomId, data] of Object.entries(typingMap)) {
            // If typing expired (>4s), treat as false
            const isTyping = data.isTyping && Date.now() - data.timestamp < 4000;
            this.notifyTypingSubscribers(roomId, isTyping, data.userId);
          }
        } catch {
          // ignore
        }
      }
    });
  }

  public initUser(uid: string, hideLastSeen: boolean = false) {
    this.currentUserId = uid;
    this.setUserPresence(uid, 'online', hideLastSeen);

    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }

    // Heartbeat every 20 seconds to maintain online state
    this.heartbeatInterval = window.setInterval(() => {
      if (this.currentUserId && document.visibilityState === 'visible') {
        this.setUserPresence(this.currentUserId, 'online', hideLastSeen);
      }
    }, 20000);
  }

  public destroy() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
    }
    if (this.currentUserId) {
      this.setUserPresence(this.currentUserId, 'offline');
    }
  }

  public setUserPresence(
    uid: string,
    status: 'online' | 'offline',
    hideLastSeen: boolean = false
  ): UserPresence {
    const all = this.getAllPresence();
    const existing = all[uid];

    const presence: UserPresence = {
      uid,
      status,
      last_seen: Date.now(),
      hide_last_seen: hideLastSeen ?? existing?.hide_last_seen ?? false,
      updated_at: Date.now(),
    };

    all[uid] = presence;
    try {
      localStorage.setItem(PRESENCE_STORAGE_KEY, JSON.stringify(all));
    } catch {
      // localStorage quota
    }

    this.notifyPresenceSubscribers(uid, presence);
    return presence;
  }

  public updateLastSeen(uid: string) {
    const all = this.getAllPresence();
    if (all[uid]) {
      all[uid].last_seen = Date.now();
      all[uid].updated_at = Date.now();
      try {
        localStorage.setItem(PRESENCE_STORAGE_KEY, JSON.stringify(all));
      } catch {
        // ignore
      }
      this.notifyPresenceSubscribers(uid, all[uid]);
    }
  }

  public setHideLastSeen(uid: string, hide: boolean) {
    const all = this.getAllPresence();
    if (all[uid]) {
      all[uid].hide_last_seen = hide;
      all[uid].updated_at = Date.now();
      try {
        localStorage.setItem(PRESENCE_STORAGE_KEY, JSON.stringify(all));
      } catch {
        // ignore
      }
      this.notifyPresenceSubscribers(uid, all[uid]);
    }
  }

  public getHideLastSeen(uid: string): boolean {
    const all = this.getAllPresence();
    return all[uid]?.hide_last_seen ?? false;
  }

  public getUserPresence(uid: string): UserPresence {
    const all = this.getAllPresence();
    if (all[uid]) {
      // Auto downgrade to offline if no heartbeat for > 60s
      if (all[uid].status === 'online' && Date.now() - all[uid].updated_at > 60000) {
        all[uid].status = 'offline';
      }
      return all[uid];
    }

    // Default mock presence for discover / bots
    return {
      uid,
      status: 'online',
      last_seen: Date.now(),
      hide_last_seen: false,
      updated_at: Date.now(),
    };
  }

  private getAllPresence(): Record<string, UserPresence> {
    try {
      const raw = localStorage.getItem(PRESENCE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  // =========================================================================
  // TYPING INDICATOR (Debounced 3s state)
  // =========================================================================
  public setTyping(userId: string, roomId: string, isTyping: boolean) {
    try {
      const raw = localStorage.getItem(TYPING_STORAGE_KEY);
      const typingMap: Record<string, { userId: string; isTyping: boolean; timestamp: number }> = raw ? JSON.parse(raw) : {};

      typingMap[roomId] = {
        userId,
        isTyping,
        timestamp: Date.now(),
      };

      localStorage.setItem(TYPING_STORAGE_KEY, JSON.stringify(typingMap));
      this.notifyTypingSubscribers(roomId, isTyping, userId);

      // Auto-clear typing after 3.2 seconds if not refreshed
      const existingTimeout = this.typingTimeouts.get(roomId);
      if (existingTimeout) {
        clearTimeout(existingTimeout);
      }

      if (isTyping) {
        const timeout = window.setTimeout(() => {
          this.setTyping(userId, roomId, false);
        }, 3200);
        this.typingTimeouts.set(roomId, timeout);
      }
    } catch {
      // ignore
    }
  }

  public subscribeToPresence(uid: string, callback: PresenceCallback): () => void {
    if (!this.presenceSubscribers.has(uid)) {
      this.presenceSubscribers.set(uid, new Set());
    }
    this.presenceSubscribers.get(uid)!.add(callback);

    // Trigger immediately with current state
    callback(this.getUserPresence(uid));

    return () => {
      this.presenceSubscribers.get(uid)?.delete(callback);
    };
  }

  public subscribeToTyping(roomId: string, callback: TypingCallback): () => void {
    if (!this.typingSubscribers.has(roomId)) {
      this.typingSubscribers.set(roomId, new Set());
    }
    this.typingSubscribers.get(roomId)!.add(callback);

    return () => {
      this.typingSubscribers.get(roomId)?.delete(callback);
    };
  }

  private notifyPresenceSubscribers(uid: string, presence: UserPresence) {
    const subs = this.presenceSubscribers.get(uid);
    if (subs) {
      subs.forEach((cb) => {
        try {
          cb(presence);
        } catch {
          // ignore
        }
      });
    }
  }

  private notifyTypingSubscribers(roomId: string, isTyping: boolean, typingUserId: string) {
    const subs = this.typingSubscribers.get(roomId);
    if (subs) {
      subs.forEach((cb) => {
        try {
          cb(isTyping, typingUserId);
        } catch {
          // ignore
        }
      });
    }
  }

  /**
   * Formats presence into user-friendly localized status string
   */
  public formatLastSeen(presence?: UserPresence, isSelf: boolean = false): {
    text: string;
    isOnline: boolean;
    dotColor: string;
  } {
    if (!presence) {
      return { text: 'Çevrim İçi', isOnline: true, dotColor: '#00f0ff' };
    }

    if (presence.status === 'online') {
      return { text: 'Çevrim İçi', isOnline: true, dotColor: '#00f0ff' };
    }

    if (presence.hide_last_seen && !isSelf) {
      return { text: 'Çevrim Dışı', isOnline: false, dotColor: '#6c7086' };
    }

    const diffMs = Date.now() - (presence.last_seen || Date.now());
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);

    if (diffMins < 1) {
      return { text: 'Az önce aktifti', isOnline: false, dotColor: '#caff33' };
    }
    if (diffMins < 60) {
      return { text: `${diffMins} dk önce`, isOnline: false, dotColor: '#6c7086' };
    }
    if (diffHours < 24) {
      return { text: `${diffHours} sa önce`, isOnline: false, dotColor: '#6c7086' };
    }
    return { text: 'Dün aktifti', isOnline: false, dotColor: '#6c7086' };
  }
}

export const presenceService = new PresenceService();
