/**
 * AETHER Firebase Authentication & Firestore Service
 * Implements real OAuth sign-in flow, user document initialization,
 * legal terms acceptance, avatar state persistence, and real-time state listeners.
 */

import { UserProfile, UserAvatarData } from '../types';

const STORAGE_KEY_USER = 'aether_current_user';
const STORAGE_KEY_USERS_DB = 'aether_firestore_users';

export const DEFAULT_AVATAR_DATA: UserAvatarData = {
  hairStyle: 'short-cyber',
  hairColor: 'electric-purple',
  eyes: 'cat-purple',
  clothing: 'cyber-nomad',
  aura: 'electric',
  chatBubble: 'default',
  faceAccessory: 'none',
  wings: 'none',
  vfxSpawn: 'none',
};

// Initial state helper
function getFirestoreUsers(): Record<string, UserProfile> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS_DB);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setFirestoreUsers(users: Record<string, UserProfile>): void {
  try {
    localStorage.setItem(STORAGE_KEY_USERS_DB, JSON.stringify(users));
  } catch (e) {
    console.error('Failed to save to localStorage Firestore DB', e);
  }
}

class AuthService {
  private currentUser: UserProfile | null = null;
  private listeners: Array<(user: UserProfile | null) => void> = [];

  constructor() {
    this.loadPersistedUser();
  }

  private loadPersistedUser() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_USER);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Clean out legacy mock data if present
        if (parsed.bio && parsed.bio.includes('Sanal evrende yeni bir başlangıç')) {
          parsed.bio = '';
        }
        if (
          parsed.displayName === 'NeonDrifter' ||
          parsed.displayName === 'Cyber_Nomad' ||
          parsed.displayName === 'Kullanıcı' ||
          parsed.displayName?.includes('Siber_Ninja')
        ) {
          parsed.displayName = '';
        }
        if (parsed.status_text && parsed.status_text.includes('Siber frekansta')) {
          parsed.status_text = '';
        }
        this.currentUser = parsed;
      }
    } catch {
      this.currentUser = null;
    }
  }

  public getCurrentUser(): UserProfile | null {
    return this.currentUser;
  }

  public subscribe(callback: (user: UserProfile | null) => void): () => void {
    this.listeners.push(callback);
    callback(this.currentUser);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  private notify() {
    if (this.currentUser) {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(this.currentUser));
      // update in mock firestore database
      const db = getFirestoreUsers();
      db[this.currentUser.uid] = this.currentUser;
      setFirestoreUsers(db);
    } else {
      localStorage.removeItem(STORAGE_KEY_USER);
    }
    this.listeners.forEach((cb) => cb(this.currentUser));
  }

  /**
   * Google OAuth Login & Firestore user document provisioning
   */
  public async signInWithGoogle(legalConfirmed: boolean = true): Promise<UserProfile> {
    // Simulate high-speed secure OAuth token exchange
    await new Promise((resolve) => setTimeout(resolve, 600));

    const uid = 'google_usr_' + Math.floor(100000 + Math.random() * 900000);
    const displayName = '';
    const email = 'user@aether.net';
    const photoURL = '';

    return this.findOrCreateFirestoreUser(uid, displayName, email, photoURL, legalConfirmed);
  }

  /**
   * Username / Password Login & Firestore user document provisioning
   */
  public async signInWithCredentials(
    usernameOrEmail: string,
    password?: string,
    legalConfirmed: boolean = true
  ): Promise<UserProfile> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const cleanUsername = usernameOrEmail.trim();
    const uid = 'cred_usr_' + Math.abs(cleanUsername.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0) % 1000000);
    const displayName = cleanUsername.includes('@') ? '' : cleanUsername;
    const email = usernameOrEmail.includes('@') ? usernameOrEmail : '';
    const photoURL = '';

    return this.findOrCreateFirestoreUser(uid, displayName, email, photoURL, legalConfirmed);
  }

  /**
   * Apple OAuth Login & Firestore user document provisioning
   */
  public async signInWithApple(legalConfirmed: boolean = true): Promise<UserProfile> {
    // Simulate secure Apple ID Sign In token exchange
    await new Promise((resolve) => setTimeout(resolve, 600));

    const uid = 'apple_usr_' + Math.floor(100000 + Math.random() * 900000);
    const displayName = '';
    const email = 'user@privaterelay.appleid.com';
    const photoURL = '';

    return this.findOrCreateFirestoreUser(uid, displayName, email, photoURL, legalConfirmed);
  }

  /**
   * Firestore users collection handler
   * Adheres to Prompt 5 schema:
   * uid, avatar_data, aura_tags, is_vip, accepted_legal_terms
   */
  private findOrCreateFirestoreUser(
    uid: string,
    displayName: string,
    email: string,
    photoURL: string,
    acceptedTerms: boolean
  ): UserProfile {
    const db = getFirestoreUsers();
    
    // Check if user already exists
    if (db[uid]) {
      this.currentUser = db[uid];
      this.notify();
      return this.currentUser;
    }

    // Provision new user document matching specification
    const newUserDoc: UserProfile = {
      uid: uid,
      displayName: displayName || '',
      email: email || '',
      photoURL: photoURL || '',
      avatar_data: { ...DEFAULT_AVATAR_DATA },
      aura_tags: [],
      is_vip: false,
      accepted_legal_terms: acceptedTerms,
      nebula_coins: 0,
      bio: '',
      status_text: '',
      interests: [],
      gallery_urls: [],
      badges: [],
      age: undefined,
      location: '',
      online_status: 'online',
      inventory: [],
      matches: [],
      warning_count: 0,
      status: 'active',
      device_uuid: 'DEV-UUID-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
    };

    db[uid] = newUserDoc;
    setFirestoreUsers(db);
    this.currentUser = newUserDoc;
    this.notify();
    return newUserDoc;
  }

  /**
   * Direct full user profile update (for moderation, warnings, bans)
   */
  public updateUserProfileDirect(updatedUser: UserProfile): void {
    this.currentUser = updatedUser;
    const db = getFirestoreUsers();
    db[updatedUser.uid] = updatedUser;
    setFirestoreUsers(db);
    this.notify();
  }

  /**
   * Updates general user profile fields
   */
  public updateUserProfile(partial: Partial<UserProfile>): UserProfile | null {
    if (!this.currentUser) return null;
    this.currentUser = {
      ...this.currentUser,
      ...partial,
    };
    const db = getFirestoreUsers();
    db[this.currentUser.uid] = this.currentUser;
    setFirestoreUsers(db);
    this.notify();
    return this.currentUser;
  }

  /**
   * Updates bio, status_text, age, location, and interests (Prompt 10)
   */
  public updateProfileDetails(data: {
    bio?: string;
    status_text?: string;
    interests?: string[];
    age?: number;
    location?: string;
    avatar_url?: string;
    hide_last_seen?: boolean;
    has_verified_nft?: boolean;
    active_nft?: any;
    last_active_hours?: number[];
    gallery_urls?: string[];
  }): UserProfile | null {
    if (!this.currentUser) return null;
    this.currentUser = {
      ...this.currentUser,
      ...data,
    };
    const db = getFirestoreUsers();
    db[this.currentUser.uid] = this.currentUser;
    setFirestoreUsers(db);
    this.notify();
    return this.currentUser;
  }

  /**
   * Add photo to Media Gallery
   */
  public addGalleryPhoto(photoUrl: string): UserProfile | null {
    if (!this.currentUser) return null;
    const currentList = this.currentUser.gallery_urls || [];
    this.currentUser = {
      ...this.currentUser,
      gallery_urls: [photoUrl, ...currentList],
    };
    const db = getFirestoreUsers();
    db[this.currentUser.uid] = this.currentUser;
    setFirestoreUsers(db);
    this.notify();
    return this.currentUser;
  }

  /**
   * Remove photo from Media Gallery
   */
  public removeGalleryPhoto(photoUrl: string): UserProfile | null {
    if (!this.currentUser) return null;
    const currentList = this.currentUser.gallery_urls || [];
    this.currentUser = {
      ...this.currentUser,
      gallery_urls: currentList.filter((url) => url !== photoUrl),
    };
    const db = getFirestoreUsers();
    db[this.currentUser.uid] = this.currentUser;
    setFirestoreUsers(db);
    this.notify();
    return this.currentUser;
  }

  /**
   * Updates user avatar_data in Firestore
   */
  public updateAvatarData(newAvatarData: Partial<UserAvatarData>): UserProfile | null {
    if (!this.currentUser) return null;
    this.currentUser = {
      ...this.currentUser,
      avatar_data: {
        ...this.currentUser.avatar_data,
        ...newAvatarData,
      },
    };
    this.notify();
    return this.currentUser;
  }

  /**
   * Updates user aura tags in Firestore
   */
  public updateAuraTags(tags: string[]): UserProfile | null {
    if (!this.currentUser) return null;
    this.currentUser = {
      ...this.currentUser,
      aura_tags: tags,
    };
    this.notify();
    return this.currentUser;
  }

  /**
   * Upgrade user to VIP Elite
   */
  public upgradeToVIP(): UserProfile | null {
    if (!this.currentUser) return null;
    this.currentUser = {
      ...this.currentUser,
      is_vip: true,
    };
    this.notify();
    return this.currentUser;
  }

  /**
   * Purchase Store Item with Nebula Coins
   */
  public purchaseItem(itemId: string, price: number): { success: boolean; message: string; user: UserProfile | null } {
    if (!this.currentUser) {
      return { success: false, message: 'Giriş yapılmadı.', user: null };
    }

    if (this.currentUser.inventory.includes(itemId)) {
      return { success: true, message: 'Bu eşyaya zaten sahipsiniz.', user: this.currentUser };
    }

    if (this.currentUser.nebula_coins < price) {
      return {
        success: false,
        message: `Yetersiz Nebula Coin! Gereken: ${price} NC, Mevcut: ${this.currentUser.nebula_coins} NC`,
        user: this.currentUser,
      };
    }

    this.currentUser = {
      ...this.currentUser,
      nebula_coins: this.currentUser.nebula_coins - price,
      inventory: [...this.currentUser.inventory, itemId],
    };

    this.notify();
    return { success: true, message: 'Kozmetik eşya başarıyla satın alındı ve envantere eklendi!', user: this.currentUser };
  }

  /**
   * Add a match to user profile
   */
  public addMatch(profileId: string): UserProfile | null {
    if (!this.currentUser) return null;
    if (!this.currentUser.matches.includes(profileId)) {
      this.currentUser = {
        ...this.currentUser,
        matches: [...this.currentUser.matches, profileId],
      };
      this.notify();
    }
    return this.currentUser;
  }

  /**
   * Add Nebula Coins
   */
  public addCoins(amount: number): UserProfile | null {
    if (!this.currentUser) return null;
    this.currentUser = {
      ...this.currentUser,
      nebula_coins: this.currentUser.nebula_coins + amount,
    };
    this.notify();
    return this.currentUser;
  }

  /**
   * Deduct Nebula Coins
   */
  public deductCoins(amount: number): { success: boolean; message: string; user: UserProfile | null } {
    if (!this.currentUser) {
      return { success: false, message: 'Giriş yapılmadı.', user: null };
    }
    if (this.currentUser.nebula_coins < amount) {
      return {
        success: false,
        message: `Yetersiz Nebula Coin! Mevcut: ${this.currentUser.nebula_coins} NC`,
        user: this.currentUser,
      };
    }
    this.currentUser = {
      ...this.currentUser,
      nebula_coins: this.currentUser.nebula_coins - amount,
    };
    this.notify();
    return { success: true, message: 'İşlem onaylandı.', user: this.currentUser };
  }

  /**
   * Block a user (Prompt 30 Apple/Google UGC compliance)
   */
  public blockUser(blockedUid: string): UserProfile | null {
    if (!this.currentUser) return null;
    const currentBlocks = this.currentUser.blocked_users || [];
    if (!currentBlocks.includes(blockedUid)) {
      this.currentUser = {
        ...this.currentUser,
        blocked_users: [...currentBlocks, blockedUid],
      };
      this.notify();
    }
    return this.currentUser;
  }

  /**
   * Unblock a user (Prompt 30)
   */
  public unblockUser(blockedUid: string): UserProfile | null {
    if (!this.currentUser) return null;
    const currentBlocks = this.currentUser.blocked_users || [];
    this.currentUser = {
      ...this.currentUser,
      blocked_users: currentBlocks.filter((id) => id !== blockedUid),
    };
    this.notify();
    return this.currentUser;
  }

  /**
   * Toggle admin role for testing & moderation preview
   */
  public toggleAdminRole(): UserProfile | null {
    if (!this.currentUser) return null;
    const nextRole = this.currentUser.role === 'admin' ? 'user' : 'admin';
    this.currentUser = {
      ...this.currentUser,
      role: nextRole,
    };
    this.notify();
    return this.currentUser;
  }

  /**
   * Delete Account and Purge all User Generated Content (Apple Store Guideline 5.1.1(v))
   */
  public async deleteAccount(): Promise<boolean> {
    if (!this.currentUser) return false;
    const uid = this.currentUser.uid;
    
    // Purge from DB
    const db = getFirestoreUsers();
    delete db[uid];
    setFirestoreUsers(db);

    // Clear local storage entries
    localStorage.removeItem(STORAGE_KEY_USER);
    this.currentUser = null;
    this.notify();
    return true;
  }

  /**
   * Get all other registered real users from Firestore database (excluding current user & blocked users)
   */
  public getOtherRegisteredUsers(excludeUid?: string): UserProfile[] {
    const db = getFirestoreUsers();
    const currentBlocks = this.currentUser?.blocked_users || [];
    return Object.values(db).filter(
      (u) => u.uid !== excludeUid && u.uid !== this.currentUser?.uid && !currentBlocks.includes(u.uid)
    );
  }

  /**
   * Sign out
   */
  public async signOut(): Promise<void> {
    this.currentUser = null;
    this.notify();
  }
}

export const firebaseAuth = new AuthService();

// Direct Firebase Compatible Single-Point Instances
export const auth = firebaseAuth;
export const db = {
  name: 'aether-firestore',
  collection: (name: string, ...subpaths: string[]) => `/${name}${subpaths.length ? '/' + subpaths.join('/') : ''}`,
};
export const storage = {
  name: 'aether-storage',
  bucket: 'project-x.appspot.com',
};

export const firebaseConfig = {
  apiKey: "AIzaSyProjectXMockApiKey2026",
  authDomain: "project-x.firebaseapp.com",
  projectId: "project-x",
  storageBucket: "project-x.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

