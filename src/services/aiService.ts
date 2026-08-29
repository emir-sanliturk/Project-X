import { GoogleGenAI } from '@google/genai';
import { aiGuardianService } from './aiGuardianService';

// Initialize Gemini Client safely
const apiKey =
  (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY) ||
  (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_GEMINI_API_KEY) ||
  '';

let aiClient: GoogleGenAI | null = null;
try {
  if (apiKey) {
    aiClient = new GoogleGenAI({ apiKey });
  }
} catch {
  aiClient = null;
}

export interface ProfileSnippet {
  aura_tags?: string[];
  tags?: string[];
  bio?: string;
  name?: string;
  archetype?: string;
}

/**
 * 🔮 AI Buzkıran (Icebreaker Generator):
 * İki kullanıcının profilini analiz edip yaratıcı, siberpunk temalı 3 açılış cümlesi üretir.
 */
export const generateIcebreaker = async (
  myProfile: ProfileSnippet,
  matchProfile: ProfileSnippet
): Promise<string[]> => {
  const myTags = (myProfile.aura_tags || myProfile.tags || ['Siberpunk', 'Gece Kuşu']).join(', ');
  const matchTags = (matchProfile.aura_tags || matchProfile.tags || ['Gamer', 'Anime Tutkunu']).join(', ');
  const myBio = myProfile.bio || 'Evrene yeni bir aura katıldı.';
  const matchBio = matchProfile.bio || 'Siber uzayda yeni maceralar arayan bir gezgin.';

  if (aiClient) {
    try {
      const prompt = `
Sen siberpunk temalı fütüristik bir sosyal ağın 'Sohbet Asistanısın'. 
Utangaç iki kullanıcı az önce eşleşti. Görevin, onların profillerini analiz edip, sohbeti başlatacak EĞLENCELİ, YARATICI ve SİBERPUNK temalı 3 kısa açılış cümlesi önermek. 
Lütfen sıkıcı "Naber" gibi kelimeler kullanma. Konuşma tarzın esprili, hafif geek ve doğrudan ilgi alanlarına değinen olsun.

Kullanıcı 1 (Mesajı atacak kişi): 
- Auralar / Etiketler: ${myTags}
- Biyografi: ${myBio}

Kullanıcı 2 (Karşı Taraf): 
- Auralar / Etiketler: ${matchTags}
- Biyografi: ${matchBio}

Çıktıyı JSON formatında ver: ["Cümle 1", "Cümle 2", "Cümle 3"]
`;

      const response = await aiClient.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text?.trim() || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, 3);
      }
    } catch (error) {
      console.warn('Gemini Icebreaker API call failed, using fallback generator:', error);
    }
  }

  // Contextual Cyberpunk Fallbacks based on profiles
  const fallbackList = [
    `⚡ "${matchTags.split(',')[0] || 'Siber'} sinyallerin radarımı kilitledi. Bir sonraki siberpunk görevinde ortağım olmaya ne dersin?"`,
    `🔮 Biyografindeki "${matchBio.slice(0, 25)}..." detayı tam bir kuantum hacker enerjisi yayıyor!`,
    `🥷 3D holografik frekansımız %98 uyumlu çıktı. Hangi synthwave parçasıyla geceyi başlatıyoruz?`,
    `👾 Neon sokaklarda gezerken aura izinle karşılaştım. Birlikte bir siber kafe yağmalayalım mı?`,
    `✨ Auralarımız rezonansa girdi! Kod yazarken mi yoksa oyun oynarken mi daha tehlikelisin?`,
  ];

  // Shuffle and pick 3
  return fallbackList.sort(() => 0.5 - Math.random()).slice(0, 3);
};

/**
 * 🛡️ AI Kalkanı (Toxicity & Content Moderation Filter):
 * Gönderilen mesajın toksik, taciz, küfür veya kural ihlali içerip içermediğini analiz eder.
 * @returns boolean: true if toxic (mesaj engellenmeli), false if clean/safe
 */
export const checkMessageToxicity = async (messageText: string): Promise<boolean> => {
  if (!messageText || !messageText.trim()) return false;

  // 1. Instant local NLP rule-engine check (zero latency)
  const localCheck = aiGuardianService.filterMessage(messageText);
  if (!localCheck.isClean || localCheck.violationDetected) {
    return true;
  }

  // 2. Gemini AI Deep Contextual Toxicity check if available
  if (aiClient) {
    try {
      const prompt = `
Aşağıdaki mesajı analiz et. Eğer mesajda ağır küfür, ırkçılık, şiddet tehdidi, cinsel taciz, dolandırıcılık veya ağır hakaret varsa 'TOXIC' dön, eğer zararsız veya sadece normal bir argo/espri/arkadaşça şaka ise 'SAFE' dön. Sadece tek kelime (TOXIC veya SAFE) cevap ver.

Mesaj: "${messageText}"
`;

      const response = await aiClient.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const decision = response.text?.trim().toUpperCase();
      return decision?.includes('TOXIC') || false;
    } catch (error) {
      console.warn('Gemini Toxicity check fallback to local check:', error);
      return !localCheck.isClean;
    }
  }

  return !localCheck.isClean;
};

/**
 * 🪄 Gerçek Zamanlı AI Sohbet Önerisi & Sihirli Değnek:
 * Sohbet geçmişini analiz edip akıcı ve bağlama uygun 3 yanıt önerisi üretir.
 */
export const getAIResponse = async (
  chatHistory: Array<{ text: string; isMine: boolean; sender?: string } | string>,
  partnerName?: string
): Promise<string[]> => {
  if (aiClient && chatHistory && chatHistory.length > 0) {
    try {
      const historyStr = chatHistory
        .map((m) => (typeof m === 'string' ? m : `${m.isMine ? 'Ben' : partnerName || 'Karşı Taraf'}: ${m.text}`))
        .slice(-5)
        .join('\n');

      const prompt = `
Sen siberpunk fütüristik bir sosyal ağın akıllı sohbet asistanısın.
Aşağıdaki son mesajlaşma geçmişine göre, kullanıcının karşı tarafa gönderebileceği samimi, zekice ve siberpunk evrenine uygun 3 kısa yanıt önerisi üret.

Sohbet Geçmişi:
${historyStr}

Lütfen JSON array formatında tam 3 adet kısa Türkçe cümle döndür.
Örnek format: ["Harika bir fikir, kesinlikle katılmalıyım!", "Bunu daha önce hiç düşünmemiştim, biraz daha anlatsana?", "Tam aradığım enerji, ne zaman buluşuyoruz?"]
`;

      const response = await aiClient.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      const text = response.text?.trim() || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, 3);
      }
    } catch (error) {
      console.warn('Gemini chat suggestions API fallback:', error);
    }
  }

  // Akıllı ve dinamik yedek öneriler
  const dynamicFallbacks = [
    'Bu konu hakkında daha fazla ne düşünüyorsun?',
    'Gerçekten harika bir detay! Biraz daha anlatsana.',
    'Tam siberpunk bir bakış açısı, buna katılıyorum.',
    'Harika bir enerji yakaladık, kesinlikle plan yapalım! ✨',
    'Bunu duyduğuma çok sevindim, devamını sabırsızlıkla bekliyorum.',
  ];

  return dynamicFallbacks.sort(() => 0.5 - Math.random()).slice(0, 3);
};

