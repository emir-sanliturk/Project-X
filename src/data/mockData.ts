import { DiscoverProfile, StoreItem, AudioTrack } from '../types';

export const INITIAL_AUDIO_TRACKS: AudioTrack[] = [
  { id: 'synthwave-dreams', title: 'Synthwave Dreams', artist: 'CyberPulse', bpm: 110 },
  { id: 'neon-nights', title: 'Neon Nights', artist: 'Aether Echo', bpm: 95 },
  { id: 'orbital-lounge', title: 'Orbital Lounge', artist: 'Lyra 09', bpm: 120 },
  { id: 'glitch-odyssey', title: 'Glitch Odyssey', artist: 'Nova Arc', bpm: 128 },
];

export const AVATAR_OPTIONS = {
  hairstyles: [
    {
      id: 'hair_short_cyber',
      name: 'Cyberpunk Kırpık',
      category: 'Kısa & Neon',
      gender: 'unisex',
      preview: 'https://images.unsplash.com/photo-1618641986557-1af230874510?w=400&auto=format&fit=crop&q=80',
      color: '#00f0ff',
    },
    {
      id: 'hair_neon_undercut',
      name: 'Neon Undercut & Pompadour',
      category: 'Erkek & Siberpunk',
      gender: 'male',
      preview: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80',
      color: '#ff5e7e',
    },
    {
      id: 'hair_samurai_topknot',
      name: 'Siber Samuray Topuzu',
      category: 'Erkek & Maskülen',
      gender: 'male',
      preview: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
      color: '#ffd700',
    },
    {
      id: 'hair_flowing_bio',
      name: 'Biyolüminesans Bukle',
      category: 'Kadın & Işıltılı',
      gender: 'female',
      preview: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      color: '#d0bcff',
    },
    {
      id: 'hair_dreadlocks',
      name: 'Metalik Dretnot',
      category: 'Örgü & Siber',
      gender: 'unisex',
      preview: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
      color: '#ec4899',
    },
    {
      id: 'hair_holo_bob',
      name: 'Holografik Bob',
      category: 'Kadın & Fütüristik',
      gender: 'female',
      preview: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
      color: '#caff33',
    },
    {
      id: 'hair_neon_mohawk',
      name: 'Neon Dikenli Mohikan',
      category: 'Punk & Asimetrik',
      gender: 'unisex',
      preview: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&auto=format&fit=crop&q=80',
      color: '#06b6d4',
    },
    {
      id: 'hair_tactical_buzz',
      name: 'Taktik Kiber Kazıtma',
      category: 'Erkek & Askeri Spec-Ops',
      gender: 'male',
      preview: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80',
      color: '#ef4444',
    },
    {
      id: 'hair_plasma_veil',
      name: 'Plasma Tül Perde',
      category: 'Kadın & Zarafet',
      gender: 'female',
      preview: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop&q=80',
      color: '#9d4edd',
    },
    {
      id: 'hair_quantum_waves',
      name: 'Kuantum Dalgalar',
      category: 'Unisex & Fütüristik',
      gender: 'unisex',
      preview: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80',
      color: '#00f0ff',
    }
  ],
  eyes: [
    {
      id: 'eye_cyber_blue',
      name: 'Elektrik Mavisi İris',
      category: 'Optik HUD',
      preview: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&auto=format&fit=crop&q=80',
      glow: '#00f0ff',
    },
    {
      id: 'eye_cat_purple',
      name: 'Kedi Neon Mor',
      category: 'Gece Görüşü',
      preview: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&auto=format&fit=crop&q=80',
      glow: '#d0bcff',
    },
    {
      id: 'eye_red_sensor',
      name: 'Kızılötesi Sensör',
      category: 'Termal Tarayıcı',
      preview: 'https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=400&auto=format&fit=crop&q=80',
      glow: '#ff4444',
    },
    {
      id: 'eye_emerald_glow',
      name: 'Biyomekanik Zümrüt',
      category: 'Nano Görüş',
      preview: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&auto=format&fit=crop&q=80',
      glow: '#caff33',
    },
    {
      id: 'eye_solar_gold',
      name: 'Solar Altın Hedefleme',
      category: 'Sniper HUD',
      preview: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?w=400&auto=format&fit=crop&q=80',
      glow: '#ffd700',
    },
    {
      id: 'eye_quantum_white',
      name: 'Kuantum Hologram İris',
      category: 'Matriks Göz',
      preview: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&auto=format&fit=crop&q=80',
      glow: '#ffffff',
    }
  ],
  faceAccessories: [
    {
      id: 'acc_none',
      name: 'Doğal (Aksesuar Yok)',
      category: 'Klasik',
      icon: 'sparkles',
      preview: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'acc_holo_visor',
      name: 'Holo-Visor Taktik Gözlük',
      category: 'Optik HUD',
      preview: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'acc_cyber_mask',
      name: 'Neon Respiratör Maske',
      category: 'Karbon Filtre',
      preview: 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'acc_oni_halfmask',
      name: 'Siber Oni Samuray Maskesi',
      category: 'Savaşçı Maskesi',
      preview: 'https://images.unsplash.com/photo-1614726365723-49cfae9278b7?w=400&auto=format&fit=crop&q=80',
    },
    {
      id: 'acc_cyber_tattoo',
      name: 'Biyo-Devre Yüz Dövmeleri',
      category: 'Neon İmplant',
      preview: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    }
  ],
  outfits: [
    {
      id: 'outfit_ronin_samurai',
      name: 'Krom Ronin Samuray Zırhı',
      gender: 'male',
      category: 'Savaşçı Zırhı',
      preview: 'https://images.unsplash.com/photo-1614726365723-49cfae9278b7?w=400&auto=format&fit=crop&q=80',
      type: 'Cyber Samurai'
    },
    {
      id: 'outfit_cyber_nomad',
      name: 'Cyber Nomad Ceket',
      gender: 'unisex',
      category: 'Streetwear',
      preview: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&auto=format&fit=crop&q=80',
      type: 'Streetwear Tech'
    },
    {
      id: 'outfit_mecha_titan',
      name: 'Titan Ağır Mecha Zırhı',
      gender: 'male',
      category: 'Ağır Zırh',
      preview: 'https://images.unsplash.com/photo-1618641986557-1af230874510?w=400&auto=format&fit=crop&q=80',
      type: 'Heavy Mecha Exo'
    },
    {
      id: 'outfit_quantum_assassin',
      name: 'Kuantum Assassin Giysisi',
      gender: 'unisex',
      category: 'Gizlilik',
      preview: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80',
      type: 'Quantum Assassin'
    },
    {
      id: 'outfit_luminescent_robe',
      name: 'Lüminesans Büyücü Pelerini',
      gender: 'female',
      category: 'Kadın & Büyücü',
      preview: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop&q=80',
      type: 'High-Tech Robe'
    },
    {
      id: 'outfit_neon_wings',
      name: 'Neon Katı Işık Kanatları & Zırh',
      gender: 'female',
      category: 'Efsanevi & Kanat',
      preview: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&auto=format&fit=crop&q=80',
      type: 'Hard-Light Valkyrie'
    },
    {
      id: 'outfit_matrix_duster',
      name: 'Matrix Gece Deri Trençkotu',
      gender: 'male',
      category: 'Erkek & Klasik',
      preview: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
      type: 'Dark Cyberpunk'
    },
    {
      id: 'outfit_neon_streetwear',
      name: 'Neon Streetwear Set',
      gender: 'unisex',
      category: 'Streetwear',
      preview: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80',
      type: 'Neon Street'
    }
  ],
  auras: [
    { id: 'electric', name: 'Elektrik Moru', color: '#d0bcff', glow: 'rgba(208, 188, 255, 0.7)' },
    { id: 'nebula', name: 'Nebula Ateşi', color: '#ff5e7e', glow: 'rgba(255, 94, 126, 0.7)' },
    { id: 'pixel-rain', name: 'Piksel Yağmuru', color: '#00f0ff', glow: 'rgba(0, 240, 255, 0.7)' },
    { id: 'cyber-lime', name: 'Siber Yeşil', color: '#caff33', glow: 'rgba(202, 255, 51, 0.7)' },
    { id: 'solar-gold', name: 'Solar Plazma Altın', color: '#ffd700', glow: 'rgba(255, 215, 0, 0.7)' },
    { id: 'void-black', name: 'Kozmik Hiçlik', color: '#a855f7', glow: 'rgba(168, 85, 247, 0.7)' },
    { id: 'crimson-pulse', name: 'Kan Kırmızı Darbe', color: '#ef4444', glow: 'rgba(239, 68, 68, 0.7)' },
    { id: 'cyber-dragon', name: 'Krom Ejder Plazması', color: '#06b6d4', glow: 'rgba(6, 182, 212, 0.7)' },
  ],
  archetypes: [
    { id: 'Cyber Samurai', name: 'Cyber Samurai', icon: '⚔️', desc: 'Neon kılıçlı, onurlu ve ölümcül savaşçı' },
    { id: 'Netrunner', name: 'Netrunner Hacker', icon: '💻', desc: 'Veri katmanlarında süzülen kod büyücüsü' },
    { id: 'Cyber Nomad', name: 'Cyber Nomad', icon: '🏙️', desc: 'Karanlık sokaklarda serbest gezen siber gezgin' },
    { id: 'Mecha Pilot', name: 'Mecha Pilot', icon: '🤖', desc: 'Ağır exo-zırh ve savaş dronu yöneticisi' },
    { id: 'Synthwave DJ', name: 'Synthwave DJ', icon: '🎧', desc: 'Analog ritimler ve neon frekans ustası' },
    { id: 'Quantum Pilot', name: 'Quantum Pilot', icon: '🚀', desc: 'Yıldızlararası hız ve boyut gezgini' },
    { id: 'Cyber Mage', name: 'Cyber Mage', icon: '🔮', desc: 'Biyo-büyü ve teknolojik plazma kullanıcısı' },
    { id: 'Street Ronin', name: 'Street Ronin', icon: '⚡', desc: 'Yeraltı çeteleri ve sokak stratejisti' },
  ],
  tags: [
    'Siberpunk', 'Gece Kuşu', 'Gamer', 'LoL Oyuncusu', 'Anime Tutkunu', 'Kahve Kolik', 
    'Kod Yazarı', 'Synthwave', 'Mecha Pilot', 'Samuray Ruhu', 'Streetwear', 'Teknoloji', 
    'Lo-Fi', 'AI Explorer', 'Roleplay', '3D Modelleme', 'Cryptoverse', 'Night City', 'Anime Core', 'Hacking'
  ]
};

export const DISCOVER_PROFILES: DiscoverProfile[] = [];

export const STORE_ITEMS: StoreItem[] = [
  {
    id: 'item-fire-jacket',
    title: 'Alevli Ceket (Fire Jacket)',
    category: 'clothing',
    categoryLabel: 'Nadir Kıyafetler',
    price: 2500,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDLtvd3ONAK4ukLOFuMr6cFioiCtuLwDHjUyvsV60d4PRsYrLu8Uf45j23gKAdsW6xq7kewkF_wOUteMkOPHTHiwfccYQxYXNYx7qe_-f4wBnhJjiXWrqHp6qI6zVVQ_R1djUhrAM210W5dDFFGp13LiueYdveYAQT3uAk6poFwWqYse8-Ci1CRQ9_UhbF9MEevV5_1X5mc-UCRPgjv5XvLyQJNBP1JbAHo7BWyXw6sE9FqGNFFNQ',
    description: 'Eriyen magma çekirdeği ve lav parçacıklarıyla parıldayan efsanevi siber ceket.',
    previewType: 'clothing',
    rarity: 'legendary'
  },
  {
    id: 'item-neon-wings',
    title: 'Neon Kanatlar (Hard-Light Wings)',
    category: 'clothing',
    categoryLabel: 'Absürt Kıyafetler',
    price: 5000,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiwrltHqcS_kiTJsXFNZLZ5vZATDuEk1XfW_3ftfleKQ5a6C6D34aGeyWGU9xctXunFW8aq2hbTSBz_O2Qa5qrxwM0YhL1y_1zQUYP0ZiYrzCX1kXidB6GkF2YH8X4qVRAhdFrn8UVUrqMQ0zonvPqV7ygTcI1fhNchPYLzevGP7_Ne2bWmj7qE4jinEUKjPyoqAO18II8zqQm_MavB-tEcoyN92umzOAb4NCeR0gIU7qxcxS8KcE',
    description: 'Katı ışık teknolojisiyle üretilmiş parlak camgöbeği ve magenta fütüristik kanatlar.',
    previewType: 'wings',
    rarity: 'legendary'
  },
  {
    id: 'item-holo-visor',
    title: 'Holo-Visor Gözlük',
    category: 'clothing',
    categoryLabel: 'Aksesuarlar',
    price: 1200,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmJZCF5net-2qjkZK_VzArs7LTV1OjA12ALy-bkds4EaEyjJnGD5fKkGZBET9OEBs0V05t3UYZFEOEuRm1L5yBPgUnF0reufqrUp84s7bzSd-MquIMQOcEMex1FNfUMso4XI_qMT3wQgPDnpdvE_rWIjxLmlzeRuEYfG1807LmrlUEGmnkwjFYJXP7zBw42z0rnTtyvxJnCajnAteOPlLh2ZIfQKFHs0hxOvG46YOTgO7RHuQlnkQ',
    description: 'Gerçek zamanlı veri akışı ve optik hedefleme sunan siberpunk vizör.',
    previewType: 'faceAccessory',
    rarity: 'rare'
  },
  {
    id: 'item-pixel-rain',
    title: 'Pixel Rain (Piksel Yağmuru)',
    category: 'aura',
    categoryLabel: 'Aura Efektleri',
    price: 1200,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFyPXuDjoMU3WReRImAghlJoKrHfjXbmch1VZ49RK2n63Tyny1U8LYMmb--UYrbKxo_MGnL2jX_UIeV50_JrGXr3TNLyjTE1n7RuEWb1SLmrQto5Ofn7Wwo3u_SE84fb8idFqgxZ57K6kdkAyWrFs7s2IR3XZfDHJR9W1pk5pLXIbkCRprT47jPUxXxn8G_ltLY87ZbHHvHYQP_YNB9DqYsOUUAR34KQGMncUHo2xLlM6dhKcOsEk',
    description: 'Avatarınızın etrafında sürekli dökülen fütüristik dijital matriks piksel seli.',
    previewType: 'aura',
    rarity: 'epic'
  },
  {
    id: 'item-glitch-bubble',
    title: 'Glitch Style Sohbet Balonu',
    category: 'bubble',
    categoryLabel: 'Özel Balonlar',
    price: 800,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9MvChhNpDa3YJjwAXIQs--dzsIrPBfdqNTgyor5a46Lt18t-mqQPsQhF6bU3E1Q85ExXq_Jjy39V3D6i8puzMpeQ4s6OQMlhPqPRGKAkFiIv0uBzZLfY3PBU_N51igfl6AVyAhqCUdRIk-YXbp6PZxtYCxl6LGnaBwbkydB_D2HuF5MgrD-k68bnkfwP2YEU0aKXSJTGy7qkGPzuAwCD40eeevoPAVGCgkU3F5DYn5b9jvEkuKCM',
    description: 'Kromatik sapma ve parazit dalgalarıyla bezenmiş 3D glitch mesaj balonu.',
    previewType: 'chatBubble',
    rarity: 'rare'
  },
  {
    id: 'item-cyber-spawn',
    title: 'Cyber Spawn (Işınlanma VFX)',
    category: 'vfx',
    categoryLabel: 'Özel Efektler (VFX)',
    price: 800,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBs0KnTx_wSuanZQZ8Ilo2KgL7ZFUDSsuxsa8oekpJ7wrfIo7icPV8wDzVLOZPvjVMfZu6Z55JMC7EUZVbaswmdqf3LvK3qWCCLRHJiuamVHBRw8ZINvnWxjCsPwe3AG6d0GYiCaxqZbxXmZivMV6RcvUW9dao0YM2MbuyNj-N1OWV3so0h4ICWuRPGqDT5yZWwZdsfba4JqUNQ5QA92QzEIk8gDq5-_6QdAYuxJ0b7dobPWkFBsEo',
    description: 'Lounge ve eşleşme alanlarına giriş yaparken parlayan elektrik şimşeği animasyonu.',
    previewType: 'vfxSpawn',
    rarity: 'rare'
  },
  {
    id: 'item-toxic-bubble',
    title: 'Toxic Neon Balon',
    category: 'bubble',
    categoryLabel: 'Özel Balonlar',
    price: 450,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2jp1HTHRP5GC2FEnxRN7WcsIK7bfvqIc4KgMF88K2EemM2BOxVNDcDbJRXgAkGMW-KMWCLJ68P8KtM0gNK3JF9voPigVzatdzVhGisfffcpzLcc3FO10h2KLMTyrqLiiqX7XejaZoejJ0zLdMtXVDbKuZ0_ryPKWOlGrlQF2BbCdduR9gqhyK9VpM7dm-U_FdKnVK-OlmxSRHMiVea0CJ1G1ollDvwfrmIDuoArjew4SSFA_Zbo8',
    description: 'Biyo-lüminesans yeşil ışıltılı siber mesaj kabarcığı.',
    previewType: 'chatBubble',
    rarity: 'common'
  },
  {
    id: 'item-stardust-trail',
    title: 'Stardust Trail (Yıldız Tozu İzi)',
    category: 'vfx',
    categoryLabel: 'Özel Efektler (VFX)',
    price: 1500,
    currency: 'NC',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDFyPXuDjoMU3WReRImAghlJoKrHfjXbmch1VZ49RK2n63Tyny1U8LYMmb--UYrbKxo_MGnL2jX_UIeV50_JrGXr3TNLyjTE1n7RuEWb1SLmrQto5Ofn7Wwo3u_SE84fb8idFqgxZ57K6kdkAyWrFs7s2IR3XZfDHJR9W1pk5pLXIbkCRprT47jPUxXxn8G_ltLY87ZbHHvHYQP_YNB9DqYsOUUAR34KQGMncUHo2xLlM6dhKcOsEk',
    description: 'Hareket ederken avatarınızın arkasında süzülen kozmik yıldız tozu partikülleri.',
    previewType: 'vfxSpawn',
    rarity: 'epic'
  }
];
