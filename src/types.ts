import type { ReactNode } from 'react';

export type PageRoute = 'login' | 'landing' | 'avatar-creator' | 'discover' | 'feed' | 'chat' | 'chat-detail' | 'party' | 'store' | 'profile' | 'other-profile' | 'admin' | 'dev-panel';

export interface DailyQuest {
  id: string;
  title: string;
  description: string;
  rewardCoins: number;
  icon: string;
  targetCount: number;
  currentCount: number;
  completed: boolean;
  claimed: boolean;
  category: 'swipe' | 'story' | 'chat' | 'social';
}

export interface DailyStreakData {
  currentStreak: number;
  lastClaimDate: string; // YYYY-MM-DD
  claimedDays: number[];
  canClaimToday: boolean;
  rewards: Array<{ day: number; coins: number; label: string; badge?: string }>;
}

export interface PartyParticipant {
  uid: string;
  displayName: string;
  avatarImg: string;
  avatar_data?: UserAvatarData;
  x: number; // 0 to 100 percentage inside room
  y: number; // 0 to 100 percentage inside room
  isSpeaking: boolean;
  isMuted: boolean;
  volume: number; // 0.0 to 1.0 (Spatial audio distance calculated)
  isVip?: boolean;
  auraColor?: string;
  activeStatus?: string;
}

export interface PartyGift {
  id: string;
  name: string;
  icon: string;
  coinPrice: number;
  animationType: 'cocktail' | 'fire' | 'heart' | 'firework' | 'cyber_disk';
  vfxColor: string;
}

export interface PartyRoom {
  id: string;
  title: string;
  theme: 'cyberpunk_bar' | 'orbital_station' | 'lofi_sanctuary' | 'neon_nightclub';
  themeName: string;
  description: string;
  bgGradient: string;
  bgPattern: string;
  musicTrack: string;
  musicBpm: number;
  maxParticipants: number;
  participants: PartyParticipant[];
  ambientColor: string;
}

export interface UserAvatarData {
  hairStyle: string; // 'short-cyber' | 'flowing-bio' | 'dreadlocks' | 'holo-bob'
  hairColor: string; // 'neon-cyan' | 'electric-purple' | 'flame-orange' | 'white-silver'
  eyes: string; // 'cyber-blue' | 'cat-purple' | 'red-sensor' | 'emerald-glow'
  clothing: string; // 'fire-jacket' | 'neon-streetwear' | 'stealth-tactical' | 'luminescent-robe' | 'cyber-nomad'
  aura: string; // 'electric' | 'nebula' | 'pixel-rain' | 'toxic-glow' | 'stardust'
  chatBubble: string; // 'default' | 'glitch' | 'toxic' | 'hologram'
  faceAccessory?: string; // 'holo-visor' | 'cyber-tattoo' | 'none'
  wings?: string; // 'neon-wings' | 'none'
  vfxSpawn?: string; // 'cyber-spawn' | 'stardust-trail' | 'none'
  voiceModel?: string; // 'cyberpunk_deep' | 'anime_chibi' | 'robotic_synth' | 'futuristic_siren' | 'synthwave_echo'
}

export interface VoiceModel {
  id: string;
  name: string;
  description: string;
  category: 'cyberpunk' | 'anime' | 'robot' | 'ethereal' | 'synthwave';
  pitchShift: number; // Semitones / scale
  formantShift: number;
  effectType: 'vocoder' | 'pitch_down' | 'pitch_up' | 'ethereal_echo' | 'robotic_ring';
  badge: string;
  color: string;
  iconName: string;
  isVipOnly?: boolean;
}

export interface VibeCheckQuestion {
  id: string;
  question: string;
  category: string;
  timeLimitSec: number;
  optionA: {
    text: string;
    vibeTag: string;
    icon: string;
  };
  optionB: {
    text: string;
    vibeTag: string;
    icon: string;
  };
}

export interface VibeCheckMatchResult {
  matchedProfile: DiscoverProfile;
  compatibilityScore: number;
  chosenOption: 'A' | 'B';
  chosenOptionText: string;
  reactionTimeSeconds: number;
  vibeSynergy: string;
  isDestinyMatch: boolean;
}

export interface UserFeedbackRecord {
  id: string;
  userUid: string;
  userName: string;
  userEmail: string;
  type: 'bug' | 'feature_request';
  category: 'audio' | 'matching' | 'avatar' | 'store' | 'feed' | 'other';
  severity?: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  expectedBehavior?: string;
  deviceInfo: {
    os: string;
    platform: string;
    screenResolution: string;
    appVersion: string;
    deviceUuid?: string;
    currentRoute: string;
    isOnline: boolean;
  };
  status: 'new' | 'investigating' | 'resolved' | 'planned';
  timestamp: number;
}

export interface PitchDeckSlide {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  badge: string;
  content: ReactNode;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  avatar_url?: string; // 3D GLB model or Ready Player Me URL (Prompt 13)
  avatar_glb_url?: string;
  avatar_data: UserAvatarData;
  aura_tags: string[];
  is_vip: boolean;
  vip_expires_at?: number; // Epoch timestamp for subscription expiry check
  vip_plan?: 'monthly' | 'yearly' | 'lifetime';
  accepted_legal_terms: boolean;
  nebula_coins: number;
  fcm_token?: string; // FCM Push Notification Device Token (Prompt 15)
  notifications_enabled?: boolean;
  title?: string;
  bio?: string;
  status_text?: string;
  interests?: string[];
  gallery_urls?: string[];
  badges?: string[];
  age?: number;
  location?: string;
  online_status?: 'online' | 'in_lounge' | 'offline';
  inventory: string[]; // item IDs
  matches: string[]; // profile IDs
  warning_count: number;
  status: 'active' | 'warned' | 'banned';
  banned_reason?: string;
  banned_at?: number;
  device_uuid?: string;
  role?: 'admin' | 'user';
  blocked_users?: string[];
  hide_last_seen?: boolean; // Prompt 40: Privacy control
  spotify_connected?: boolean; // Prompt 42: Spotify Live Vibe
  spotify_track?: SpotifyLiveTrack; // Prompt 42: Live track
  wallet_address?: string; // Prompt 44: Web3 Wallet
  nft_avatar?: NFTAvatarItem; // Prompt 44: NFT Avatar
  has_verified_nft?: boolean; // Prompt 44: Hexagon Verified VIP
  last_active_hours?: number[]; // Prompt 46: AI Golden Hour push scheduling
}

export interface PushNotificationPayload {
  id: string;
  title: string;
  body: string;
  type: 'match' | 'message' | 'system' | 'gift';
  icon?: string;
  image?: string;
  targetId?: string; // match ID, profile ID, or store URL
  data?: {
    matchId?: string;
    senderName?: string;
    route?: PageRoute;
    avatarImg?: string;
    coins?: number;
  };
  timestamp: number;
}

export interface VIPPlanPackage {
  id: string;
  name: string;
  tagline: string;
  price: string;
  priceAmount: number;
  period: 'month' | 'year' | 'lifetime' | 'one_time';
  badge: string;
  popular?: boolean;
  features: string[];
  bonusCoins: number;
  exclusiveAura: string;
  revenueCatIdentifier: string;
}

export interface PurchaseTransaction {
  id: string;
  userId: string;
  packageId: string;
  packageName: string;
  amount: number;
  currency: string;
  status: 'success' | 'refunded' | 'failed';
  timestamp: number;
  provider: 'revenuecat' | 'stripe' | 'apple_iap' | 'google_play';
  entitlements: string[];
}

export interface Engine3DConfig {
  wireframe: boolean;
  autoRotate: boolean;
  rotationSpeed: number;
  glowIntensity: number;
  lightingPreset: 'cyberpunk' | 'neon-matrix' | 'sunset-synth' | 'deep-void';
  cameraDistance: number;
  auraEffect: boolean;
}

export interface StoryItem {
  id: string;
  authorUid: string;
  authorName: string;
  avatarImg: string;
  mediaUrl: string;
  timestamp: number;
  caption?: string;
  auraColor?: string;
  viewed?: boolean;
}

export interface FeedComment {
  id: string;
  authorName: string;
  avatarImg: string;
  text: string;
  timestamp: string;
}

export interface FeedPost {
  id: string;
  authorUid: string;
  authorName: string;
  avatarImg: string;
  badge: string;
  timestamp: string;
  mediaUrl: string;
  moodText: string;
  tags: string[];
  musicTrack?: string;
  likes: number;
  isLiked?: boolean;
  comments: FeedComment[];
}

export interface SwipeRecord {
  id: string;
  from_uid: string;
  to_uid: string;
  fromUid?: string;
  toUid?: string;
  type: 'like' | 'pass' | 'superlike';
  timestamp: number;
}

export interface MatchRoom {
  id?: string;
  match_id: string;
  users: string[];
  created_at: number;
  last_message?: string;
  last_message_time?: number;
  unreadCount?: number;
}

export interface ReportRecord {
  id: string;
  reporter_uid: string;
  reporter_name?: string;
  reported_uid: string;
  reported_name?: string;
  target_type?: 'chat' | 'post' | 'story' | 'profile';
  target_id?: string;
  reason: string;
  category?: 'inappropriate' | 'spam' | 'harassment' | 'hate' | 'underage' | 'other';
  chat_snippet?: string;
  timestamp: number;
  status: 'pending' | 'reviewed' | 'actioned';
  action_taken?: string;
  severity?: 'low' | 'medium' | 'high' | 'critical';
}

export interface DiscoverProfile {
  id: string;
  name: string;
  age: number;
  location: string;
  title: string;
  aura: string;
  auraColor: string;
  vibingStatus: string;
  nowPlaying: string;
  avatarImg: string;
  fullBodyImg: string;
  backdropImg: string;
  tags: string[];
  bio: string;
  online: boolean;
  compatibilityScore: number;
  roleplayPrompt: string;
  archetype: string;
  isVip?: boolean;
  isVerifiedNFT?: boolean;
  spotifyTrack?: any;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'match' | 'system';
  senderName: string;
  text: string;
  timestamp: string;
  type?: 'text' | 'image' | 'voice' | 'action';
  mediaUrl?: string;
  voiceDuration?: string;
  bubbleStyle?: string;
}

export interface StoreItem {
  id: string;
  title: string;
  category: 'clothing' | 'aura' | 'bubble' | 'vfx';
  categoryLabel: string;
  price: number;
  currency: string;
  image: string;
  description: string;
  previewType: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
}

// Prompt 36: Waitlist Entry
export interface WaitlistEntry {
  id: string;
  email: string;
  queueNumber: number;
  referralCode: string;
  referredBy?: string;
  timestamp: number;
  status: 'registered' | 'invited' | 'accepted';
  perkTier: 'cyber_pioneer' | 'neon_elite' | 'quantum_explorer';
}

// Prompt 38: AI Aura & Relationship Report (Spotify Wrapped style)
export interface AuraReportData {
  userId: string;
  userName: string;
  generatedAt: number;
  dominantArchetype: string; // e.g. "Siber-Romantik"
  archetypeSubtitle: string; // e.g. "Karanlık & Neon Estetik Arayıcısı"
  archetypeBio: string;
  swipeSummary: {
    totalSwipes: number;
    rightSwipes: number;
    leftSwipes: number;
    matchRatePercent: number;
    topLikedTag: string;
    vibeScoreAvg: number;
  };
  elementalBreakdown: {
    fire: number; // Cyber Fire %
    glitch: number; // Quantum Glitch %
    ethereal: number; // Ethereal Siren %
    synth: number; // Retro Synth %
  };
  redFlagWarning: string; // e.g. "Sürekli 'Kaotik/Asi' etiketli kullanıcılarla eşleşiyorsun!"
  greenFlagHighlight: string; // e.g. "3D Kuantum & Synthwave felsefesine sahip profillerle %94 uyum."
  zodiacPairing: string;
  compatibilityAdvice: string;
  colorScheme: {
    primary: string;
    secondary: string;
    gradient: string;
  };
}

// Prompt 39: GDPR & KVKK Data Export Package
export interface GDPRDataExport {
  exportMetadata: {
    exportId: string;
    generatedAt: string;
    complianceStandard: 'GDPR (EU 2016/679) Article 15/20 & KVKK (6698 Sayılı Kanun Madde 11)';
    dataController: 'AETHER Neural Network Ltd.';
    userIdentifier: string;
    integrityHashSHA256: string;
    status: 'COMPLETE_SECURED';
  };
  userProfile: Partial<UserProfile>;
  swipesHistory: SwipeRecord[];
  matches: MatchRoom[];
  chatHistoryCount: number;
  chatMessages: Record<string, ChatMessage[]>;
  userReportsSubmitted: ReportRecord[];
  deviceTelemetryConsent: {
    analyticsConsent: boolean;
    fcmEnabled: boolean;
    audioProcessingConsent: boolean;
    lastLoginTimestamp: number;
  };
}

// Prompt 40: Presence & Typing Status
export interface UserPresence {
  uid: string;
  status: 'online' | 'offline';
  last_seen: number;
  hide_last_seen: boolean;
  isTyping?: boolean;
  typingTo?: string; // target room ID or target UID
  updated_at: number;
}

// Prompt 41: Cloud Vision SafeSearch & AI Content Moderation
export interface ImageModerationResult {
  isSafe: boolean;
  adult: 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY';
  violence: 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY';
  racy: 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY';
  medical: 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY';
  spoof: 'VERY_UNLIKELY' | 'UNLIKELY' | 'POSSIBLE' | 'LIKELY' | 'VERY_LIKELY';
  violations: string[];
  confidenceScore: number;
  thumbnailUrl?: string;
  cdnUrl?: string;
  dimensions?: { width: number; height: number };
}

// Prompt 42: Spotify Live Vibe Synchronization
export interface SpotifyLiveTrack {
  id: string;
  name: string;
  artist: string;
  album: string;
  albumArtUrl: string;
  isPlaying: boolean;
  progressMs: number;
  durationMs: number;
  bpm: number;
  previewUrl?: string;
  genre?: string;
  moodAura: {
    primaryColor: string;
    secondaryColor: string;
    vibeGradient: string;
    vibeName: string;
  };
}

// Prompt 43: Serverless Cost Control & Cache Metrics
export interface CacheMetrics {
  totalReadsSaved: number;
  cacheHits: number;
  cacheMisses: number;
  hitRatePercentage: number;
  bandwidthSavedMb: number;
  indexedDbEntries: number;
  estimatedCostSavedUsd: number;
}

// =========================================================================
// Prompt 44: Web3 Wallet & NFT Avatar Interfaces
// =========================================================================
export interface Web3WalletInfo {
  address: string;
  ensName?: string;
  network: 'Ethereum Mainnet' | 'Polygon Mainnet' | 'Arbitrum' | 'Solana';
  chainId: number;
  balance: string;
  isConnected: boolean;
}

export interface NFTAvatarItem {
  id: string;
  name: string;
  collectionName: string;
  contractAddress: string;
  tokenId: string;
  imageUrl: string;
  chain: 'ethereum' | 'polygon';
  isVerified: boolean;
  rarityRank?: number;
  attributes: Array<{ trait_type: string; value: string }>;
  floorPrice?: string;
}

// =========================================================================
// Prompt 45: Dynamic In-App Ad Engine Interfaces
// =========================================================================
export interface SponsoredAdItem {
  id: string;
  title: string;
  sponsorName: string;
  category: '3d_wearable' | 'energy_cyber' | 'hardware_vr' | 'event_pass';
  badge: string;
  headline: string;
  description: string;
  ctaText: string;
  ctaUrl: string;
  imageUrl: string;
  glowColor: string;
  discountCode?: string;
  impressions: number;
  clicks: number;
}

export interface AdMetricRecord {
  id: string;
  adId: string;
  type: 'impression' | 'click';
  timestamp: number;
  userUid?: string;
  placement: 'feed_stream' | 'discover_swipe' | 'party_banner' | string;
}

// =========================================================================
// Prompt 46: AI Push Notification Scheduling Interfaces
// =========================================================================
export interface QueuedPushNotification {
  id: string;
  title: string;
  body: string;
  type: 'match' | 'daily_quest' | 'party_invite' | 'event_drop';
  scheduledForHour: number; // 0 - 23
  scheduledTimeFormatted: string; // e.g. "21:00"
  targetUid: string;
  status: 'queued' | 'delivered';
  predictedOpenProbability: number; // 0 - 100%
  goldenHourSlot: boolean;
}

export interface SmartPushSchedule {
  userUid: string;
  calculatedGoldenHour: number; // e.g. 21 (9 PM)
  confidenceScore: number; // e.g. 94%
  activeHoursDistribution: number[]; // 24 numbers representing frequency per hour
  deliveryMode: 'smart_ai' | 'immediate';
  queuedNotifications: QueuedPushNotification[];
  lastCalculated: number;
}

// =========================================================================
// Prompt 47: Firebase Remote Config & A/B Testing Interfaces
// =========================================================================
export interface RemoteConfigParameters {
  vip_button_color: string; // '#caff33' (Variant A) vs '#00f0ff' (Variant B)
  vip_button_text: string; // 'Sınırları Kaldır' (Variant A) vs 'Premium\'a Geç' (Variant B)
  vip_hero_tagline: string;
  vip_discount_badge: string;
  enable_nft_avatars: boolean;
  enable_sponsored_ads: boolean;
  ad_injection_frequency: number;
  smart_push_enabled: boolean;
}

export interface ABTestExperiment {
  experimentId: string;
  experimentName: string;
  assignedVariant: 'A' | 'B';
  impressionsCount: { A: number; B: number };
  conversionsCount: { A: number; B: number };
  conversionRateA: number;
  conversionRateB: number;
  variantA: {
    vip_button_color: string;
    vip_button_text: string;
    vip_hero_tagline: string;
  };
  variantB: {
    vip_button_color: string;
    vip_button_text: string;
    vip_hero_tagline: string;
  };
}


