import { firestoreService } from './firestoreService';
import { firebaseAuth } from './firebase';
import { ChatMessage } from '../types';

/**
 * Gerçek Zamanlı Mesajlaşma Servisi (chatService.ts)
 * Firestore onSnapshot yapısı kullanılarak mesajların canlı olarak ekrana düşmesi sağlanır.
 */

// Anlık Mesajları Dinle (Realtime Listener)
export const subscribeToMessages = (
  matchId: string,
  callback: (messages: ChatMessage[]) => void
): (() => void) => {
  return firestoreService.subscribeToMessages(matchId, (messages) => {
    callback(messages);
  });
};

// Mesaj Gönder
export const sendMessage = async (
  matchId: string,
  senderUid: string,
  text: string,
  type: 'text' | 'voice' | 'image' | 'action' = 'text'
): Promise<ChatMessage | null> => {
  if (!text || !text.trim()) return null;

  const currentUser = firebaseAuth.getCurrentUser();
  const senderName = currentUser?.displayName || 'You';

  const res = await firestoreService.sendMessage(
    matchId,
    'user',
    senderName,
    text,
    {
      type,
    }
  );

  return res.message || null;
};

// Yeni Mesaj Gönderme (sendMessageToDb alias)
export const sendMessageToDb = async (
  chatId: string,
  senderId: string,
  text: string
): Promise<ChatMessage | null> => {
  return sendMessage(chatId, senderId, text, 'text');
};
