import { useState, useEffect } from 'react';
import { MatchRoom, ChatMessage, DiscoverProfile } from '../types';
import { firestoreService } from '../services/firestoreService';
import { DISCOVER_PROFILES } from '../data/mockData';

/**
 * Global Chat & Match State Store (Pinia / React Store Pattern)
 * Prompt 12: Centralized Chat, Matches, Unread Notification & Swipe State Management
 */
class ChatStoreState {
  private listeners: Array<() => void> = [];
  private unsubscribeMessages: (() => void) | null = null;

  public matches: MatchRoom[] = [];
  public activeMatchId: string | null = null;
  public activeMessages: ChatMessage[] = [];
  public swipedUserIds: string[] = [];
  public isCallActive: boolean = false;
  public callType: 'voice' | 'video' | null = null;
  public isLoading: boolean = false;

  constructor() {
    this.refreshMatches();
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((l) => l());
  }

  // Getters
  public get activeMatch(): MatchRoom | undefined {
    return this.matches.find((m) => m.match_id === this.activeMatchId || (m as any).id === this.activeMatchId);
  }

  public get currentMessages(): ChatMessage[] {
    return this.activeMessages;
  }

  public get unreadCount(): number {
    return this.unreadCountTotal;
  }

  public get unreadCountTotal(): number {
    return this.matches.reduce((sum, m) => sum + (m.unreadCount || 0), 0);
  }

  public get currentMatchProfile(): DiscoverProfile | null {
    if (!this.activeMatchId) return null;
    const profile = DISCOVER_PROFILES.find(
      (p) => this.activeMatchId?.includes(p.id) || this.activeMatchId === p.id
    );
    return profile || null;
  }

  // Actions
  public refreshMatches(userUid: string = 'current_user'): void {
    this.matches = firestoreService.getMatchesForUser(userUid);
    this.swipedUserIds = firestoreService.getSwipedUserIds(userUid);
    this.notify();
  }

  /**
   * Action: Realtime subscription to matches for user
   */
  public subscribeToMatches(userUid: string = 'current_user'): () => void {
    this.refreshMatches(userUid);
    return firestoreService.subscribeToMatchUpdates(userUid, (updatedMatches) => {
      this.matches = updatedMatches;
      this.notify();
    });
  }

  /**
   * Action: Set active match room and subscribe to real-time messages (onSnapshot)
   */
  public setActiveMatch(matchId: string | null): void {
    if (this.activeMatchId === matchId) return;

    if (this.unsubscribeMessages) {
      this.unsubscribeMessages();
      this.unsubscribeMessages = null;
    }

    this.activeMatchId = matchId;

    if (matchId) {
      // Mark as read in matches list
      this.matches = this.matches.map((m) =>
        m.match_id === matchId ? { ...m, unreadCount: 0 } : m
      );

      // Subscribe to real-time Firestore onSnapshot messages
      this.unsubscribeMessages = firestoreService.subscribeToMessages(
        matchId,
        (messages: ChatMessage[]) => {
          this.activeMessages = messages;
          this.notify();
        }
      );
    } else {
      this.activeMessages = [];
    }

    this.notify();
  }

  /**
   * Action: Record Swipe with mutual match detection
   */
  public async recordSwipe(
    fromUid: string,
    toUid: string,
    type: 'like' | 'pass'
  ): Promise<{ isMatch: boolean; matchRoom?: MatchRoom }> {
    const result = await firestoreService.recordSwipe(fromUid, toUid, type);
    this.refreshMatches(fromUid);

    if (result.isMatch && result.matchRoom) {
      this.matches = [result.matchRoom, ...this.matches.filter((m) => m.match_id !== result.matchRoom?.match_id)];
      this.notify();
    }

    return result;
  }

  /**
   * Action: Send Message in active match
   */
  public async sendMessage(
    sender: 'user' | 'match' | 'system',
    senderName: string,
    text: string,
    options?: {
      type?: 'text' | 'image' | 'voice' | 'action';
      mediaUrl?: string;
      voiceDuration?: string;
      bubbleStyle?: string;
    }
  ): Promise<{ success: boolean; message: ChatMessage; toxicityWarning?: boolean }> {
    if (!this.activeMatchId) {
      throw new Error('Aktif sohbet seçilmedi');
    }

    const result = await firestoreService.sendMessage(
      this.activeMatchId,
      sender,
      senderName,
      text,
      options
    );

    // Refresh matches to reflect latest message snippet
    this.refreshMatches();

    return result;
  }

  /**
   * Action: Upload & Send Media (Image or Voice Note)
   */
  public async sendMedia(
    file: File | Blob,
    type: 'image' | 'voice',
    senderName: string,
    caption?: string
  ): Promise<{ success: boolean; message: ChatMessage }> {
    if (!this.activeMatchId) {
      throw new Error('Aktif sohbet bulunamadı');
    }

    const upload = await firestoreService.uploadChatMedia(file, type);

    return this.sendMessage('user', senderName, caption || (type === 'image' ? '📷 Fotoğraf Gönderildi' : '🎙️ Ses Kaydı'), {
      type,
      mediaUrl: upload.downloadUrl,
      voiceDuration: type === 'voice' ? '0:08' : undefined,
    });
  }

  /**
   * Action: Submit Safety Report (Prompt 8 & 11)
   */
  public async submitReport(
    reporterUid: string,
    reportedUid: string,
    reason: string,
    chatSnippet?: string
  ) {
    return firestoreService.submitReport(reporterUid, reportedUid, reason, chatSnippet);
  }

  /**
   * Action: Start WebRTC Holographic Voice / Video Call
   */
  public startCall(type: 'voice' | 'video'): void {
    this.isCallActive = true;
    this.callType = type;
    this.notify();
  }

  /**
   * Action: End Call
   */
  public endCall(): void {
    this.isCallActive = false;
    this.callType = null;
    this.notify();
  }
}

// Global Singleton Instance
export const chatStore = new ChatStoreState();

/**
 * Custom React Hook for Reactive Chat Store Binding
 */
export function useChatStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = chatStore.subscribe(() => {
      setTick((t) => t + 1);
    });
    return unsubscribe;
  }, []);

  return {
    matches: chatStore.matches,
    activeMatchId: chatStore.activeMatchId,
    activeMatch: chatStore.activeMatch,
    activeMessages: chatStore.activeMessages,
    currentMessages: chatStore.currentMessages,
    unreadCount: chatStore.unreadCount,
    unreadCountTotal: chatStore.unreadCountTotal,
    currentMatchProfile: chatStore.currentMatchProfile,
    swipedUserIds: chatStore.swipedUserIds,
    isCallActive: chatStore.isCallActive,
    callType: chatStore.callType,
    refreshMatches: (userUid?: string) => chatStore.refreshMatches(userUid),
    subscribeToMatches: (userUid?: string) => chatStore.subscribeToMatches(userUid),
    setActiveMatch: (matchId: string | null) => chatStore.setActiveMatch(matchId),
    recordSwipe: (fromUid: string, toUid: string, type: 'like' | 'pass') =>
      chatStore.recordSwipe(fromUid, toUid, type),
    sendMessage: (
      sender: 'user' | 'match' | 'system',
      senderName: string,
      text: string,
      options?: {
        type?: 'text' | 'image' | 'voice' | 'action';
        mediaUrl?: string;
        voiceDuration?: string;
        bubbleStyle?: string;
      }
    ) => chatStore.sendMessage(sender, senderName, text, options),
    sendMedia: (
      file: File | Blob,
      type: 'image' | 'voice',
      senderName: string,
      caption?: string
    ) => chatStore.sendMedia(file, type, senderName, caption),
    submitReport: (
      reporterUid: string,
      reportedUid: string,
      reason: string,
      chatSnippet?: string
    ) => chatStore.submitReport(reporterUid, reportedUid, reason, chatSnippet),
    startCall: (type: 'voice' | 'video') => chatStore.startCall(type),
    endCall: () => chatStore.endCall(),
  };
}
