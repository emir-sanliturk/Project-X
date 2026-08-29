import { firebaseAuth } from './firebase';
import { UserProfile } from '../types';

/**
 * Kimlik Doğrulama Servisi (authService.ts)
 * Kullanıcı kayıt olduğunda otomatik olarak Firestore users koleksiyonunda yeni bir doküman oluşturulur.
 */

// Yeni Kullanıcı Kaydı & Varsayılan Profil Oluşturma
export const registerUser = async (
  email: string,
  password?: string,
  username?: string
): Promise<UserProfile> => {
  const cleanUsername = username?.trim() || email.split('@')[0] || 'Siber_Ninja_99';
  const cleanEmail = email.includes('@') ? email.trim() : `${cleanUsername.toLowerCase()}@projectx.net`;
  
  // Firebase Auth & Firestore user doc provisioning
  const user = await firebaseAuth.signInWithCredentials(cleanUsername, password, true);
  
  // Custom metadata update
  firebaseAuth.updateUserProfile({
    displayName: cleanUsername,
    email: cleanEmail,
    bio: 'Evrene yeni bir aura katıldı.',
    aura_tags: ['Siberpunk', 'Yeni Katıldı'],
    nebula_coins: 100,
    is_vip: false,
    status: 'active',
    online_status: 'online',
    avatar_url: 'https://placehold.co/400x600/0f172a/06b6d4?text=3D+Avatar',
  });

  return firebaseAuth.getCurrentUser() || user;
};

// Giriş Yapma
export const loginUser = async (emailOrUsername: string, password?: string): Promise<UserProfile> => {
  const user = await firebaseAuth.signInWithCredentials(emailOrUsername, password, true);
  return user;
};

// Çıkış Yapma
export const logoutUser = async (): Promise<void> => {
  await firebaseAuth.signOut();
};

export const getCurrentAuthUser = (): UserProfile | null => {
  return firebaseAuth.getCurrentUser();
};
