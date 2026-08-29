// Cyberpunk Anime Character Dataset - 100% Stylized Anime & Animation Artwork
// High-grade neon cyberpunk luxury design

export interface AnimeAvatarOption {
  id: string;
  name: string;
  category: string;
  gender: 'male' | 'female' | 'unisex';
  color?: string;
  glow?: string;
  desc?: string;
  badge?: string;
  previewSvg?: string;
  stats?: { attack: number; defense: number; speed: number; tech: number };
}

// Generate stylized anime thumbnail SVG
export const generateAnimePreview = (
  type: 'hair' | 'eye' | 'outfit' | 'mask' | 'aura' | 'skin' | 'tattoo' | 'class',
  id: string,
  color1: string = '#00f0ff',
  color2: string = '#9d4edd',
  gender: string = 'unisex'
): string => {
  const isFemale = gender === 'female';
  
  let innerGraphic = '';

  if (type === 'hair') {
    if (isFemale) {
      innerGraphic = `
        <!-- Anime Female Hair Silhouette -->
        <path d="M120 220 C100 160 110 90 200 90 C290 90 300 160 280 220 C270 190 260 170 250 160 C240 180 230 200 220 240 C210 200 200 180 190 180 C180 180 170 200 160 240 C150 200 140 180 130 160 C120 170 110 190 120 220 Z" fill="${color1}" opacity="0.95"/>
        <path d="M110 180 C90 230 100 310 120 330 C130 280 140 240 150 200 Z" fill="${color2}" opacity="0.85"/>
        <path d="M290 180 C310 230 300 310 280 330 C270 280 260 240 250 200 Z" fill="${color2}" opacity="0.85"/>
        <circle cx="170" cy="150" r="4" fill="#ffffff"/>
        <circle cx="230" cy="150" r="4" fill="#ffffff"/>
      `;
    } else {
      innerGraphic = `
        <!-- Anime Male Spiky Cyber Hair Silhouette -->
        <path d="M130 200 L110 140 L150 130 L160 80 L200 110 L230 70 L250 110 L280 90 L270 150 L290 200 C270 180 260 160 240 160 C230 180 220 210 200 180 C180 210 170 180 160 160 C140 160 130 180 130 200 Z" fill="${color1}" opacity="0.95"/>
        <path d="M160 90 L200 130 L180 170 Z" fill="${color2}" opacity="0.6"/>
        <path d="M230 80 L250 130 L220 170 Z" fill="${color2}" opacity="0.6"/>
        <path d="M110 150 L140 180 L120 220 Z" fill="${color1}" opacity="0.7"/>
      `;
    }
  } else if (type === 'eye') {
    innerGraphic = `
      <!-- Anime Cybernetic Eye Glow -->
      <path d="M110 200 Q200 140 290 200 Q200 260 110 200 Z" fill="#0b0e18" stroke="${color1}" stroke-width="4"/>
      <circle cx="200" cy="200" r="36" fill="${color1}" fill-opacity="0.85"/>
      <circle cx="200" cy="200" r="22" fill="#04060b"/>
      <circle cx="200" cy="200" r="12" fill="${color2}"/>
      <circle cx="188" cy="188" r="8" fill="#ffffff"/>
      <circle cx="210" cy="210" r="3" fill="#ffffff" opacity="0.8"/>
      <!-- HUD Reticle markings -->
      <circle cx="200" cy="200" r="48" fill="none" stroke="${color1}" stroke-dasharray="8 6" stroke-width="2" opacity="0.8"/>
      <line x1="140" y1="200" x2="160" y2="200" stroke="${color1}" stroke-width="3"/>
      <line x1="240" y1="200" x2="260" y2="200" stroke="${color1}" stroke-width="3"/>
    `;
  } else if (type === 'outfit') {
    innerGraphic = `
      <!-- Anime Cyber Armor / Mecha Jacket -->
      <path d="M140 140 L200 170 L260 140 L310 210 L280 340 L120 340 L90 210 Z" fill="#121626" stroke="${color1}" stroke-width="3"/>
      <path d="M170 180 L200 320 L230 180 Z" fill="${color2}" opacity="0.8"/>
      <polygon points="200,190 225,230 200,270 175,230" fill="${color1}" opacity="0.9"/>
      <!-- Shoulder Pads -->
      <path d="M90 210 L130 160 L140 230 Z" fill="${color1}" opacity="0.85"/>
      <path d="M310 210 L270 160 L260 230 Z" fill="${color1}" opacity="0.85"/>
      <!-- Energy Core Lines -->
      <line x1="120" y1="300" x2="280" y2="300" stroke="${color2}" stroke-width="4" stroke-dasharray="12 4"/>
    `;
  } else if (type === 'mask') {
    innerGraphic = `
      <!-- Anime Cyber Visor / Oni Respirator Mask -->
      <polygon points="120,180 280,180 260,230 200,260 140,230" fill="#0d111d" stroke="${color1}" stroke-width="3"/>
      <path d="M130 190 L270 190 L250 220 L200 240 L150 220 Z" fill="${color1}" fill-opacity="0.7"/>
      <!-- Respirator Canisters -->
      <rect x="150" y="250" width="30" height="40" rx="6" fill="#1a1f33" stroke="${color2}" stroke-width="2"/>
      <rect x="220" y="250" width="30" height="40" rx="6" fill="#1a1f33" stroke="${color2}" stroke-width="2"/>
      <circle cx="165" cy="270" r="6" fill="${color1}"/>
      <circle cx="235" cy="270" r="6" fill="${color1}"/>
    `;
  } else if (type === 'aura') {
    innerGraphic = `
      <!-- Rotating Anime Aura Energy Ring -->
      <circle cx="200" cy="200" r="110" fill="none" stroke="${color1}" stroke-width="6" stroke-dasharray="30 15" opacity="0.9"/>
      <circle cx="200" cy="200" r="85" fill="none" stroke="${color2}" stroke-width="4" stroke-dasharray="15 10" opacity="0.8"/>
      <circle cx="200" cy="200" r="60" fill="${color1}" fill-opacity="0.3"/>
      <!-- Particle sparks -->
      <polygon points="200,60 206,85 230,90 206,95 200,120 194,95 170,90 194,85" fill="${color1}"/>
      <polygon points="310,160 314,175 330,180 314,185 310,200 306,185 290,180 306,175" fill="${color2}"/>
      <polygon points="90,240 94,255 110,260 94,265 90,280 86,265 70,260 86,255" fill="${color1}"/>
    `;
  } else if (type === 'tattoo') {
    innerGraphic = `
      <!-- Anime Cyber Circuit Tattoos -->
      <path d="M120 160 L160 160 L180 200 L200 200 L220 160 L260 160" fill="none" stroke="${color1}" stroke-width="4"/>
      <path d="M180 200 L180 260 L220 300" fill="none" stroke="${color2}" stroke-width="4"/>
      <circle cx="120" cy="160" r="6" fill="${color1}"/>
      <circle cx="260" cy="160" r="6" fill="${color1}"/>
      <circle cx="220" cy="300" r="6" fill="${color2}"/>
      <rect x="185" y="215" width="30" height="30" rx="4" fill="none" stroke="${color1}" stroke-width="2"/>
    `;
  } else if (type === 'skin') {
    innerGraphic = `
      <!-- Anime Skin Texture Plate -->
      <circle cx="200" cy="200" r="80" fill="${color1}" opacity="0.85"/>
      <circle cx="200" cy="200" r="80" fill="none" stroke="${color2}" stroke-width="4"/>
      <path d="M160 170 L240 170 M150 200 L250 200 M160 230 L240 230" stroke="#ffffff" stroke-width="2" opacity="0.4"/>
    `;
  } else {
    // Class Archetype
    innerGraphic = `
      <!-- Anime Archetype Emblem -->
      <polygon points="200,90 290,150 290,260 200,320 110,260 110,150" fill="#141829" stroke="${color1}" stroke-width="4"/>
      <polygon points="200,115 265,160 265,245 200,290 135,245 135,160" fill="${color2}" fill-opacity="0.3" stroke="${color2}" stroke-width="2"/>
      <circle cx="200" cy="205" r="35" fill="${color1}" opacity="0.8"/>
      <polygon points="200,180 215,225 185,225" fill="#ffffff"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="bg_${id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#080a14"/>
        <stop offset="50%" stop-color="#120e28"/>
        <stop offset="100%" stop-color="#05060f"/>
      </linearGradient>
      <radialGradient id="glow_${id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${color1}" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="${color2}" stop-opacity="0"/>
      </radialGradient>
      <pattern id="grid_${id}" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${color1}" stroke-width="0.5" opacity="0.12"/>
      </pattern>
    </defs>
    
    <!-- Cyberpunk Canvas -->
    <rect width="100%" height="100%" fill="url(#bg_${id})"/>
    <circle cx="200" cy="200" r="160" fill="url(#glow_${id})"/>
    <rect width="100%" height="100%" fill="url(#grid_${id})"/>
    
    <!-- Outer Cyber Tech Frame -->
    <rect x="20" y="20" width="360" height="360" rx="14" fill="none" stroke="${color1}" stroke-width="1.5" opacity="0.4"/>
    <polygon points="20,50 50,20 80,20 20,80" fill="${color1}" opacity="0.6"/>
    <polygon points="380,350 350,380 320,380 380,320" fill="${color2}" opacity="0.6"/>
    
    <!-- Corner HUD Markings -->
    <circle cx="36" cy="36" r="4" fill="${color1}"/>
    <circle cx="364" cy="36" r="4" fill="${color2}"/>
    <circle cx="36" cy="364" r="4" fill="${color2}"/>
    <circle cx="364" cy="364" r="4" fill="${color1}"/>
    
    ${innerGraphic}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// ==========================================
// 1. GÖRÜNÜM (APPEARANCE) - 20+ HAIRSTYLES
// ==========================================
export const ANIME_HAIRSTYLES: AnimeAvatarOption[] = [
  {
    id: 'hair_samurai_topknot',
    name: 'Siber Samuray Topuzu',
    category: 'Erkek & Maskülen',
    gender: 'male',
    color: '#00f0ff',
    glow: '#00f0ff',
    badge: 'Popüler',
    previewSvg: generateAnimePreview('hair', 'h1', '#00f0ff', '#9d4edd', 'male'),
  },
  {
    id: 'hair_neon_undercut',
    name: 'Neon Undercut Punk',
    category: 'Erkek & Siberpunk',
    gender: 'male',
    color: '#ff006e',
    glow: '#ff006e',
    badge: 'Punk',
    previewSvg: generateAnimePreview('hair', 'h2', '#ff006e', '#00f0ff', 'male'),
  },
  {
    id: 'hair_cyber_dreadlocks',
    name: 'Metalik Siber Dretnot',
    category: 'Erkek & Mecha',
    gender: 'male',
    color: '#ffd700',
    glow: '#ffd700',
    badge: 'Efsanevi',
    previewSvg: generateAnimePreview('hair', 'h3', '#ffd700', '#ff006e', 'male'),
  },
  {
    id: 'hair_tactical_buzz',
    name: 'Taktik Askeri Kazıtma',
    category: 'Erkek & Spec-Ops',
    gender: 'male',
    color: '#ef4444',
    glow: '#ef4444',
    badge: 'Askeri',
    previewSvg: generateAnimePreview('hair', 'h4', '#ef4444', '#00f0ff', 'male'),
  },
  {
    id: 'hair_spiky_anime_shonen',
    name: 'Kuantum Dikenli Shonen',
    category: 'Erkek & Anime',
    gender: 'male',
    color: '#39ff14',
    glow: '#39ff14',
    badge: 'Anime Klasik',
    previewSvg: generateAnimePreview('hair', 'h5', '#39ff14', '#00f0ff', 'male'),
  },
  {
    id: 'hair_asymmetric_holo',
    name: 'Asimetrik Holo-Perçem',
    category: 'Erkek & Fütüristik',
    gender: 'male',
    color: '#9d4edd',
    glow: '#9d4edd',
    previewSvg: generateAnimePreview('hair', 'h6', '#9d4edd', '#00f0ff', 'male'),
  },
  {
    id: 'hair_cyber_slick',
    name: 'Neon Geriye Taranmış Krom',
    category: 'Erkek & Lüks',
    gender: 'male',
    color: '#e2e8f0',
    glow: '#00f0ff',
    badge: 'Lüks',
    previewSvg: generateAnimePreview('hair', 'h7', '#e2e8f0', '#00f0ff', 'male'),
  },
  {
    id: 'hair_flame_mohawk',
    name: 'Plazma Alev Mohikan',
    category: 'Erkek & Alev',
    gender: 'male',
    color: '#ff7700',
    glow: '#ff7700',
    previewSvg: generateAnimePreview('hair', 'h8', '#ff7700', '#ffd700', 'male'),
  },
  {
    id: 'hair_void_wolfcut',
    name: 'Void Kurt Kesimi (Wolfcut)',
    category: 'Erkek & Sokak',
    gender: 'male',
    color: '#00f0ff',
    glow: '#9d4edd',
    previewSvg: generateAnimePreview('hair', 'h9', '#00f0ff', '#9d4edd', 'male'),
  },
  {
    id: 'hair_mecha_cables',
    name: 'Biyo-Optik Kablo Örgü',
    category: 'Erkek & Android',
    gender: 'male',
    color: '#00f0ff',
    glow: '#39ff14',
    previewSvg: generateAnimePreview('hair', 'h10', '#00f0ff', '#39ff14', 'male'),
  },
  // FEMALE HAIRSTYLES
  {
    id: 'hair_flowing_bio',
    name: 'Biyolüminesans Uzun Bukle',
    category: 'Kadın & Işıltılı',
    gender: 'female',
    color: '#9d4edd',
    glow: '#9d4edd',
    badge: 'Popüler',
    previewSvg: generateAnimePreview('hair', 'hf1', '#9d4edd', '#00f0ff', 'female'),
  },
  {
    id: 'hair_holo_bob',
    name: 'Holografik Neon Bob',
    category: 'Kadın & Modern',
    gender: 'female',
    color: '#00f0ff',
    glow: '#00f0ff',
    badge: 'Şık',
    previewSvg: generateAnimePreview('hair', 'hf2', '#00f0ff', '#ff006e', 'female'),
  },
  {
    id: 'hair_plasma_twintails',
    name: 'Siber Plazma İkili Örgü (Twintails)',
    category: 'Kadın & Anime İdol',
    gender: 'female',
    color: '#ff006e',
    glow: '#ff006e',
    badge: 'İdol',
    previewSvg: generateAnimePreview('hair', 'hf3', '#ff006e', '#ffd700', 'female'),
  },
  {
    id: 'hair_cyber_hime_cut',
    name: 'Siber Prenses (Hime Cut)',
    category: 'Kadın & Asil Samuray',
    gender: 'female',
    color: '#1a1f38',
    glow: '#00f0ff',
    badge: 'Asil',
    previewSvg: generateAnimePreview('hair', 'hf4', '#00f0ff', '#9d4edd', 'female'),
  },
  {
    id: 'hair_valkyrie_braids',
    name: 'Kuantum Valkyrie Zırh Örgüsü',
    category: 'Kadın & Savaşçı',
    gender: 'female',
    color: '#ffd700',
    glow: '#ffd700',
    previewSvg: generateAnimePreview('hair', 'hf5', '#ffd700', '#00f0ff', 'female'),
  },
  {
    id: 'hair_neon_pixie',
    name: 'Neon Peri (Pixie Cut)',
    category: 'Kadın & Çevik',
    gender: 'female',
    color: '#39ff14',
    glow: '#39ff14',
    previewSvg: generateAnimePreview('hair', 'hf6', '#39ff14', '#9d4edd', 'female'),
  },
  {
    id: 'hair_crystal_long',
    name: 'Kristalize Işık Perdesi',
    category: 'Kadın & Efsanevi',
    gender: 'female',
    color: '#90e0ef',
    glow: '#90e0ef',
    badge: 'Efsanevi',
    previewSvg: generateAnimePreview('hair', 'hf7', '#90e0ef', '#00f0ff', 'female'),
  },
  {
    id: 'hair_cyber_drill',
    name: 'Matriks Spiral Bukleler',
    category: 'Kadın & Gotik Lolita',
    gender: 'female',
    color: '#9d4edd',
    glow: '#ff006e',
    previewSvg: generateAnimePreview('hair', 'hf8', '#9d4edd', '#ff006e', 'female'),
  },
  {
    id: 'hair_void_bangs',
    name: 'Void Perçem & Düz Saç',
    category: 'Kadın & Netrunner',
    gender: 'female',
    color: '#00f0ff',
    glow: '#00f0ff',
    previewSvg: generateAnimePreview('hair', 'hf9', '#00f0ff', '#9d4edd', 'female'),
  },
  {
    id: 'hair_aurora_wave',
    name: 'Aurora Kuantum Dalgalar',
    category: 'Kadın & Ethereal',
    gender: 'female',
    color: '#ff5e7e',
    glow: '#ff5e7e',
    previewSvg: generateAnimePreview('hair', 'hf10', '#ff5e7e', '#00f0ff', 'female'),
  },
  // UNISEX HAIRSTYLES
  {
    id: 'hair_short_cyber',
    name: 'Cyberpunk Kırpık',
    category: 'Unisex & Sokak',
    gender: 'unisex',
    color: '#00f0ff',
    glow: '#00f0ff',
    previewSvg: generateAnimePreview('hair', 'hu1', '#00f0ff', '#9d4edd', 'unisex'),
  },
  {
    id: 'hair_quantum_waves',
    name: 'Kuantum Dalgalar',
    category: 'Unisex & Fütüristik',
    gender: 'unisex',
    color: '#ffd700',
    glow: '#ffd700',
    previewSvg: generateAnimePreview('hair', 'hu2', '#ffd700', '#00f0ff', 'unisex'),
  },
];

// ==========================================
// 1.2 GÖZLER & SİBER LENS (20+ ITEMS)
// ==========================================
export const ANIME_EYES: AnimeAvatarOption[] = [
  { id: 'eye_cyber_blue', name: 'Elektrik Mavisi İris', category: 'Optik HUD', gender: 'unisex', color: '#00f0ff', glow: '#00f0ff', badge: 'Klasik', previewSvg: generateAnimePreview('eye', 'e1', '#00f0ff', '#9d4edd') },
  { id: 'eye_cat_purple', name: 'Kedi Neon Mor', category: 'Gece Görüşü', gender: 'unisex', color: '#9d4edd', glow: '#9d4edd', badge: 'Avcı', previewSvg: generateAnimePreview('eye', 'e2', '#9d4edd', '#ff006e') },
  { id: 'eye_red_sensor', name: 'Termal Kızılötesi Sensör', category: 'Termal Tarayıcı', gender: 'unisex', color: '#ff006e', glow: '#ff006e', badge: 'Taktik', previewSvg: generateAnimePreview('eye', 'e3', '#ff006e', '#ef4444') },
  { id: 'eye_emerald_glow', name: 'Biyomekanik Zümrüt', category: 'Nano Görüş', gender: 'unisex', color: '#39ff14', glow: '#39ff14', badge: 'Biyo', previewSvg: generateAnimePreview('eye', 'e4', '#39ff14', '#00f0ff') },
  { id: 'eye_solar_gold', name: 'Solar Altın Sniper', category: 'Sniper HUD', gender: 'unisex', color: '#ffd700', glow: '#ffd700', badge: 'Hassas', previewSvg: generateAnimePreview('eye', 'e5', '#ffd700', '#ff7700') },
  { id: 'eye_quantum_white', name: 'Kuantum Hologram Göz', category: 'Matriks Göz', gender: 'unisex', color: '#ffffff', glow: '#ffffff', badge: 'Efsanevi', previewSvg: generateAnimePreview('eye', 'e6', '#ffffff', '#00f0ff') },
  { id: 'eye_plasma_pink', name: 'Plazma Pembe İris', category: 'Siber İdol', gender: 'unisex', color: '#ff5e7e', glow: '#ff5e7e', previewSvg: generateAnimePreview('eye', 'e7', '#ff5e7e', '#9d4edd') },
  { id: 'eye_void_black', name: 'Void Karadelik İris', category: 'Karanlık Madde', gender: 'unisex', color: '#3c096c', glow: '#7b2cbf', previewSvg: generateAnimePreview('eye', 'e8', '#7b2cbf', '#00f0ff') },
  { id: 'eye_cyber_rings', name: 'Dönen Siber Retikül', category: 'Siber Komut', gender: 'unisex', color: '#00f0ff', glow: '#ffd700', previewSvg: generateAnimePreview('eye', 'e9', '#00f0ff', '#ffd700') },
  { id: 'eye_toxic_neon', name: 'Asidik Radyoaktif Göz', category: 'Biyo-Hazard', gender: 'unisex', color: '#70e000', glow: '#38b000', previewSvg: generateAnimePreview('eye', 'e10', '#70e000', '#00f0ff') },
  { id: 'eye_frost_byte', name: 'Donmuş Kriyojenik Buz', category: 'Buz Matriks', gender: 'unisex', color: '#90e0ef', glow: '#caf0f8', previewSvg: generateAnimePreview('eye', 'e11', '#90e0ef', '#0077b6') },
  { id: 'eye_glitch_binary', name: 'İkili Kod (Binary Matrix)', category: 'Hacker HUD', gender: 'unisex', color: '#00f0ff', glow: '#39ff14', badge: 'Hacker', previewSvg: generateAnimePreview('eye', 'e12', '#39ff14', '#00f0ff') },
  { id: 'eye_dual_heterochromia', name: 'Heterokromi (Cyan/Mor)', category: 'Çift Renk', gender: 'unisex', color: '#00f0ff', glow: '#9d4edd', badge: 'Nadir', previewSvg: generateAnimePreview('eye', 'e13', '#00f0ff', '#9d4edd') },
  { id: 'eye_demon_oni', name: 'Siber Oni Alev Gözü', category: 'Samuray Ruh', gender: 'unisex', color: '#d90429', glow: '#ef233c', previewSvg: generateAnimePreview('eye', 'e14', '#d90429', '#ffd700') },
  { id: 'eye_valkyrie_wings', name: 'Valkyrie Işık Haresi', category: 'Kutsal Siber', gender: 'unisex', color: '#ffb703', glow: '#ffffff', previewSvg: generateAnimePreview('eye', 'e15', '#ffb703', '#ffffff') },
  { id: 'eye_synth_wave', name: 'Synthwave Günbatımı', category: 'Retro 80s', gender: 'unisex', color: '#ff007f', glow: '#7928ca', previewSvg: generateAnimePreview('eye', 'e16', '#ff007f', '#7928ca') },
  { id: 'eye_cyber_sharingan', name: 'Veri Akış Çarkı', category: 'Kuantum Göz', gender: 'unisex', color: '#ff0054', glow: '#9e0059', previewSvg: generateAnimePreview('eye', 'e17', '#ff0054', '#9e0059') },
  { id: 'eye_chrono_gear', name: 'Zaman Çarkı Optiği', category: 'Kronos', gender: 'unisex', color: '#ffd166', glow: '#06d6a0', previewSvg: generateAnimePreview('eye', 'e18', '#ffd166', '#06d6a0') },
  { id: 'eye_neon_starlight', name: 'Yıldız Işıltılı Anime Gözü', category: 'Anime Parıltı', gender: 'unisex', color: '#c77dff', glow: '#e0aaff', previewSvg: generateAnimePreview('eye', 'e19', '#c77dff', '#e0aaff') },
  { id: 'eye_omega_singularity', name: 'Omega Tekillik Çekirdeği', category: 'Süper İleri', gender: 'unisex', color: '#00b4d8', glow: '#90e0ef', previewSvg: generateAnimePreview('eye', 'e20', '#00b4d8', '#90e0ef') },
];

// ==========================================
// 1.3 CİLT TİPİ & SİBERNETİK DOKU (10+ ITEMS)
// ==========================================
export const ANIME_SKINS: AnimeAvatarOption[] = [
  { id: 'skin_anime_fair', name: 'Saf Porselen Anime Ten', category: 'Klasik', gender: 'unisex', color: '#ffdfd3', glow: '#ffb703', previewSvg: generateAnimePreview('skin', 's1', '#ffdfd3', '#ffb703') },
  { id: 'skin_anime_warm', name: 'Sıcak Güneş Ten', category: 'Doğal', gender: 'unisex', color: '#e8beac', glow: '#ff7700', previewSvg: generateAnimePreview('skin', 's2', '#e8beac', '#ff7700') },
  { id: 'skin_chrome_metallic', name: 'Krom Sıvı Metal Kaplama', category: 'Siborg', gender: 'unisex', color: '#c0c5d0', glow: '#00f0ff', badge: 'Krom', previewSvg: generateAnimePreview('skin', 's3', '#c0c5d0', '#00f0ff') },
  { id: 'skin_bioluminescent', name: 'Biyolüminesans Damarlı', category: 'Neon Damar', gender: 'unisex', color: '#16192e', glow: '#00f0ff', badge: 'Işıltılı', previewSvg: generateAnimePreview('skin', 's4', '#16192e', '#00f0ff') },
  { id: 'skin_carbon_fiber', name: 'Karbon Fiber Örgü Doku', category: 'Taktik Zırh', gender: 'unisex', color: '#1f2430', glow: '#9d4edd', previewSvg: generateAnimePreview('skin', 's5', '#1f2430', '#9d4edd') },
  { id: 'skin_holographic_glass', name: 'Holografik Cam Ten', category: 'Saydam', gender: 'unisex', color: '#a0c4ff', glow: '#bdb2ff', badge: 'Efsanevi', previewSvg: generateAnimePreview('skin', 's6', '#a0c4ff', '#bdb2ff') },
  { id: 'skin_obsidian_dark', name: 'Obsidyen Gece Dokusu', category: 'Koyu Ten', gender: 'unisex', color: '#4a3b32', glow: '#ffd700', previewSvg: generateAnimePreview('skin', 's7', '#4a3b32', '#ffd700') },
  { id: 'skin_gold_circuit', name: 'Altın İletken Hatlı', category: 'Lüks', gender: 'unisex', color: '#faedcd', glow: '#ffd700', badge: 'Lüks', previewSvg: generateAnimePreview('skin', 's8', '#faedcd', '#ffd700') },
  { id: 'skin_plasma_burn', name: 'Plazma Kor Doku', category: 'Ateş', gender: 'unisex', color: '#591a1a', glow: '#ff006e', previewSvg: generateAnimePreview('skin', 's9', '#591a1a', '#ff006e') },
  { id: 'skin_quantum_ghost', name: 'Kuantum Hayalet Solukluk', category: 'Ethereal', gender: 'unisex', color: '#e0fbfc', glow: '#90e0ef', previewSvg: generateAnimePreview('skin', 's10', '#e0fbfc', '#90e0ef') },
];

// ==========================================
// 1.4 YÜZ DÖVMESİ & SİBER İMPLANT (12+ ITEMS)
// ==========================================
export const ANIME_TATTOOS: AnimeAvatarOption[] = [
  { id: 'tat_none', name: 'Dövmesiz / Temiz', category: 'Klasik', gender: 'unisex', color: '#00f0ff', glow: '#00f0ff', previewSvg: generateAnimePreview('tattoo', 't0', '#00f0ff', '#9d4edd') },
  { id: 'tat_cyber_circuit', name: 'Neon Biyo-Devre Yüz Dövmesi', category: 'Devre', gender: 'unisex', color: '#00f0ff', glow: '#00f0ff', badge: 'Popüler', previewSvg: generateAnimePreview('tattoo', 't1', '#00f0ff', '#9d4edd') },
  { id: 'tat_oni_kanji', name: 'Siber Oni Kanjisi & Mühür', category: 'Samuray', gender: 'unisex', color: '#ff006e', glow: '#ff006e', badge: 'Samuray', previewSvg: generateAnimePreview('tattoo', 't2', '#ff006e', '#ffd700') },
  { id: 'tat_bar_code', name: 'Sektör 7 Barkod & Seri No', category: 'Kimlik', gender: 'unisex', color: '#ffd700', glow: '#ffd700', previewSvg: generateAnimePreview('tattoo', 't3', '#ffd700', '#00f0ff') },
  { id: 'tat_valkyrie_tears', name: 'Valkyrie Neon Gözyaşları', category: 'Savaşçı', gender: 'unisex', color: '#9d4edd', glow: '#00f0ff', previewSvg: generateAnimePreview('tattoo', 't4', '#9d4edd', '#00f0ff') },
  { id: 'tat_mecha_plates', name: 'Yanak Titanyum Vida Plakaları', category: 'Mekanik', gender: 'unisex', color: '#e2e8f0', glow: '#00f0ff', previewSvg: generateAnimePreview('tattoo', 't5', '#e2e8f0', '#00f0ff') },
  { id: 'tat_glitch_binary', name: 'Glitch Matriks Kod Şeridi', category: 'Hacker', gender: 'unisex', color: '#39ff14', glow: '#39ff14', previewSvg: generateAnimePreview('tattoo', 't6', '#39ff14', '#00f0ff') },
  { id: 'tat_crimson_dragon', name: 'Kızıl Siber Ejderha Çizgisi', category: 'Mitoloji', gender: 'unisex', color: '#ef4444', glow: '#ff7700', previewSvg: generateAnimePreview('tattoo', 't7', '#ef4444', '#ff7700') },
  { id: 'tat_hologram_crest', name: 'Alın Hologram Nişanı', category: 'Kraliyet', gender: 'unisex', color: '#ffd700', glow: '#ffffff', previewSvg: generateAnimePreview('tattoo', 't8', '#ffd700', '#ffffff') },
  { id: 'tat_cyber_crosshair', name: 'Göz Altı Hedefleme Göstergesi', category: 'Taktik HUD', gender: 'unisex', color: '#00f0ff', glow: '#ff006e', previewSvg: generateAnimePreview('tattoo', 't9', '#00f0ff', '#ff006e') },
  { id: 'tat_neural_port', name: 'Şakak Nöral Bağlantı Soketi', category: 'İmplant', gender: 'unisex', color: '#9d4edd', glow: '#39ff14', previewSvg: generateAnimePreview('tattoo', 't10', '#9d4edd', '#39ff14') },
  { id: 'tat_void_sigil', name: 'Void Kara Madde Rünü', category: 'Karanlık Rün', gender: 'unisex', color: '#7b2cbf', glow: '#3c096c', previewSvg: generateAnimePreview('tattoo', 't11', '#7b2cbf', '#3c096c') },
];

// ==========================================
// 2. TARZ (STYLE) - 20+ OUTFITS & ARMORS
// ==========================================
export const ANIME_OUTFITS: AnimeAvatarOption[] = [
  {
    id: 'outfit_ronin_samurai',
    name: 'Krom Ronin Samuray Zırhı',
    category: 'Savaşçı Zırhı',
    gender: 'male',
    color: '#00f0ff',
    glow: '#9d4edd',
    badge: 'Popüler',
    desc: 'Katı titanyum gövde, neon omuzluklar ve kılıç kılıfı',
    previewSvg: generateAnimePreview('outfit', 'o1', '#00f0ff', '#9d4edd', 'male'),
    stats: { attack: 95, defense: 90, speed: 75, tech: 80 }
  },
  {
    id: 'outfit_cyber_nomad',
    name: 'Cyber Nomad Streetwear Ceket',
    category: 'Streetwear Tech',
    gender: 'unisex',
    color: '#ffd700',
    glow: '#ff7700',
    badge: 'Sokak',
    desc: 'Holografik kapüşonlu, cepli siber trençkot',
    previewSvg: generateAnimePreview('outfit', 'o2', '#ffd700', '#ff7700', 'unisex'),
    stats: { attack: 70, defense: 65, speed: 95, tech: 85 }
  },
  {
    id: 'outfit_mecha_titan',
    name: 'Titan Ağır Mecha Egzoskeleton',
    category: 'Ağır Zırh',
    gender: 'male',
    color: '#ef4444',
    glow: '#ef4444',
    badge: 'Tank',
    desc: 'Güçlendirilmiş nükleer çekirdekli egzo-iskelet',
    previewSvg: generateAnimePreview('outfit', 'o3', '#ef4444', '#00f0ff', 'male'),
    stats: { attack: 85, defense: 99, speed: 50, tech: 90 }
  },
  {
    id: 'outfit_quantum_assassin',
    name: 'Kuantum Assassin Gizlilik Giysisi',
    category: 'Gizlilik',
    gender: 'unisex',
    color: '#39ff14',
    glow: '#39ff14',
    badge: 'Görünmezlik',
    desc: 'Optik kamuflaj panelli nano tulum',
    previewSvg: generateAnimePreview('outfit', 'o4', '#39ff14', '#9d4edd', 'unisex'),
    stats: { attack: 92, defense: 60, speed: 98, tech: 88 }
  },
  {
    id: 'outfit_luminescent_robe',
    name: 'Lüminesans Büyücü Pelerini',
    category: 'Kadın & Büyücü',
    gender: 'female',
    color: '#9d4edd',
    glow: '#00f0ff',
    badge: 'Mistik',
    desc: 'Işık saçan akışkan enerji elyafı cübbe',
    previewSvg: generateAnimePreview('outfit', 'o5', '#9d4edd', '#00f0ff', 'female'),
    stats: { attack: 88, defense: 70, speed: 82, tech: 96 }
  },
  {
    id: 'outfit_neon_wings',
    name: 'Neon Katı Işık Kanatları & Zırh',
    category: 'Efsanevi & Kanat',
    gender: 'female',
    color: '#00f0ff',
    glow: '#ffffff',
    badge: 'Efsanevi',
    desc: 'Sırt plazma iticileri ve parıldayan kristal kanatlar',
    previewSvg: generateAnimePreview('outfit', 'o6', '#00f0ff', '#ffffff', 'female'),
    stats: { attack: 94, defense: 85, speed: 99, tech: 92 }
  },
  {
    id: 'outfit_matrix_duster',
    name: 'Matrix Gece Deri Trençkotu',
    category: 'Klasik Hacker',
    gender: 'male',
    color: '#1a1d2e',
    glow: '#00f0ff',
    desc: 'İç astarı yeşil ikili kod akışlı uzun ceket',
    previewSvg: generateAnimePreview('outfit', 'o7', '#1a1d2e', '#39ff14', 'male'),
    stats: { attack: 78, defense: 72, speed: 88, tech: 94 }
  },
  {
    id: 'outfit_neon_streetwear',
    name: 'Neo-Tokyo İdol Streetwear Set',
    category: 'Kadın & İdol',
    gender: 'female',
    color: '#ff006e',
    glow: '#ff006e',
    badge: 'Popüler',
    desc: 'Neon kemerler, mini ceket ve holografik etek',
    previewSvg: generateAnimePreview('outfit', 'o8', '#ff006e', '#00f0ff', 'female'),
    stats: { attack: 72, defense: 68, speed: 94, tech: 84 }
  },
  {
    id: 'outfit_netrunner_jumpsuit',
    name: 'Netrunner Nöral Bağlantı Tulumu',
    category: 'Hacker',
    gender: 'unisex',
    color: '#00f0ff',
    glow: '#39ff14',
    badge: 'Siber',
    desc: 'Veri kablo girişleri ve soğutma kanallı tulum',
    previewSvg: generateAnimePreview('outfit', 'o9', '#00f0ff', '#39ff14', 'unisex'),
    stats: { attack: 65, defense: 70, speed: 85, tech: 100 }
  },
  {
    id: 'outfit_cyber_corset',
    name: 'Krom Korse & Plazma Pelerin',
    category: 'Kadın & Asil',
    gender: 'female',
    color: '#ffd700',
    glow: '#9d4edd',
    badge: 'Lüks',
    desc: 'Altın detaylı siber korse ve uzun saten pelerin',
    previewSvg: generateAnimePreview('outfit', 'o10', '#ffd700', '#9d4edd', 'female'),
    stats: { attack: 82, defense: 78, speed: 86, tech: 89 }
  },
  {
    id: 'outfit_tactical_specops',
    name: 'Spec-Ops Taktik Göğüs Yeleği',
    category: 'Erkek & Askeri',
    gender: 'male',
    color: '#2a3342',
    glow: '#ef4444',
    desc: 'Balistik zırh plakaları ve mühimmat modülleri',
    previewSvg: generateAnimePreview('outfit', 'o11', '#2a3342', '#ef4444', 'male'),
    stats: { attack: 88, defense: 92, speed: 76, tech: 80 }
  },
  {
    id: 'outfit_valkyrie_bodysuit',
    name: 'Kuantum Valkyrie Zırh Tulumu',
    category: 'Kadın & Savaşçı',
    gender: 'female',
    color: '#ffffff',
    glow: '#ffd700',
    badge: 'Valkyrie',
    desc: 'Işıltılı beyaz zırh ve altın enerji hatları',
    previewSvg: generateAnimePreview('outfit', 'o12', '#ffffff', '#ffd700', 'female'),
    stats: { attack: 96, defense: 88, speed: 92, tech: 90 }
  },
  {
    id: 'outfit_flame_jacket',
    name: 'Alevli Magma Siber Ceket',
    category: 'Efsanevi Alev',
    gender: 'unisex',
    color: '#ff7700',
    glow: '#ffd700',
    badge: 'Alev',
    desc: 'Yüksek sıcaklık plazma astarı ve kor parlamaları',
    previewSvg: generateAnimePreview('outfit', 'o13', '#ff7700', '#ffd700', 'unisex'),
    stats: { attack: 93, defense: 80, speed: 85, tech: 85 }
  },
  {
    id: 'outfit_void_walker',
    name: 'Void Walker Karadelik Palto',
    category: 'Void',
    gender: 'unisex',
    color: '#3c096c',
    glow: '#7b2cbf',
    desc: 'Işığı büken koyu enerji kumaşı ve mor parıltı',
    previewSvg: generateAnimePreview('outfit', 'o14', '#3c096c', '#7b2cbf', 'unisex'),
    stats: { attack: 90, defense: 84, speed: 87, tech: 93 }
  },
  {
    id: 'outfit_cyber_kimono',
    name: 'Neon LED Samuray Kimonosu',
    category: 'Geleneksel Siber',
    gender: 'unisex',
    color: '#00f0ff',
    glow: '#ff006e',
    badge: 'Şık',
    desc: 'Fiber optik kumaş işlemeli lüks siber kimono',
    previewSvg: generateAnimePreview('outfit', 'o15', '#00f0ff', '#ff006e', 'unisex'),
    stats: { attack: 84, defense: 75, speed: 90, tech: 87 }
  },
  {
    id: 'outfit_orbital_pilot',
    name: 'Orbital Uzay Pilotu Tulumu',
    category: 'Uzay',
    gender: 'unisex',
    color: '#0077b6',
    glow: '#90e0ef',
    desc: 'Yerçekimsiz ortam basınç regülatörlü uzay zırhı',
    previewSvg: generateAnimePreview('outfit', 'o16', '#0077b6', '#90e0ef', 'unisex'),
    stats: { attack: 76, defense: 86, speed: 89, tech: 95 }
  },
  {
    id: 'outfit_cyber_ninja',
    name: 'Siber Ninja Gölge Zırhı',
    category: 'Gizlilik',
    gender: 'unisex',
    color: '#111420',
    glow: '#00f0ff',
    badge: 'Gölge',
    desc: 'Sessiz tabanlı botlar ve hafif kompozit gövde',
    previewSvg: generateAnimePreview('outfit', 'o17', '#111420', '#00f0ff', 'unisex'),
    stats: { attack: 95, defense: 68, speed: 100, tech: 82 }
  },
  {
    id: 'outfit_arc_reactor',
    name: 'Ark Reaktörlü Göğüs Zırhı',
    category: 'Enerji',
    gender: 'unisex',
    color: '#00f0ff',
    glow: '#ffffff',
    desc: 'Göğüsten plazma ışını ateşleyen güç çekirdeği',
    previewSvg: generateAnimePreview('outfit', 'o18', '#00f0ff', '#ffffff', 'unisex'),
    stats: { attack: 97, defense: 85, speed: 80, tech: 96 }
  },
  {
    id: 'outfit_neon_rebel',
    name: 'Neon Asi Deri Motorcu Ceketi',
    category: 'Motorcu',
    gender: 'unisex',
    color: '#ff006e',
    glow: '#ffd700',
    desc: 'Çivili omuzluklar ve neon LED sırt arması',
    previewSvg: generateAnimePreview('outfit', 'o19', '#ff006e', '#ffd700', 'unisex'),
    stats: { attack: 85, defense: 76, speed: 91, tech: 78 }
  },
  {
    id: 'outfit_sovereign_gold',
    name: 'Hükümdar Altın Krom Zırh',
    category: 'Efsanevi Lüks',
    gender: 'unisex',
    color: '#ffd700',
    glow: '#ffffff',
    badge: 'Maksimum Lüks',
    desc: 'Saf altın alaşımı ve elmas güç kondansatörleri',
    previewSvg: generateAnimePreview('outfit', 'o20', '#ffd700', '#ffffff', 'unisex'),
    stats: { attack: 99, defense: 98, speed: 90, tech: 98 }
  },
];

// ==========================================
// 2.2 KASKLAR, MASKELER & HUD VİZÖRLER (15+ ITEMS)
// ==========================================
export const ANIME_ACCESSORIES: AnimeAvatarOption[] = [
  { id: 'acc_none', name: 'Doğal (Yüz Açık)', category: 'Klasik', gender: 'unisex', color: '#00f0ff', glow: '#00f0ff', previewSvg: generateAnimePreview('mask', 'm0', '#00f0ff', '#9d4edd') },
  { id: 'acc_holo_visor', name: 'Holo-Visor Taktik HUD Gözlük', category: 'Optik HUD', gender: 'unisex', color: '#00f0ff', glow: '#00f0ff', badge: 'Popüler', previewSvg: generateAnimePreview('mask', 'm1', '#00f0ff', '#9d4edd') },
  { id: 'acc_cyber_mask', name: 'Neon Karbon Respiratör Maske', category: 'Filtre Maskesi', gender: 'unisex', color: '#9d4edd', glow: '#00f0ff', badge: 'Hava Filtresi', previewSvg: generateAnimePreview('mask', 'm2', '#9d4edd', '#00f0ff') },
  { id: 'acc_oni_halfmask', name: 'Siber Oni Samuray Yarım Maske', category: 'Savaşçı', gender: 'unisex', color: '#ff006e', glow: '#ffd700', badge: 'Efsanevi', previewSvg: generateAnimePreview('mask', 'm3', '#ff006e', '#ffd700') },
  { id: 'acc_full_mecha_helm', name: 'Tam Zırhlı Mecha Kaskı', category: 'Kask', gender: 'unisex', color: '#1a2035', glow: '#00f0ff', badge: 'Zırhlı', previewSvg: generateAnimePreview('mask', 'm4', '#1a2035', '#00f0ff') },
  { id: 'acc_fox_kitsune_mask', name: 'Holografik Kitsune Tilki Maskesi', category: 'Anime Ruh', gender: 'unisex', color: '#ff006e', glow: '#ffffff', badge: 'Anime Favori', previewSvg: generateAnimePreview('mask', 'm5', '#ff006e', '#ffffff') },
  { id: 'acc_cyber_eyepatch', name: 'Optik Hedefleme Göz Bandı', category: 'Sensör', gender: 'unisex', color: '#ffd700', glow: '#ef4444', previewSvg: generateAnimePreview('mask', 'm6', '#ffd700', '#ef4444') },
  { id: 'acc_neon_glasses', name: 'Cyberpunk Güneş Gözlüğü (LED)', category: 'Moda', gender: 'unisex', color: '#39ff14', glow: '#00f0ff', previewSvg: generateAnimePreview('mask', 'm7', '#39ff14', '#00f0ff') },
  { id: 'acc_halo_ring', name: 'Baş Üstü Kuantum Enerji Haresi', category: 'Kutsal Mecha', gender: 'unisex', color: '#ffd700', glow: '#ffffff', badge: 'Valkyrie', previewSvg: generateAnimePreview('mask', 'm8', '#ffd700', '#ffffff') },
  { id: 'acc_rebreather_dual', name: 'Çift Plazma Tüplü Respiratör', category: 'Zehir Koruması', gender: 'unisex', color: '#38b000', glow: '#70e000', previewSvg: generateAnimePreview('mask', 'm9', '#38b000', '#70e000') },
  { id: 'acc_cyber_horns', name: 'Neon Enerji Mecha Boynuzları', category: 'İblis Mecha', gender: 'unisex', color: '#ff0054', glow: '#9e0059', previewSvg: generateAnimePreview('mask', 'm10', '#ff0054', '#9e0059') },
  { id: 'acc_monocle_hud', name: 'Monokl Veri Tarayıcı', category: 'Aristokrat', gender: 'unisex', color: '#00b4d8', glow: '#90e0ef', previewSvg: generateAnimePreview('mask', 'm11', '#00b4d8', '#90e0ef') },
  { id: 'acc_cat_ears_headset', name: 'RGB Siber Kedi Kulaklıklı Kulaklık', category: 'İdol & Gamer', gender: 'female', color: '#ff5e7e', glow: '#00f0ff', badge: 'Kawaii', previewSvg: generateAnimePreview('mask', 'm12', '#ff5e7e', '#00f0ff') },
  { id: 'acc_ninja_veil', name: 'Plazma Tül Peçe', category: 'Gizem', gender: 'female', color: '#9d4edd', glow: '#c77dff', previewSvg: generateAnimePreview('mask', 'm13', '#9d4edd', '#c77dff') },
  { id: 'acc_glitch_crown', name: 'Glitch Matriks Taç', category: 'Kraliçe / Kral', gender: 'unisex', color: '#ffd700', glow: '#00f0ff', badge: 'Kraliyet', previewSvg: generateAnimePreview('mask', 'm14', '#ffd700', '#00f0ff') },
];

// ==========================================
// 3. KARAKTER (CHARACTER) - ARKETİPLER & SINIFLAR (12+ ITEMS)
// ==========================================
export const ANIME_ARCHETYPES: AnimeAvatarOption[] = [
  {
    id: 'class_cyber_samurai',
    name: 'Cyber Samurai',
    category: 'Savaşçı',
    gender: 'unisex',
    color: '#00f0ff',
    glow: '#9d4edd',
    badge: 'Öne Çıkan',
    desc: 'Onur koduna bağlı, yüksek enerjili plazma katanasıyla yakın dövüş ustası.',
    previewSvg: generateAnimePreview('class', 'c1', '#00f0ff', '#9d4edd'),
    stats: { attack: 95, defense: 85, speed: 90, tech: 80 }
  },
  {
    id: 'class_netrunner_hacker',
    name: 'Netrunner Phantom',
    category: 'Hacker',
    gender: 'unisex',
    color: '#39ff14',
    glow: '#00f0ff',
    badge: 'Zeka Ustası',
    desc: 'Siber uzayı ve güvenlik duvarlarını anında hackleyen zihin virtüözü.',
    previewSvg: generateAnimePreview('class', 'c2', '#39ff14', '#00f0ff'),
    stats: { attack: 70, defense: 65, speed: 85, tech: 100 }
  },
  {
    id: 'class_quantum_valkyrie',
    name: 'Quantum Valkyrie',
    category: 'Kutsal Mecha',
    gender: 'female',
    color: '#ffd700',
    glow: '#ffffff',
    badge: 'Efsanevi',
    desc: 'Katı ışıktan kanatlarıyla göklerden adalet dağıtan ilahi savaşçı.',
    previewSvg: generateAnimePreview('class', 'c3', '#ffd700', '#ffffff'),
    stats: { attack: 96, defense: 90, speed: 98, tech: 92 }
  },
  {
    id: 'class_mecha_titan',
    name: 'Mecha Titan Juggernaut',
    category: 'Ağır Tank',
    gender: 'male',
    color: '#ef4444',
    glow: '#ff7700',
    badge: 'Yıkılmaz',
    desc: 'Aşılmaz kalkanları ve nükleer çekirdek gücüyle ön safların koruyucusu.',
    previewSvg: generateAnimePreview('class', 'c4', '#ef4444', '#ff7700'),
    stats: { attack: 90, defense: 100, speed: 50, tech: 85 }
  },
  {
    id: 'class_void_assassin',
    name: 'Void Shadow Assassin',
    category: 'Suikastçı',
    gender: 'unisex',
    color: '#7b2cbf',
    glow: '#00f0ff',
    badge: 'Gizli Avcı',
    desc: 'Gölgeye dönüşüp anında hedefin arkasında beliren sessiz cellat.',
    previewSvg: generateAnimePreview('class', 'c5', '#7b2cbf', '#00f0ff'),
    stats: { attack: 99, defense: 60, speed: 100, tech: 88 }
  },
  {
    id: 'class_neon_street_nomad',
    name: 'Neon Street Nomad',
    category: 'Gezgin',
    gender: 'unisex',
    color: '#ff006e',
    glow: '#ffd700',
    desc: 'Sokakların kurallarını yazan, özgür ruhlu hayatta kalma ustası.',
    previewSvg: generateAnimePreview('class', 'c6', '#ff006e', '#ffd700'),
    stats: { attack: 80, defense: 75, speed: 92, tech: 85 }
  },
  {
    id: 'class_orbital_sniper',
    name: 'Orbital Apex Sniper',
    category: 'Keskin Nişancı',
    gender: 'unisex',
    color: '#00b4d8',
    glow: '#90e0ef',
    desc: 'Kilometrelerce öteden atomik hassasiyetle hedefi vuran nişancı.',
    previewSvg: generateAnimePreview('class', 'c7', '#00b4d8', '#90e0ef'),
    stats: { attack: 98, defense: 70, speed: 80, tech: 95 }
  },
  {
    id: 'class_bio_synth_sorceress',
    name: 'Biyo-Synth Sorceress',
    category: 'Mistik AI',
    gender: 'female',
    color: '#ff5e7e',
    glow: '#9d4edd',
    badge: 'Mistik',
    desc: 'Biyolojik DNA ile dijital kodu harmanlayan siber büyücü.',
    previewSvg: generateAnimePreview('class', 'c8', '#ff5e7e', '#9d4edd'),
    stats: { attack: 88, defense: 78, speed: 86, tech: 98 }
  },
  {
    id: 'class_glitch_android',
    name: 'Glitch Replicant',
    category: 'Yapay Zeka',
    gender: 'unisex',
    color: '#39ff14',
    glow: '#70e000',
    desc: 'Sistemin sınırlarını kıran, kendini sürekli yeniden yazan yapay zeka.',
    previewSvg: generateAnimePreview('class', 'c9', '#39ff14', '#70e000'),
    stats: { attack: 85, defense: 80, speed: 94, tech: 97 }
  },
  {
    id: 'class_solar_commander',
    name: 'Solar Flare Komutanı',
    category: 'Lider',
    gender: 'unisex',
    color: '#ff7700',
    glow: '#ffd700',
    badge: 'Lider',
    desc: 'Güneş enerjisini yoğunlaştırıp müttefiklerini güçlendiren filosu lideri.',
    previewSvg: generateAnimePreview('class', 'c10', '#ff7700', '#ffd700'),
    stats: { attack: 92, defense: 90, speed: 85, tech: 94 }
  },
  {
    id: 'class_chrono_weaver',
    name: 'Chrono Matrix Weaver',
    category: 'Zaman Bükücü',
    gender: 'unisex',
    color: '#90e0ef',
    glow: '#00f0ff',
    badge: 'Zaman',
    desc: 'Saniyeleri büküp savaşı yavaşlatan kuantum zaman uzmanı.',
    previewSvg: generateAnimePreview('class', 'c11', '#90e0ef', '#00f0ff'),
    stats: { attack: 86, defense: 82, speed: 99, tech: 99 }
  },
  {
    id: 'class_oni_warlord',
    name: 'Siber Oni Savaş Lordu',
    category: 'Lord',
    gender: 'male',
    color: '#d90429',
    glow: '#ff006e',
    badge: 'Tehlikeli',
    desc: 'Karanlık enerji aleviyle donanmış, durdurulamaz kudret timsali.',
    previewSvg: generateAnimePreview('class', 'c12', '#d90429', '#ff006e'),
    stats: { attack: 100, defense: 92, speed: 88, tech: 84 }
  },
];

// ==========================================
// 4. AURA & VFX - 20+ AURA EFFECTS & COLORS
// ==========================================
export const ANIME_AURAS: AnimeAvatarOption[] = [
  {
    id: 'aura_quantum_storm',
    name: 'Kuantum Fırtınası (Cyan & Mor)',
    category: 'Kuantum',
    gender: 'unisex',
    color: '#00f0ff',
    glow: '#9d4edd',
    badge: 'Favori',
    desc: 'Dönen elektrik arkları ve kuantum toz parçacıkları',
    previewSvg: generateAnimePreview('aura', 'a1', '#00f0ff', '#9d4edd'),
  },
  {
    id: 'aura_plasma_lightning',
    name: 'Plazma Yıldırımı & Şimşek',
    category: 'Elektrik',
    gender: 'unisex',
    color: '#9d4edd',
    glow: '#00f0ff',
    badge: 'Yüksek Enerji',
    desc: 'Karakter etrafında hızla dönen mor ve mavi şimşekler',
    previewSvg: generateAnimePreview('aura', 'a2', '#9d4edd', '#00f0ff'),
  },
  {
    id: 'aura_crimson_pulse',
    name: 'Kızıl Nabız (Crimson Pulse)',
    category: 'Ateş & Kan',
    gender: 'unisex',
    color: '#ff006e',
    glow: '#ef4444',
    badge: 'Saldırgan',
    desc: 'Kalp atışı gibi yankılanan kırmızı neon dalgaları',
    previewSvg: generateAnimePreview('aura', 'a3', '#ff006e', '#ef4444'),
  },
  {
    id: 'aura_golden_glitch',
    name: 'Altın Glitch & Matrix Kod',
    category: 'Lüks & Hacker',
    gender: 'unisex',
    color: '#ffd700',
    glow: '#ffb703',
    badge: 'Lüks',
    desc: 'Aşağıdan yukarı süzülen altın pikseller ve matriks parçacıkları',
    previewSvg: generateAnimePreview('aura', 'a4', '#ffd700', '#ffb703'),
  },
  {
    id: 'aura_toxic_acid',
    name: 'Asidik Biyo-Hazard Yeşili',
    category: 'Biyo',
    gender: 'unisex',
    color: '#39ff14',
    glow: '#70e000',
    desc: 'Radyoaktif yeşil buhar ve parlak nano gazlar',
    previewSvg: generateAnimePreview('aura', 'a5', '#39ff14', '#70e000'),
  },
  {
    id: 'aura_frost_byte',
    name: 'Frost Byte Buz Kalkanı',
    category: 'Buz',
    gender: 'unisex',
    color: '#90e0ef',
    glow: '#caf0f8',
    desc: 'Kristalize buz parçacıkları ve kutup ışıltısı',
    previewSvg: generateAnimePreview('aura', 'a6', '#90e0ef', '#caf0f8'),
  },
  {
    id: 'aura_solar_flare',
    name: 'Solar Flare Güneş Patlaması',
    category: 'Solar',
    gender: 'unisex',
    color: '#ff7700',
    glow: '#ffd700',
    desc: 'Yoğun kor alevler ve dönen güneş halkaları',
    previewSvg: generateAnimePreview('aura', 'a7', '#ff7700', '#ffd700'),
  },
  {
    id: 'aura_void_blackhole',
    name: 'Void Karadelik Tekilliği',
    category: 'Karanlık Madde',
    gender: 'unisex',
    color: '#3c096c',
    glow: '#7b2cbf',
    badge: 'Efsanevi',
    desc: 'Işığı içine çeken karanlık girdap ve mor kozmik toz',
    previewSvg: generateAnimePreview('aura', 'a8', '#3c096c', '#7b2cbf'),
  },
  {
    id: 'aura_pixel_rain',
    name: 'Siber Yağmur (Matrix Rain)',
    category: 'Matrix',
    gender: 'unisex',
    color: '#39ff14',
    glow: '#00f0ff',
    desc: 'Dikey olarak düşen 8-bit neon kod yağmuru',
    previewSvg: generateAnimePreview('aura', 'a9', '#39ff14', '#00f0ff'),
  },
  {
    id: 'aura_valkyrie_wings',
    name: 'Valkyrie Işık Kanatları Aurası',
    category: 'İlahi',
    gender: 'unisex',
    color: '#ffffff',
    glow: '#ffd700',
    badge: 'İlahi',
    desc: 'Arka planda genişleyen devasa holografik tüy efektleri',
    previewSvg: generateAnimePreview('aura', 'a10', '#ffffff', '#ffd700'),
  },
  {
    id: 'aura_synthwave_sunset',
    name: 'Synthwave 80s Grid Aura',
    category: 'Retro',
    gender: 'unisex',
    color: '#ff007f',
    glow: '#7928ca',
    desc: 'Neon pembe ve mor günbatımı ızgara dalgaları',
    previewSvg: generateAnimePreview('aura', 'a11', '#ff007f', '#7928ca'),
  },
  {
    id: 'aura_nebula_stardust',
    name: 'Nebula Kozmik Yıldız Tozu',
    category: 'Kozmik',
    gender: 'unisex',
    color: '#c77dff',
    glow: '#e0aaff',
    desc: 'Parıldayan galaksi tozu ve süzülen parlak yıldızlar',
    previewSvg: generateAnimePreview('aura', 'a12', '#c77dff', '#e0aaff'),
  },
  {
    id: 'aura_cherry_blossom_holo',
    name: 'Holo Sakura Yaprakları',
    category: 'Anime Doğa',
    gender: 'unisex',
    color: '#ff70a6',
    glow: '#ffd670',
    badge: 'Anime',
    desc: 'Dönen parıltılı siber kiraz çiçeği yaprakları',
    previewSvg: generateAnimePreview('aura', 'a13', '#ff70a6', '#ffd670'),
  },
  {
    id: 'aura_electro_rings',
    name: 'Dönen Üçlü Elektro Halka',
    category: 'Geometrik',
    gender: 'unisex',
    color: '#00f0ff',
    glow: '#ffd700',
    desc: 'Karakterin gövdesinde dönen 3 eksenli enerji halkaları',
    previewSvg: generateAnimePreview('aura', 'a14', '#00f0ff', '#ffd700'),
  },
  {
    id: 'aura_dragon_spiral',
    name: 'Plazma Ejderha Sarmalı',
    category: 'Mitoloji',
    gender: 'unisex',
    color: '#ff0054',
    glow: '#00f0ff',
    badge: 'Efsanevi',
    desc: 'Karakterin etrafında yükselen iki başlı plazma ejderi',
    previewSvg: generateAnimePreview('aura', 'a15', '#ff0054', '#00f0ff'),
  },
  {
    id: 'aura_chrono_ripples',
    name: 'Kronos Zaman Dalgalanması',
    category: 'Zaman',
    gender: 'unisex',
    color: '#90e0ef',
    glow: '#0077b6',
    desc: 'Zamanı yavaşlatan dalga halkaları ve şeffaf saat çarkları',
    previewSvg: generateAnimePreview('aura', 'a16', '#90e0ef', '#0077b6'),
  },
];

// Voice Synthesizer Models
export const ANIME_VOICE_MODULES = [
  { id: 'cyberpunk_deep', name: 'Cyberpunk Deep Bass', desc: 'Ağır, yankılı ve otoriter siborg sesi', icon: '🎙️', tag: 'Erkek & Siber' },
  { id: 'synthwave_siren', name: 'Synthwave Siren', desc: 'Melodik, akıcı ve büyüleyici ses dalgası', icon: '🎵', tag: 'Kadın & Melodik' },
  { id: 'anime_chibi', name: 'Anime Chibi AI Companion', desc: 'Neşeli, enerjik anime ses tonu', icon: '✨', tag: 'Anime Kawaii' },
  { id: 'glitch_android', name: 'Glitch Replicant Vocoder', desc: 'Robotik vocoder ve modülasyonlu ton', icon: '🤖', tag: 'Android' },
  { id: 'orbital_whisper', name: 'Orbital Whisper Ethereal', desc: 'Kozmik, sakin ve yankılı fısıltı', icon: '🌌', tag: 'Ethereal' },
  { id: 'samurai_warlord', name: 'Oni Samuray Tok Ses', desc: 'Tok, disiplinli savaşçı tonlaması', icon: '⚔️', tag: 'Samuray' },
];
