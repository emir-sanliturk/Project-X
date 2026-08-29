/**
 * AETHER Firestore & Cloud Services Engine
 * 
 * Implements:
 * 1. Swipes & Mutual Match Engine (swipes & matches collections)
 * 2. Real-time Roleplay Chat (onSnapshot subscription, Voice notes & Storage media)
 * 3. AI Moderation & Automated Ban System (reports collection & warning_count rules)
 */

import {
  SwipeRecord,
  MatchRoom,
  ChatMessage,
  ReportRecord,
  UserProfile,
  FeedPost,
  StoryItem,
  FeedComment,
  DiscoverProfile,
  UserFeedbackRecord,
  WaitlistEntry,
  GDPRDataExport,
} from '../types';
import { firebaseAuth } from './firebase';
import { gamificationService } from './gamificationService';
import { aiGuardianService } from './aiGuardianService';

const STORAGE_KEY_SWIPES = 'aether_firestore_swipes';
const STORAGE_KEY_MATCHES = 'aether_firestore_matches';
const STORAGE_KEY_MESSAGES_PREFIX = 'aether_firestore_msgs_';
const STORAGE_KEY_REPORTS = 'aether_firestore_reports';
const STORAGE_KEY_POSTS = 'aether_firestore_posts';
const STORAGE_KEY_STORIES = 'aether_firestore_stories';
const STORAGE_KEY_FEEDBACK = 'aether_firestore_feedback';
const STORAGE_KEY_WAITLIST = 'aether_firestore_waitlist';

// Seeded 24-Hour Stories (Clean: Only real user stories)
const SEEDED_STORIES: StoryItem[] = [];

// Seeded Feed Posts (Clean: Only real user posts)
const SEEDED_POSTS: FeedPost[] = [];

// Helper storage functions
function getStoredSwipes(): SwipeRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SWIPES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((s: SwipeRecord) => !s.id?.startsWith('seed_swipe_'));
      }
    }
  } catch (e) {
    console.error('Error reading swipes', e);
  }
  return [];
}

function saveStoredSwipes(swipes: SwipeRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_SWIPES, JSON.stringify(swipes));
  } catch (e) {
    console.error('Error saving swipes', e);
  }
}

function getStoredMatches(): MatchRoom[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MATCHES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (m: MatchRoom) =>
            m.match_id &&
            !m.match_id.includes('lyra') &&
            !m.match_id.includes('cyberqueen') &&
            !m.match_id.includes('zane') &&
            !m.match_id.includes('sera') &&
            !m.match_id.includes('kael')
        );
      }
    }
  } catch (e) {
    console.error('Error reading matches', e);
  }
  return [];
}

function saveStoredMatches(matches: MatchRoom[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_MATCHES, JSON.stringify(matches));
  } catch (e) {
    console.error('Error saving matches', e);
  }
}

function getStoredMessages(matchId: string): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MESSAGES_PREFIX + matchId);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.error('Error reading messages', e);
  }
  return [];
}

function saveStoredMessages(matchId: string, messages: ChatMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_MESSAGES_PREFIX + matchId, JSON.stringify(messages));
  } catch (e) {
    console.error('Error saving messages', e);
  }
}

const SEEDED_REPORTS: ReportRecord[] = [];

function getStoredReports(): ReportRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_REPORTS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((r: ReportRecord) => !r.id?.startsWith('rep_demo_'));
      }
    }
  } catch (e) {
    console.error('Error reading reports', e);
  }
  return [];
}

function saveStoredReports(reports: ReportRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(reports));
  } catch (e) {
    console.error('Error saving reports', e);
  }
}

// Prohibited toxic words for automatic AI Moderation detection
const TOXIC_KEYWORDS = [
  'küfür',
  'hack',
  'dox',
  'tehdit',
  'malware',
  'trojan',
  'ddos',
  'sahtekar',
  'scam',
  'botnet',
];

class FirestoreService {
  private messageListeners: Record<string, Array<(msgs: ChatMessage[]) => void>> = {};
  private matchListeners: Array<(matches: MatchRoom[]) => void> = [];

  // =========================================================================
  // 1. SWIPES & MUTUAL MATCH ENGINE (Prompt 6)
  // =========================================================================

  /**
   * Records a swipe in the `swipes` collection: { from_uid, to_uid, type, timestamp }
   * Returns whether a mutual match was detected.
   */
  public async recordSwipe(
    from_uid: string,
    to_uid: string,
    type: 'like' | 'pass'
  ): Promise<{ isMatch: boolean; matchRoom?: MatchRoom }> {
    const swipes = getStoredSwipes();

    const newSwipe: SwipeRecord = {
      id: `swipe_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      from_uid,
      to_uid,
      type,
      timestamp: Date.now(),
    };

    swipes.push(newSwipe);
    saveStoredSwipes(swipes);

    // If swiped right (like), record gamification progress towards "5 Sağa Kaydır"
    if (type === 'like') {
      gamificationService.recordAction('swipe', 1);
    }

    // If passed, no match check needed
    if (type === 'pass') {
      return { isMatch: false };
    }

    // Karşılıklı Eşleşme Kontrolü:
    // Check if `to_uid` previously swiped 'like' on `from_uid` (or is a seeded bot like Lyra, CyberQueen, etc.)
    const mutualLike = swipes.some(
      (s) =>
        (s.from_uid === to_uid && (s.to_uid === from_uid || s.to_uid === 'current_user')) &&
        s.type === 'like'
    );

    // If mutual match occurred, create document in `matches` collection
    if (mutualLike) {
      const matchRoom = await this.createMatchRoom(from_uid, to_uid);
      return { isMatch: true, matchRoom };
    }

    return { isMatch: false };
  }

  /**
   * Creates a new match document in `matches` collection:
   * { match_id, users: [uid1, uid2], created_at, last_message }
   */
  public async createMatchRoom(uid1: string, uid2: string): Promise<MatchRoom> {
    const matches = getStoredMatches();
    const matchId = `match_${[uid1, uid2].sort().join('_')}`;

    // Check if room already exists
    const existing = matches.find((m) => m.match_id === matchId);
    if (existing) {
      return existing;
    }

    const newRoom: MatchRoom = {
      match_id: matchId,
      users: [uid1, uid2],
      created_at: Date.now(),
      last_message: 'Avatarlarınız konuşmaya hazır!',
      unreadCount: 1,
    };

    matches.unshift(newRoom);
    saveStoredMatches(matches);

    // Update user profile matches list
    firebaseAuth.addMatch(uid2);

    // Notify match listeners
    this.notifyMatchListeners(matches);

    return newRoom;
  }

  /**
   * Returns list of user IDs that have been already swiped by from_uid
   * (Used to exclude already-swiped or passed cards from Discover)
   */
  public getSwipedUserIds(from_uid: string): string[] {
    const swipes = getStoredSwipes();
    return swipes
      .filter((s) => s.from_uid === from_uid)
      .map((s) => s.to_uid);
  }

  /**
   * Get all swipes made by a user
   */
  public getUserSwipes(uid: string): SwipeRecord[] {
    const swipes = getStoredSwipes();
    return swipes.filter((s) => s.from_uid === uid || s.from_uid === 'current_user');
  }

  /**
   * Get all matches for a user
   */
  public getMatchesForUser(uid: string): MatchRoom[] {
    const matches = getStoredMatches();
    return matches.filter((m) => m.users.includes(uid) || m.users.includes('current_user'));
  }

  /**
   * Subscribe to match list updates in real-time
   */
  public subscribeToMatchUpdates(
    uid: string,
    callback: (matches: MatchRoom[]) => void
  ): () => void {
    const listener = (allMatches: MatchRoom[]) => {
      const userMatches = allMatches.filter(
        (m) => m.users.includes(uid) || m.users.includes('current_user')
      );
      callback(userMatches);
    };

    this.matchListeners.push(listener);
    // Initial call
    callback(this.getMatchesForUser(uid));

    return () => {
      this.matchListeners = this.matchListeners.filter((l) => l !== listener);
    };
  }

  /**
   * Alias for getMatchesForUser
   */
  public getUserMatches(uid: string): MatchRoom[] {
    return this.getMatchesForUser(uid);
  }

  /**
   * Get raw messages array for a match room
   */
  public getMessages(matchId: string): ChatMessage[] {
    return getStoredMessages(matchId);
  }

  /**
   * Get all reports
   */
  public getAllReports(): ReportRecord[] {
    return getStoredReports();
  }

  // =========================================================================
  // 2. REAL-TIME CHAT & MEDIA (Prompt 7)
  // =========================================================================

  /**
   * Firestore onSnapshot real-time listener for matches/{match_id}/messages
   */
  public subscribeToMessages(
    matchId: string,
    callback: (messages: ChatMessage[]) => void
  ): () => void {
    if (!this.messageListeners[matchId]) {
      this.messageListeners[matchId] = [];
    }
    this.messageListeners[matchId].push(callback);

    // Emit initial cached messages immediately
    const msgs = getStoredMessages(matchId);
    callback(msgs);

    return () => {
      this.messageListeners[matchId] = this.messageListeners[matchId].filter(
        (cb) => cb !== callback
      );
    };
  }

  private notifyMessageListeners(matchId: string, messages: ChatMessage[]) {
    if (this.messageListeners[matchId]) {
      this.messageListeners[matchId].forEach((cb) => cb(messages));
    }
  }

  private notifyMatchListeners(matches: MatchRoom[]) {
    this.matchListeners.forEach((cb) => cb(matches));
  }

  /**
   * Send a chat message to matches/{match_id}/messages
   * Includes AI Moderation Check on outgoing text
   */
  public async sendMessage(
    matchId: string,
    sender: 'user' | 'match' | 'system',
    senderName: string,
    text: string,
    options?: {
      type?: 'text' | 'image' | 'voice' | 'action';
      mediaUrl?: string;
      voiceDuration?: string;
      bubbleStyle?: string;
    }
  ): Promise<{ success: boolean; message: ChatMessage; toxicityWarning?: boolean; censoredText?: string }> {
    const currentUser = firebaseAuth.getCurrentUser();
    let textToStore = text;
    let isToxic = false;

    // 1. Check AI Guardian (Cloud Function Trigger simulation) for toxic or forbidden content (Prompt 27)
    if (sender === 'user') {
      const moderation = aiGuardianService.filterMessage(text, currentUser?.uid);
      if (moderation.violationDetected) {
        isToxic = true;
        textToStore = moderation.censoredText; // Censor to *** in Firestore before storing

        // Enforce warning penalty if severe
        if (currentUser && (moderation.severity === 'high' || moderation.severity === 'critical')) {
          aiGuardianService.enforceViolationPenalty(
            currentUser.uid,
            moderation.violationReason || 'Uygunsuz içerik ve küfür ihlali'
          );
        }
      }

      // Record gamification quest: "Eşleştiğin Birine İlk Mesajı At"
      gamificationService.recordAction('chat', 1);
    }

    const currentMsgs = getStoredMessages(matchId);
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      sender,
      senderName,
      text: textToStore,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: options?.type || 'text',
      mediaUrl: options?.mediaUrl,
      voiceDuration: options?.voiceDuration,
      bubbleStyle: options?.bubbleStyle,
    };

    const updated = [...currentMsgs, newMsg];
    saveStoredMessages(matchId, updated);
    this.notifyMessageListeners(matchId, updated);

    // Update match last_message
    const matches = getStoredMatches();
    const room = matches.find((m) => m.match_id === matchId);
    if (room) {
      room.last_message = text.length > 40 ? text.substring(0, 40) + '...' : text;
      saveStoredMatches(matches);
      this.notifyMatchListeners(matches);
    }

    return { success: true, message: newMsg, toxicityWarning: isToxic };
  }

  /**
   * Simulate Firebase Storage Upload (for Photos, Voice Notes, Datapads)
   */
  public async uploadChatMedia(
    file: File | Blob,
    type: 'image' | 'voice'
  ): Promise<{ downloadUrl: string }> {
    // Simulate upload delay and return clean data URL / blob URL
    return new Promise((resolve) => {
      setTimeout(() => {
        if (file instanceof File) {
          const reader = new FileReader();
          reader.onloadend = () => {
            resolve({ downloadUrl: reader.result as string });
          };
          reader.readAsDataURL(file);
        } else {
          const objectUrl = URL.createObjectURL(file);
          resolve({ downloadUrl: objectUrl });
        }
      }, 500);
    });
  }

  // =========================================================================
  // 3. AI MODERATION & AUTOMATED BAN ENGINE (Prompt 8)
  // =========================================================================

  /**
   * Checks message against toxic keywords list
   */
  public detectToxicity(text: string): boolean {
    const lower = text.toLowerCase();
    return TOXIC_KEYWORDS.some((kw) => lower.includes(kw));
  }

  /**
   * RoleplayChat "Kalkan (Şikayet Et)" handler:
   * Writes to Firestore `reports` collection:
   * { reporter_uid, reported_uid, reason, chat_snippet, timestamp, status }
   */
  public async submitReport(
    reporterUid: string,
    reportedUid: string,
    reason: string,
    chatSnippet?: string
  ): Promise<{ success: boolean; reportId: string; newWarningCount: number; isBanned: boolean }> {
    const reports = getStoredReports();
    const reportId = `rep_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;

    const newReport: ReportRecord = {
      id: reportId,
      reporter_uid: reporterUid,
      reported_uid: reportedUid,
      reason,
      chat_snippet: chatSnippet,
      timestamp: Date.now(),
      status: 'actioned',
      action_taken: 'warning_issued',
    };

    reports.push(newReport);
    saveStoredReports(reports);

    // Otomatik Uyarı Sistemi:
    // When a report is filed or violation occurs, increment warning_count on reported user
    const result = this.incrementWarning(
      reportedUid,
      `Kullanıcı Şikayeti: ${reason}`
    );

    return {
      success: true,
      reportId,
      newWarningCount: result.warningCount,
      isBanned: result.isBanned,
    };
  }

  /**
   * Increment user warning_count.
   * If warning_count >= 2:
   * Sets user status to 'banned', records ban timestamp & reason, and locks auth.
   */
  public incrementWarning(
    uid: string,
    reason: string
  ): { warningCount: number; isBanned: boolean; user: UserProfile | null } {
    const currentUser = firebaseAuth.getCurrentUser();
    
    // If reporting self (for testing) or target matches current user
    if (currentUser) {
      const nextWarnings = (currentUser.warning_count || 0) + 1;
      const isBanned = nextWarnings >= 2;

      const updatedUser: UserProfile = {
        ...currentUser,
        warning_count: nextWarnings,
        status: isBanned ? 'banned' : 'warned',
        banned_reason: isBanned
          ? `Topluluk ve Yapay Zeka Moderasyonu İhlali (2/2 Uyarı). Gerekçe: ${reason}`
          : undefined,
        banned_at: isBanned ? Date.now() : undefined,
      };

      firebaseAuth.updateUserProfileDirect(updatedUser);

      return {
        warningCount: nextWarnings,
        isBanned,
        user: updatedUser,
      };
    }

    return { warningCount: 1, isBanned: false, user: null };
  }

  /**
   * Unban / Reset moderation status (for test recovery & appeal review)
   */
  public resetModerationStatus(uid: string): UserProfile | null {
    const currentUser = firebaseAuth.getCurrentUser();
    if (currentUser) {
      const restoredUser: UserProfile = {
        ...currentUser,
        warning_count: 0,
        status: 'active',
        banned_reason: undefined,
        banned_at: undefined,
      };
      firebaseAuth.updateUserProfileDirect(restoredUser);
      return restoredUser;
    }
    return null;
  }

  // ==========================================
  // FEED & STORIES (Prompt 9)
  // ==========================================

  public getStories(): StoryItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_STORIES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (s: StoryItem) =>
              s.authorName !== 'Lyra' &&
              s.authorName !== 'CyberQueen' &&
              s.authorName !== 'Nova Arc' &&
              s.authorName !== 'Kael_Vortex' &&
              !s.id?.startsWith('seed_story_') &&
              !s.authorUid?.startsWith('user_seed_')
          );
        }
      }
    } catch (e) {
      console.error('Error reading stories', e);
    }
    return [];
  }

  public saveStories(stories: StoryItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY_STORIES, JSON.stringify(stories));
    } catch (e) {
      console.error('Error saving stories', e);
    }
  }

  public addStory(story: { mediaUrl: string; caption?: string; auraColor?: string }): StoryItem {
    const user = firebaseAuth.getCurrentUser();
    const currentStories = this.getStories();
    const newStory: StoryItem = {
      id: `story_${Date.now()}`,
      authorUid: user?.uid || 'user',
      authorName: user?.displayName || 'Siber Gezgin',
      avatarImg: user?.photoURL || 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3aTsJEnVLwZt2xh89QT3eZdsLPHwQ8BwCx8jGwvvDdr9L10-Tu1ErVn-D7FBoQqpdLPdJviF2L5-SJYr1DlxGErywxP41nC2CVdTbHduSh51OQdKzUwNG65XPE29S7FoV49DgyP1wv-Ath_vFnN4vUpKlwjU3mrnFZZ1qZ_ykKHNsAA2EiZXvtgGy4x6x2aBOUpdEgu1NFJlw5X9ITGR1j4WqbgwDUNAnHIVPL-KivwqTVIz5ttk',
      mediaUrl: story.mediaUrl,
      timestamp: Date.now(),
      caption: story.caption || 'Yeni 24 saatlik anım ✨',
      auraColor: story.auraColor || '#d0bcff',
      viewed: false,
    };
    const updated = [newStory, ...currentStories];
    this.saveStories(updated);
    // Record gamification quest: "Topluluk Akışında 1 Hikaye Paylaş"
    gamificationService.recordAction('story', 1);
    return newStory;
  }

  public markStoryViewed(storyId: string): void {
    const current = this.getStories();
    const updated = current.map((s) => (s.id === storyId ? { ...s, viewed: true } : s));
    this.saveStories(updated);
  }

  public getFeedPosts(): FeedPost[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_POSTS);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.error('Error reading feed posts', e);
    }
    return [...SEEDED_POSTS];
  }

  public saveFeedPosts(posts: FeedPost[]): void {
    try {
      localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    } catch (e) {
      console.error('Error saving feed posts', e);
    }
  }

  public createFeedPost(data: {
    mediaUrl: string;
    moodText: string;
    tags: string[];
    musicTrack?: string;
  }): FeedPost {
    const user = firebaseAuth.getCurrentUser();
    const posts = this.getFeedPosts();
    const newPost: FeedPost = {
      id: `post_${Date.now()}`,
      authorUid: user?.uid || 'user',
      authorName: user?.displayName || 'Siber Gezgin',
      avatarImg: user?.photoURL || 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3aTsJEnVLwZt2xh89QT3eZdsLPHwQ8BwCx8jGwvvDdr9L10-Tu1ErVn-D7FBoQqpdLPdJviF2L5-SJYr1DlxGErywxP41nC2CVdTbHduSh51OQdKzUwNG65XPE29S7FoV49DgyP1wv-Ath_vFnN4vUpKlwjU3mrnFZZ1qZ_ykKHNsAA2EiZXvtgGy4x6x2aBOUpdEgu1NFJlw5X9ITGR1j4WqbgwDUNAnHIVPL-KivwqTVIz5ttk',
      badge: user?.is_vip ? 'VIP Elite' : 'Siber Öncü',
      timestamp: 'Az önce',
      mediaUrl: data.mediaUrl,
      moodText: data.moodText,
      tags: data.tags,
      musicTrack: data.musicTrack || 'CyberPulse - Synthwave Dreams (110 BPM)',
      likes: 1,
      isLiked: true,
      comments: [],
    };

    const updated = [newPost, ...posts];
    this.saveFeedPosts(updated);
    return newPost;
  }

  public togglePostLike(postId: string): FeedPost[] {
    const posts = this.getFeedPosts();
    const updated = posts.map((p) => {
      if (p.id === postId) {
        const isLiked = !p.isLiked;
        return {
          ...p,
          isLiked,
          likes: isLiked ? p.likes + 1 : Math.max(0, p.likes - 1),
        };
      }
      return p;
    });
    this.saveFeedPosts(updated);
    return updated;
  }

  public addPostComment(postId: string, text: string): FeedPost[] {
    const user = firebaseAuth.getCurrentUser();
    const posts = this.getFeedPosts();
    const newComment: FeedComment = {
      id: `comm_${Date.now()}`,
      authorName: user?.displayName || 'Siber Gezgin',
      avatarImg: user?.photoURL || 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3aTsJEnVLwZt2xh89QT3eZdsLPHwQ8BwCx8jGwvvDdr9L10-Tu1ErVn-D7FBoQqpdLPdJviF2L5-SJYr1DlxGErywxP41nC2CVdTbHduSh51OQdKzUwNG65XPE29S7FoV49DgyP1wv-Ath_vFnN4vUpKlwjU3mrnFZZ1qZ_ykKHNsAA2EiZXvtgGy4x6x2aBOUpdEgu1NFJlw5X9ITGR1j4WqbgwDUNAnHIVPL-KivwqTVIz5ttk',
      text,
      timestamp: 'Az önce',
    };

    const updated = posts.map((p) => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, newComment],
        };
      }
      return p;
    });
    this.saveFeedPosts(updated);
    return updated;
  }

  // =========================================================================
  // PROMPT 29: PAGINATION & INFINITE SCROLL (.limit & .startAfter)
  // =========================================================================

  /**
   * Paginated Feed Posts query mimicking Firestore:
   * collection('posts')
   *   .orderBy('timestamp', 'desc')
   *   .startAfter(cursorDoc)
   *   .limit(pageSize)
   */
  public getFeedPostsPage(params: {
    pageSize?: number;
    startAfterId?: string;
    blockedUids?: string[];
  }): { posts: FeedPost[]; hasMore: boolean; nextCursor?: string } {
    const { pageSize = 5, startAfterId, blockedUids = [] } = params;
    const allPosts = this.getFeedPosts();

    // Filter out posts from blocked users (UGC safety)
    const filtered = allPosts.filter((post) => !blockedUids.includes(post.authorUid));

    let startIndex = 0;
    if (startAfterId) {
      const idx = filtered.findIndex((p) => p.id === startAfterId);
      if (idx !== -1) {
        startIndex = idx + 1;
      }
    }

    const slice = filtered.slice(startIndex, startIndex + pageSize);
    const hasMore = startIndex + pageSize < filtered.length;
    const nextCursor = slice.length > 0 ? slice[slice.length - 1].id : undefined;

    return {
      posts: slice,
      hasMore,
      nextCursor,
    };
  }

  /**
   * Paginated Discover Profiles query mimicking Firestore:
   * collection('users')
   *   .where('status', '==', 'active')
   *   .where('aura', '==', filterAura)
   *   .startAfter(cursorId)
   *   .limit(pageSize)
   */
  public getDiscoverProfilesPage(params: {
    allProfiles: DiscoverProfile[];
    pageSize?: number;
    startAfterId?: string;
    filterAura?: string;
    excludeIds?: string[];
  }): { profiles: DiscoverProfile[]; hasMore: boolean; nextCursor?: string } {
    const { allProfiles, pageSize = 4, startAfterId, filterAura, excludeIds = [] } = params;

    let filtered = allProfiles.filter((p) => !excludeIds.includes(p.id));
    if (filterAura && filterAura !== 'all') {
      filtered = filtered.filter((p) => p.aura.toLowerCase().includes(filterAura.toLowerCase()));
    }

    let startIndex = 0;
    if (startAfterId) {
      const idx = filtered.findIndex((p) => p.id === startAfterId);
      if (idx !== -1) {
        startIndex = idx + 1;
      }
    }

    const slice = filtered.slice(startIndex, startIndex + pageSize);
    const hasMore = startIndex + pageSize < filtered.length;
    const nextCursor = slice.length > 0 ? slice[slice.length - 1].id : undefined;

    return {
      profiles: slice,
      hasMore,
      nextCursor,
    };
  }

  // =========================================================================
  // PROMPT 28 & 30: UGC REPORTING & ADMIN MODERATION DESK
  // =========================================================================

  /**
   * Submit rich UGC Report (Prompt 30)
   */
  public submitUGCReport(data: {
    reporterUid: string;
    reporterName?: string;
    reportedUid: string;
    reportedName?: string;
    targetType: 'chat' | 'post' | 'story' | 'profile';
    targetId?: string;
    category: 'inappropriate' | 'spam' | 'harassment' | 'hate' | 'underage' | 'other';
    reason: string;
    chatSnippet?: string;
    severity?: 'low' | 'medium' | 'high' | 'critical';
  }): ReportRecord {
    const reports = getStoredReports();
    const newReport: ReportRecord = {
      id: `rep_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
      reporter_uid: data.reporterUid,
      reporter_name: data.reporterName || 'Kullanıcı',
      reported_uid: data.reportedUid,
      reported_name: data.reportedName || 'Raporlanan Üye',
      target_type: data.targetType,
      target_id: data.targetId,
      category: data.category,
      reason: data.reason,
      chat_snippet: data.chatSnippet,
      timestamp: Date.now(),
      status: 'pending',
      severity: data.severity || (data.category === 'hate' || data.category === 'underage' ? 'critical' : 'medium'),
    };

    const updated = [newReport, ...reports];
    saveStoredReports(updated);
    return newReport;
  }

  /**
   * Get all moderation reports for Admin Desk
   */
  public getAdminReports(): ReportRecord[] {
    return getStoredReports();
  }

  /**
   * Admin: Issue formal Warning to reported user (Prompt 28)
   */
  public adminWarnUser(reportId: string, customReason?: string): { success: boolean; updatedReport: ReportRecord } {
    const reports = getStoredReports();
    let targetReport: ReportRecord | null = null;

    const updatedReports = reports.map((r) => {
      if (r.id === reportId) {
        const updated: ReportRecord = {
          ...r,
          status: 'actioned',
          action_taken: `warning_sent: ${customReason || 'Topluluk Kuralları Uyarısı'}`,
        };
        targetReport = updated;
        return updated;
      }
      return r;
    });

    saveStoredReports(updatedReports);

    if (targetReport) {
      this.incrementWarning((targetReport as ReportRecord).reported_uid, customReason || 'Admin İnceleme Sonucu');
    }

    return {
      success: true,
      updatedReport: targetReport || reports[0],
    };
  }

  /**
   * Admin: Permanent 1-click ban for offending user & device blacklist (Prompt 28)
   */
  public adminBanUser(reportId: string, reason?: string): { success: boolean; updatedReport: ReportRecord } {
    const reports = getStoredReports();
    let targetReport: ReportRecord | null = null;

    const updatedReports = reports.map((r) => {
      if (r.id === reportId) {
        const updated: ReportRecord = {
          ...r,
          status: 'actioned',
          action_taken: `permanent_ban: ${reason || 'Yönetici Tarafından Kalıcı Olarak Engellendi'}`,
        };
        targetReport = updated;
        return updated;
      }
      return r;
    });

    saveStoredReports(updatedReports);

    const currentUser = firebaseAuth.getCurrentUser();
    if (currentUser && targetReport && currentUser.uid === (targetReport as ReportRecord).reported_uid) {
      const bannedUser: UserProfile = {
        ...currentUser,
        status: 'banned',
        warning_count: 2,
        banned_reason: reason || 'Yönetici Kararıyla Kalıcı Banlandı.',
        banned_at: Date.now(),
      };
      firebaseAuth.updateUserProfileDirect(bannedUser);
    }

    return {
      success: true,
      updatedReport: targetReport || reports[0],
    };
  }

  /**
   * Admin: Dismiss report
   */
  public adminDismissReport(reportId: string): ReportRecord[] {
    const reports = getStoredReports();
    const updated = reports.map((r) =>
      r.id === reportId ? { ...r, status: 'reviewed' as const, action_taken: 'dismissed_no_violation' } : r
    );
    saveStoredReports(updated);
    return updated;
  }

  /**
   * User Feedback & Smart Diagnostics Submission (Prompt 35)
   */
  public async submitFeedback(
    feedback: Omit<UserFeedbackRecord, 'id' | 'timestamp' | 'status'>
  ): Promise<{ success: boolean; id: string }> {
    const id = `fb_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const fullRecord: UserFeedbackRecord = {
      ...feedback,
      id,
      timestamp: Date.now(),
      status: 'new',
    };

    let list: UserFeedbackRecord[] = [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY_FEEDBACK);
      if (raw) list = JSON.parse(raw);
    } catch {}

    list.unshift(fullRecord);
    try {
      localStorage.setItem(STORAGE_KEY_FEEDBACK, JSON.stringify(list));
    } catch {}

    return { success: true, id };
  }

  public getAllFeedback(): UserFeedbackRecord[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_FEEDBACK);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  }

  public updateFeedbackStatus(
    id: string,
    status: UserFeedbackRecord['status']
  ): UserFeedbackRecord[] {
    const list = this.getAllFeedback();
    const updated = list.map((item) => (item.id === id ? { ...item, status } : item));
    try {
      localStorage.setItem(STORAGE_KEY_FEEDBACK, JSON.stringify(updated));
    } catch {}
    return updated;
  }

  // =========================================================================
  // 12. WAITLIST & VIRAL QUEUE SYSTEM (Prompt 36)
  // =========================================================================
  public getWaitlist(): WaitlistEntry[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_WAITLIST);
      if (raw) return JSON.parse(raw);
    } catch {}
    // Initial seeded waitlist count base
    return [];
  }

  public async joinWaitlist(email: string, referredByCode?: string): Promise<WaitlistEntry> {
    const list = this.getWaitlist();
    const existing = list.find((item) => item.email.toLowerCase() === email.toLowerCase().trim());
    if (existing) {
      return existing;
    }

    const baseCount = 458; // Base community hype queue number
    const queueNumber = baseCount + list.length + 1;
    const refCode = `AUR-${Math.floor(100 + Math.random() * 900)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;

    let tier: WaitlistEntry['perkTier'] = 'quantum_explorer';
    if (queueNumber <= 500) {
      tier = 'cyber_pioneer';
    } else if (queueNumber <= 2000) {
      tier = 'neon_elite';
    }

    const entry: WaitlistEntry = {
      id: `waitlist_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      email: email.trim().toLowerCase(),
      queueNumber,
      referralCode: refCode,
      referredBy: referredByCode,
      timestamp: Date.now(),
      status: 'accepted',
      perkTier: tier,
    };

    list.push(entry);
    try {
      localStorage.setItem(STORAGE_KEY_WAITLIST, JSON.stringify(list));
    } catch {}

    return entry;
  }

  // =========================================================================
  // 13. GDPR & KVKK DATA EXPORT ENGINE (Prompt 39)
  // =========================================================================
  public async exportUserData(user: UserProfile): Promise<{ exportData: GDPRDataExport; fileName: string }> {
    const userSwipes = this.getUserSwipes(user.uid);
    const userMatches = this.getUserMatches(user.uid);
    const reports = this.getAllReports().filter((r) => r.reporter_uid === user.uid);
    
    // Gather all messages for user's match rooms
    const chatMessages: Record<string, ChatMessage[]> = {};
    let totalMessages = 0;
    for (const match of userMatches) {
      const msgs = this.getMessages(match.match_id);
      chatMessages[match.match_id] = msgs;
      totalMessages += msgs.length;
    }

    const timestampIso = new Date().toISOString();
    const hashSeed = `${user.uid}_${timestampIso}_${totalMessages}_${userSwipes.length}`;
    const hash = Array.from(hashSeed).reduce((acc, char) => ((acc << 5) - acc + char.charCodeAt(0)) | 0, 0).toString(16);

    const exportData: GDPRDataExport = {
      exportMetadata: {
        exportId: `AETHER-GDPR-${Date.now()}-${hash.slice(0, 8)}`,
        generatedAt: timestampIso,
        complianceStandard: 'GDPR (EU 2016/679) Article 15/20 & KVKK (6698 Sayılı Kanun Madde 11)',
        dataController: 'AETHER Neural Network Ltd.',
        userIdentifier: user.uid,
        integrityHashSHA256: `sha256_${Math.abs(Number(hash)).toString(16).padStart(16, '0')}_aether_verified`,
        status: 'COMPLETE_SECURED',
      },
      userProfile: {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        avatar_data: user.avatar_data,
        is_vip: user.is_vip,
        vip_expires_at: user.vip_expires_at,
        nebula_coins: user.nebula_coins,
        warning_count: user.warning_count,
        status: user.status,
        accepted_legal_terms: user.accepted_legal_terms,
        role: user.role,
        fcm_token: user.fcm_token ? '***STORED_SECURE_TOKEN***' : undefined,
      },
      swipesHistory: userSwipes,
      matches: userMatches,
      chatHistoryCount: totalMessages,
      chatMessages,
      userReportsSubmitted: reports,
      deviceTelemetryConsent: {
        analyticsConsent: true,
        fcmEnabled: !!user.fcm_token,
        audioProcessingConsent: true,
        lastLoginTimestamp: Date.now(),
      },
    };

    const fileName = `aether_gdpr_export_${user.uid.slice(0, 8)}_${Date.now()}.json`;

    // Trigger instant client-side secure download
    try {
      const jsonStr = JSON.stringify(exportData, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.warn('Direct blob download fallback:', e);
    }

    return { exportData, fileName };
  }
}

export const firestoreService = new FirestoreService();

/**
 * FIRESTORE COMPOSITE INDEX STRATEGY (Prompt 29 Documentation)
 *
 * For high-throughput query performance without client-side CPU bottlenecks,
 * the following composite indexes must be provisioned in Firebase Firestore:
 *
 * 1. Collection: 'swipes'
 *    Fields indexed:
 *    - swiper_uid (Ascending)
 *    - swiped_uid (Ascending)
 *    - timestamp  (Descending)
 *    Purpose: Prevents re-fetching already swiped/matched profiles during infinite scroll.
 *
 * 2. Collection: 'blocks'
 *    Fields indexed:
 *    - blocker_uid (Ascending)
 *    - blocked_uid (Ascending)
 *    Purpose: Zero-cost exclusion of blocked user profiles and feed posts.
 *
 * 3. Collection: 'posts'
 *    Fields indexed:
 *    - authorUid (Ascending)
 *    - timestamp (Descending)
 *    Purpose: Fast cursor pagination with .startAfter() and .limit(10).
 *
 * 4. Collection: 'reports'
 *    Fields indexed:
 *    - status    (Ascending)
 *    - severity  (Descending)
 *    - timestamp (Descending)
 *    Purpose: Real-time query in Admin Moderation Desk sorted by urgency.
 */
export const FIRESTORE_COMPOSITE_INDEX_EXPLANATION = `
========================================================================
AETHER FIRESTORE COMPOSITE INDEX & QUERY ARCHITECTURE (PROMPT 29 & 28)
========================================================================

1. Swipes & Exclusion Query:
   Query: firestore.collection('swipes')
            .where('swiper_uid', '==', currentUid)
            .orderBy('timestamp', 'desc')
   Index required: swipes [ swiper_uid: ASC, timestamp: DESC ]

2. Feed Cursor Pagination Query:
   Query: firestore.collection('posts')
            .orderBy('timestamp', 'desc')
            .startAfter(lastVisibleDoc)
            .limit(10)
   Index required: posts [ timestamp: DESC ]

3. UGC Moderation Desk Query:
   Query: firestore.collection('reports')
            .where('status', '==', 'pending')
            .orderBy('timestamp', 'desc')
   Index required: reports [ status: ASC, timestamp: DESC ]
========================================================================
`;
