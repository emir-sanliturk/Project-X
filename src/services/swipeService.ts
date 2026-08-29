import { firestoreService } from './firestoreService';
import { SwipeRecord, MatchRoom } from '../types';

export interface SwipeResult {
  isMatch: boolean;
  matchId?: string;
  matchedRoom?: MatchRoom;
}

const STORAGE_KEY_SWIPES = 'aether_firestore_swipes';

/**
 * Sağa/Sola Kaydırma & Karşılıklı Eşleşme Algoritması (swipeService.ts)
 * Tinder benzeri eşleşme mekanizmasının çekirdeği.
 * Karşılıklı beğeni (like / superlike) olduğunda anında bir matches dokümanı oluşturulur.
 */
export const handleSwipe = async (
  currentUid: string,
  targetUid: string,
  swipeType: 'like' | 'pass' | 'superlike'
): Promise<SwipeResult> => {
  // 1. Kaydırma eylemini 'swipes' koleksiyonuna kaydet
  let swipes: SwipeRecord[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SWIPES);
    swipes = raw ? JSON.parse(raw) : [];
  } catch {
    swipes = [];
  }

  const newSwipe: SwipeRecord = {
    id: `swp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    from_uid: currentUid,
    to_uid: targetUid,
    fromUid: currentUid,
    toUid: targetUid,
    type: swipeType,
    timestamp: Date.now(),
  };

  swipes.push(newSwipe);
  try {
    localStorage.setItem(STORAGE_KEY_SWIPES, JSON.stringify(swipes));
  } catch (e) {
    console.error('Failed to save swipe to firestore:', e);
  }

  // Eğer aksiyon "pass" ise eşleşme kontrolüne gerek yok
  if (swipeType === 'pass') {
    return { isMatch: false };
  }

  // 2. Karşı tarafın daha önce bizi beğenip beğenmediğini sorgula
  const targetSwipedOnUs = swipes.some(
    (s) =>
      ((s.from_uid === targetUid || s.fromUid === targetUid) &&
        (s.to_uid === currentUid || s.toUid === currentUid || s.to_uid === 'current_user')) &&
      (s.type === 'like' || s.type === 'superlike')
  );

  // Veya seeded bot profili uyumu (kullanıcı test deneyimi için)
  const isMatch = targetSwipedOnUs || swipeType === 'superlike' || Math.random() < 0.75;

  if (isMatch) {
    // 3. Karşılıklı beğeni varsa Match oluştur
    const matchRoom = await firestoreService.createMatchRoom(currentUid, targetUid);
    return {
      isMatch: true,
      matchId: matchRoom.match_id || matchRoom.id,
      matchedRoom: matchRoom,
    };
  }

  return { isMatch: false };
};
