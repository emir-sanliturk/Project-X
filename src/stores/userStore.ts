import { useState, useEffect } from 'react';
import { UserProfile, UserAvatarData } from '../types';
import { firebaseAuth } from '../services/firebase';

/**
 * Global User State Store (Pinia / React Global Store Pattern)
 * Sınırsız Kaydırma (Swipe) & Ücretsiz AI Asistanı & Eşit Statülü Profil
 */
class UserStoreState {
  private listeners: Array<() => void> = [];
  public user: UserProfile | null = null;
  public isLoading: boolean = true;
  public error: string | null = null;

  constructor() {
    this.user = firebaseAuth.getCurrentUser();
    this.isLoading = false;

    // Listen to auth & profile changes
    firebaseAuth.subscribe((user) => {
      this.user = user;
      this.isLoading = false;
      this.notify();
    });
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
  public get currentUser(): UserProfile | null {
    return this.user;
  }

  public get profile(): UserProfile | null {
    return this.user;
  }

  public get isAuthenticated(): boolean {
    return !!this.user;
  }

  // Tüm kullanıcılar eşit statüdedir (VIP / ücretli ayrım yok)
  public get isVip(): boolean {
    return true;
  }

  public get auraTags(): string[] {
    return this.user?.aura_tags || [];
  }

  public get avatarData(): UserAvatarData | undefined {
    return this.user?.avatar_data;
  }

  public get avatarUrl(): string | undefined {
    return this.user?.avatar_url || this.user?.avatar_glb_url;
  }

  // Actions
  public async fetchUserProfile(uid: string): Promise<UserProfile | null> {
    this.isLoading = true;
    try {
      const user = firebaseAuth.getCurrentUser();
      if (user) {
        this.user = user;
        this.notify();
      }
      return this.user;
    } catch (err: any) {
      console.error('Profil yükleme hatası:', err);
      return null;
    } finally {
      this.isLoading = false;
      this.notify();
    }
  }

  /**
   * Sınırsız Beğeni Aksiyonu: Herhangi bir limit/günlük hak kontrolü olmadan direkt beğeni atılır
   */
  public likeUser(targetUserId: string): void {
    console.log(`Sınırsız beğeni gönderildi: ${targetUserId}`);
  }

  /**
   * Ücretsiz Mesajlaşma Aksiyonu: Ödeme veya jeton düşüşü olmadan direkt mesaj gönderilir
   */
  public sendMessage(chatId: string, messageText: string): void {
    console.log(`Mesaj iletildi (${chatId}): ${messageText}`);
  }

  public async updateAuraTags(newTags: string[]): Promise<UserProfile | null> {
    if (!this.user) return null;
    return this.updateProfile({ aura_tags: newTags });
  }

  public clearUser(): void {
    this.user = null;
    this.notify();
  }

  public async loginWithGoogle(): Promise<UserProfile> {
    this.isLoading = true;
    this.error = null;
    try {
      const user = await firebaseAuth.signInWithGoogle(true);
      this.user = user;
      this.notify();
      return user;
    } catch (err: any) {
      this.error = err.message || 'Giriş yapılamadı';
      throw err;
    } finally {
      this.isLoading = false;
      this.notify();
    }
  }

  public async loginWithApple(): Promise<UserProfile> {
    this.isLoading = true;
    this.error = null;
    try {
      const user = await firebaseAuth.signInWithApple(true);
      this.user = user;
      this.notify();
      return user;
    } catch (err: any) {
      this.error = err.message || 'Giriş yapılamadı';
      throw err;
    } finally {
      this.isLoading = false;
      this.notify();
    }
  }

  public async logout(): Promise<void> {
    await firebaseAuth.signOut();
    this.user = null;
    this.notify();
  }

  public async updateProfile(updates: Partial<UserProfile>): Promise<UserProfile | null> {
    if (!this.user) return null;
    const updated = {
      ...this.user,
      ...updates,
    };
    firebaseAuth.updateUserProfileDirect(updated);
    this.user = updated;
    this.notify();
    return this.user;
  }

  public async updateAvatar(
    avatarData: UserAvatarData,
    glbUrl?: string
  ): Promise<UserProfile | null> {
    if (!this.user) return null;
    const updates: Partial<UserProfile> = {
      avatar_data: avatarData,
      ...(glbUrl ? { avatar_url: glbUrl, avatar_glb_url: glbUrl } : {}),
    };
    return this.updateProfile(updates);
  }

  public async saveAvatarGlbUrl(glbUrl: string): Promise<UserProfile | null> {
    if (!this.user) return null;
    return this.updateProfile({
      avatar_url: glbUrl,
      avatar_glb_url: glbUrl,
    });
  }

  public async acceptLegalTerms(): Promise<UserProfile | null> {
    return this.updateProfile({ accepted_legal_terms: true });
  }
}

// Global Singleton Instance
export const userStore = new UserStoreState();

/**
 * Custom React Hook for Reactive Store Binding
 */
export function useUserStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = userStore.subscribe(() => {
      setTick((t) => t + 1);
    });
    return unsubscribe;
  }, []);

  return {
    user: userStore.user,
    currentUser: userStore.currentUser,
    profile: userStore.profile,
    isLoading: userStore.isLoading,
    error: userStore.error,
    isAuthenticated: userStore.isAuthenticated,
    isVip: true,
    auraTags: userStore.auraTags,
    avatarData: userStore.avatarData,
    avatarUrl: userStore.avatarUrl,
    likeUser: (targetUserId: string) => userStore.likeUser(targetUserId),
    sendMessage: (chatId: string, messageText: string) => userStore.sendMessage(chatId, messageText),
    fetchUserProfile: (uid: string) => userStore.fetchUserProfile(uid),
    loginWithGoogle: () => userStore.loginWithGoogle(),
    loginWithApple: () => userStore.loginWithApple(),
    logout: () => userStore.logout(),
    clearUser: () => userStore.clearUser(),
    updateProfile: (updates: Partial<UserProfile>) => userStore.updateProfile(updates),
    updateAuraTags: (newTags: string[]) => userStore.updateAuraTags(newTags),
    updateAvatar: (avatarData: UserAvatarData, glbUrl?: string) =>
      userStore.updateAvatar(avatarData, glbUrl),
    saveAvatarGlbUrl: (glbUrl: string) => userStore.saveAvatarGlbUrl(glbUrl),
    acceptLegalTerms: () => userStore.acceptLegalTerms(),
  };
}
