import { useState, useEffect } from 'react';
import { firebaseAuth } from '../services/firebase';
import { UserProfile } from '../types';

/**
 * Kullanıcı Giriş & Kayıt Deposu (authStore.ts)
 * Authentication ve profil durumunu yöneten reaktif store yapısı.
 */
class AuthStoreState {
  private listeners: Array<() => void> = [];
  public user: UserProfile | null = null;
  public profileData: UserProfile | null = null;
  public loading: boolean = true;

  constructor() {
    this.user = firebaseAuth.getCurrentUser();
    this.profileData = this.user;
    this.loading = false;

    firebaseAuth.subscribe((currentUser) => {
      this.user = currentUser;
      this.profileData = currentUser;
      this.loading = false;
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

  // Oturum Durumunu Dinleyici (Uygulama Açıldığında Çalışır)
  public async initAuth(): Promise<UserProfile | null> {
    this.loading = true;
    try {
      const current = firebaseAuth.getCurrentUser();
      this.user = current;
      this.profileData = current;
      return current;
    } finally {
      this.loading = false;
      this.notify();
    }
  }

  // Yeni Kullanıcı Kaydı
  public async register(email: string, password: string, name: string, age: number | string): Promise<UserProfile> {
    this.loading = true;
    try {
      const userProfile = await firebaseAuth.signInWithCredentials(name || email, password, true);
      if (userProfile) {
        userProfile.email = email;
        userProfile.age = Number(age) || userProfile.age || 22;
        userProfile.displayName = name || userProfile.displayName;
        firebaseAuth.updateUserProfileDirect(userProfile);
      }
      this.user = userProfile;
      this.profileData = userProfile;
      return userProfile;
    } finally {
      this.loading = false;
      this.notify();
    }
  }

  // Kullanıcı Girişi
  public async login(email: string, password: string): Promise<UserProfile | null> {
    this.loading = true;
    try {
      const user = await firebaseAuth.signInWithCredentials(email, password, true);
      this.user = user;
      this.profileData = user;
      return user;
    } finally {
      this.loading = false;
      this.notify();
    }
  }

  // Profil Detaylarını Çekme
  public async fetchUserProfile(uid: string): Promise<UserProfile | null> {
    const user = firebaseAuth.getCurrentUser();
    if (user && user.uid === uid) {
      this.profileData = user;
      this.user = user;
      this.notify();
      return user;
    }
    return null;
  }

  // Çıkış Yapma
  public async logout(): Promise<void> {
    await firebaseAuth.signOut();
    this.user = null;
    this.profileData = null;
    this.notify();
  }
}

export const authStore = new AuthStoreState();

export const useAuthStore = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    return authStore.subscribe(() => {
      setTick((t) => t + 1);
    });
  }, []);

  return {
    user: authStore.user,
    profileData: authStore.profileData,
    loading: authStore.loading,
    initAuth: () => authStore.initAuth(),
    register: (email: string, password: string, name: string, age: number | string) =>
      authStore.register(email, password, name, age),
    login: (email: string, password: string) => authStore.login(email, password),
    fetchUserProfile: (uid: string) => authStore.fetchUserProfile(uid),
    logout: () => authStore.logout(),
  };
};
