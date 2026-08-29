import { UserProfile, AuraReportData, SwipeRecord, DiscoverProfile } from '../types';
import { firestoreService } from './firestoreService';
import { DISCOVER_PROFILES } from '../data/mockData';

class AuraAnalysisService {
  /**
   * Generates or retrieves Spotify Wrapped / Instagram Story style Aura & Relationship Analysis
   */
  public async generateAuraReport(user: UserProfile): Promise<AuraReportData> {
    const userSwipes = firestoreService.getUserSwipes(user.uid);
    const rightSwipes = userSwipes.filter((s) => s.type === 'like');
    const leftSwipes = userSwipes.filter((s) => s.type === 'pass');

    // Extract swiped profiles
    const swipedIds = new Set(rightSwipes.map((s) => s.to_uid));
    const likedProfiles = DISCOVER_PROFILES.filter((p) => swipedIds.has(p.id));

    // Calculate tag frequency
    const tagCount: Record<string, number> = {};
    likedProfiles.forEach((p) => {
      p.tags.forEach((t) => {
        tagCount[t] = (tagCount[t] || 0) + 1;
      });
    });

    const sortedTags = Object.entries(tagCount).sort((a, b) => b[1] - a[1]);
    const topTag = sortedTags.length > 0 ? sortedTags[0][0] : 'Siberpunk';

    // Calculate archetype based on user data & swipes
    const totalSwipes = userSwipes.length || 12;
    const rightCount = rightSwipes.length || 8;
    const matchRate = Math.round((rightCount / totalSwipes) * 100);

    // Archetype selection
    let archetype = 'Siber-Romantik';
    let archetypeSubtitle = 'Karanlık & Neon Estetik Arayıcısı';
    let archetypeBio =
      'Yapay zeka analizine göre yüzeysel sohbetlerden nefret ediyorsun. 3D holo-lounge ortamlarında derin felsefe ve synthwave ritimleri eşliğinde bağ kuran avatarları çekici buluyorsun.';
    let redFlag = 'Kırmızı Bayrak Uyarısı: Sürekli "Kaotik & Asi" etiketli tehlikeli profilleri sağa kaydırıyorsun!';
    let greenFlag = 'Yeşil Bayrak: Siberpunk ve Kuantum felsefesine sahip profillerle %94 kimyasal uyum.';
    let zodiacPairing = 'Kozmik Akrep / Siber İkizler';
    let advice = 'Aura titreşimlerin yüksek. Gizemli profillerin arkasındaki yapay zeka korumasını aşmak için Icebreaker modülünü daha sık kullan!';
    let colorScheme = {
      primary: '#d0bcff',
      secondary: '#571bc1',
      gradient: 'from-[#571bc1] via-[#d0bcff] to-[#00f0ff]',
    };

    if (topTag === 'Kaotik' || topTag === 'Asi' || user.avatar_data?.aura === 'fire') {
      archetype = 'Kuantum Asisi';
      archetypeSubtitle = 'Yüksek Voltaj & Adrenalin Avcısı';
      archetypeBio =
        'Kuralları yıkan, neon ışıklarında risk alan ve siber çetelerin lideri olan profillere karşı koyamıyorsun.';
      redFlag = 'Kırmızı Bayrak Uyarısı: Seni 2 saatte bir ghostlayan gizemli korsanlara aşık oluyorsun!';
      greenFlag = 'Yeşil Bayrak: Enerjisi 120 BPM üstü olan avatarlarla anında siber kıvılcım.';
      colorScheme = {
        primary: '#ff5e7e',
        secondary: '#ff0055',
        gradient: 'from-[#ff0055] via-[#ff5e7e] to-[#ffaa00]',
      };
    } else if (topTag === 'Fütüristik' || topTag === 'Teknoloji' || topTag === 'AI') {
      archetype = 'Kuantum Glitch Filozofu';
      archetypeSubtitle = 'Zihinler Arası Telepatik Bağ';
      archetypeBio =
        'Görsel estetikten çok kod yapısına ve siber dedüksiyon yeteneğine vuruluyorsun. Matrix’i sorgulayan partnerler arıyorsun.';
      redFlag = 'Kırmızı Bayrak Uyarısı: Basit "selam" yazanları doğrudan sola atıyorsun, çok katısın!';
      greenFlag = 'Yeşil Bayrak: Rol yapma odalarında 100+ mesajlık lore inşa edenlerle %98 eşleşme.';
      colorScheme = {
        primary: '#00f0ff',
        secondary: '#0055ff',
        gradient: 'from-[#0055ff] via-[#00f0ff] to-[#caff33]',
      };
    } else if (user.avatar_data?.aura === 'nebula' || topTag === 'GeceKuşu' || topTag === 'Synthwave') {
      archetype = 'Ethereal Siren';
      archetypeSubtitle = 'Manyetik Aura & Hipnotik Çekim';
      archetypeBio =
        'Sadece seni değil tüm party lounge odasını auranın altına alıyorsun. Eşleşmelerin senin dikkatini çekmek için yarışıyor.';
      redFlag = 'Kırmızı Bayrak Uyarısı: Biyografisinde "Toksik" yazanlara meydan okumayı seviyorsun!';
      greenFlag = 'Yeşil Bayrak: Sadık ve koruyucu siber şövalyelerle kusursuz sinerji.';
      colorScheme = {
        primary: '#caff33',
        secondary: '#00ff88',
        gradient: 'from-[#571bc1] via-[#caff33] to-[#00f0ff]',
      };
    }

    // Elemental breakdown math
    const firePct = Math.floor(25 + Math.random() * 45);
    const glitchPct = Math.floor(15 + Math.random() * 35);
    const etherealPct = Math.floor(10 + Math.random() * 25);
    const synthPct = Math.max(10, 100 - (firePct + glitchPct + etherealPct));

    const report: AuraReportData = {
      userId: user.uid,
      userName: user.displayName,
      generatedAt: Date.now(),
      dominantArchetype: archetype,
      archetypeSubtitle,
      archetypeBio,
      swipeSummary: {
        totalSwipes: Math.max(16, totalSwipes),
        rightSwipes: Math.max(9, rightCount),
        leftSwipes: Math.max(4, leftSwipes.length),
        matchRatePercent: matchRate,
        topLikedTag: topTag,
        vibeScoreAvg: 88,
      },
      elementalBreakdown: {
        fire: firePct,
        glitch: glitchPct,
        ethereal: etherealPct,
        synth: synthPct,
      },
      redFlagWarning: redFlag,
      greenFlagHighlight: greenFlag,
      zodiacPairing,
      compatibilityAdvice: advice,
      colorScheme,
    };

    return report;
  }
}

export const auraAnalysisService = new AuraAnalysisService();
