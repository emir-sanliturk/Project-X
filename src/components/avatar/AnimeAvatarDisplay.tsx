import React from 'react';
import { UserAvatarData } from '../../types';
import {
  ANIME_HAIRSTYLES,
  ANIME_EYES,
  ANIME_OUTFITS,
  ANIME_ACCESSORIES,
  ANIME_AURAS,
  ANIME_SKINS,
  ANIME_TATTOOS,
  ANIME_ARCHETYPES,
} from '../../data/animeCharacterData';

interface AnimeAvatarDisplayProps {
  avatarData: UserAvatarData;
  gender?: 'male' | 'female' | 'unisex';
  archetype?: string;
  size?: number | string;
  className?: string;
  animateAura?: boolean;
}

export const AnimeAvatarDisplay: React.FC<AnimeAvatarDisplayProps> = ({
  avatarData,
  gender = 'male',
  archetype = 'Cyber Samurai',
  className = '',
  animateAura = true,
}) => {
  const isFemale = gender === 'female';

  // Find selected options or default
  const hair = ANIME_HAIRSTYLES.find((h) => h.id === avatarData.hairStyle) || ANIME_HAIRSTYLES[0];
  const eye = ANIME_EYES.find((e) => e.id === avatarData.eyes) || ANIME_EYES[0];
  const outfit = ANIME_OUTFITS.find((o) => o.id === avatarData.clothing) || ANIME_OUTFITS[0];
  const accessory = ANIME_ACCESSORIES.find((a) => a.id === avatarData.faceAccessory) || ANIME_ACCESSORIES[0];
  const aura = ANIME_AURAS.find((a) => a.id === avatarData.aura) || ANIME_AURAS[0];
  const skin = ANIME_SKINS.find((s) => s.id === (avatarData as any).skinTone) || ANIME_SKINS[0];
  const tattoo = ANIME_TATTOOS.find((t) => t.id === (avatarData as any).faceTattoo) || ANIME_TATTOOS[1];

  const primaryAuraColor = aura.color || '#00f0ff';
  const secondaryAuraColor = aura.glow || '#9d4edd';
  const eyeColor = eye.color || '#00f0ff';
  const hairColor = hair.color || '#00f0ff';
  const skinColor = skin?.color || (isFemale ? '#ffdfd3' : '#faedcd');

  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none ${className}`}>
      <svg
        viewBox="0 0 500 600"
        className="w-full h-full max-h-full drop-shadow-[0_0_35px_rgba(0,240,255,0.25)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Radial Aura Glow */}
          <radialGradient id="animeAuraGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={primaryAuraColor} stopOpacity="0.55" />
            <stop offset="60%" stopColor={secondaryAuraColor} stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Hair Gradient */}
          <linearGradient id="animeHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={hairColor} />
            <stop offset="70%" stopColor={hair.glow || secondaryAuraColor} />
            <stop offset="100%" stopColor="#0b0f1c" />
          </linearGradient>

          {/* Armor Gradient */}
          <linearGradient id="animeArmorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e2438" />
            <stop offset="50%" stopColor="#121624" />
            <stop offset="100%" stopColor="#070a12" />
          </linearGradient>

          {/* Visor Glass Gradient */}
          <linearGradient id="animeVisorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={primaryAuraColor} stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor={secondaryAuraColor} stopOpacity="0.85" />
          </linearGradient>

          {/* Hologram scanline filter */}
          <pattern id="hologramScanlines" width="100" height="4" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="100" y2="0" stroke={primaryAuraColor} strokeWidth="0.8" opacity="0.18" />
          </pattern>
        </defs>

        {/* 1. BACKGROUND AURA VFX & ROTATING ENERGY RINGS */}
        <g className="aura-layer">
          <circle cx="250" cy="300" r="220" fill="url(#animeAuraGlow)" />

          {animateAura && (
            <>
              {/* Outer Rotating Energy Ring */}
              <circle
                cx="250"
                cy="300"
                r="210"
                fill="none"
                stroke={primaryAuraColor}
                strokeWidth="3"
                strokeDasharray="40 25 15 25"
                opacity="0.8"
                className="animate-[spin_12s_linear_infinite] origin-[250px_300px]"
              />

              {/* Inner Counter-Rotating Ring */}
              <circle
                cx="250"
                cy="300"
                r="180"
                fill="none"
                stroke={secondaryAuraColor}
                strokeWidth="2"
                strokeDasharray="25 15 60 15"
                opacity="0.7"
                className="animate-[spin_16s_linear_infinite_reverse] origin-[250px_300px]"
              />

              {/* Floating Quantum Particle Sparks */}
              <g className="animate-pulse">
                <polygon points="120,180 126,198 144,204 126,210 120,228 114,210 96,204 114,198" fill={primaryAuraColor} />
                <polygon points="380,210 384,222 396,226 384,230 380,242 376,230 364,226 376,222" fill={secondaryAuraColor} />
                <polygon points="160,420 164,432 176,436 164,440 160,452 156,440 144,436 156,432" fill={primaryAuraColor} />
                <polygon points="340,430 344,442 356,446 344,450 340,462 336,450 324,446 336,442" fill={secondaryAuraColor} />
                <circle cx="200" cy="120" r="3" fill="#ffffff" />
                <circle cx="310" cy="110" r="4" fill={primaryAuraColor} />
                <circle cx="410" cy="330" r="3" fill="#ffffff" />
                <circle cx="85" cy="310" r="3.5" fill={secondaryAuraColor} />
              </g>

              {/* Electric Lightning Arcs */}
              <path
                d="M100 280 L130 260 L120 300 L150 280"
                stroke={primaryAuraColor}
                strokeWidth="2.5"
                fill="none"
                opacity="0.85"
                className="animate-ping"
              />
              <path
                d="M390 290 L365 310 L375 270 L345 295"
                stroke={secondaryAuraColor}
                strokeWidth="2.5"
                fill="none"
                opacity="0.85"
                className="animate-ping"
              />
            </>
          )}
        </g>

        {/* 2. BACK-MOUNTED WEAPONS / SAMURAI KATANA / WINGS */}
        <g id="backgear-layer">
          {/* Neon Katana on Back */}
          <g transform="translate(250, 260) rotate(-35) translate(-250, -260)">
            {/* Scabbard */}
            <rect x="238" y="40" width="16" height="340" rx="4" fill="#0c0e17" stroke={secondaryAuraColor} strokeWidth="2.5" />
            {/* Energy Blade Line */}
            <line x1="246" y1="45" x2="246" y2="370" stroke={primaryAuraColor} strokeWidth="3" opacity="0.9" />
            {/* Tsuba (Guard) */}
            <rect x="230" y="80" width="32" height="8" rx="2" fill="#ffd700" stroke="#000" strokeWidth="1" />
            {/* Tsuka (Handle) */}
            <rect x="240" y="20" width="12" height="60" rx="3" fill="#1b2033" stroke="#ffd700" strokeWidth="1.5" />
          </g>
        </g>

        {/* 3. ANIME BODY BASE & NECK */}
        <g id="body-base">
          {/* Cyber Neck with bio-lines */}
          <rect x="224" y="280" width="52" height="70" rx="6" fill={skinColor} stroke="#101422" strokeWidth="2" />
          <line x1="236" y1="285" x2="236" y2="340" stroke={primaryAuraColor} strokeWidth="2" opacity="0.7" />
          <line x1="264" y1="285" x2="264" y2="340" stroke={primaryAuraColor} strokeWidth="2" opacity="0.7" />

          {/* Torso Base */}
          <path d="M160 340 L340 340 L370 580 L130 580 Z" fill="url(#animeArmorGrad)" stroke={primaryAuraColor} strokeWidth="2" />
        </g>

        {/* 4. ANIME FACE & EARS */}
        <g id="anime-face">
          {/* Anime Jawline / Face Contour */}
          {isFemale ? (
            <path
              d="M175 180 C170 260 200 315 250 325 C300 315 330 260 325 180 C325 140 300 120 250 120 C200 120 175 140 175 180 Z"
              fill={skinColor}
              stroke="#0b0e1a"
              strokeWidth="2.5"
            />
          ) : (
            <path
              d="M165 170 C160 265 195 328 250 335 C305 328 340 265 335 170 C335 135 305 115 250 115 C195 115 165 135 165 170 Z"
              fill={skinColor}
              stroke="#0b0e1a"
              strokeWidth="3"
            />
          )}

          {/* Anime Ears */}
          <path d="M165 200 C150 200 150 240 168 250 Z" fill={skinColor} stroke="#0b0e1a" strokeWidth="2" />
          <path d="M335 200 C350 200 350 240 332 250 Z" fill={skinColor} stroke="#0b0e1a" strokeWidth="2" />

          {/* Cybernetic Ear Jack / Implant */}
          <circle cx="158" cy="225" r="4" fill={primaryAuraColor} />
          <circle cx="342" cy="225" r="4" fill={primaryAuraColor} />

          {/* Subtle Anime Nose & Mouth */}
          <path d="M247 248 L250 255 L253 255" stroke="#332222" strokeWidth="1.5" fill="none" opacity="0.6" />
          <path d="M238 278 Q250 284 262 278" stroke="#332222" strokeWidth="2" fill="none" />
        </g>

        {/* 5. FACE TATTOOS & IMPLANTS */}
        {tattoo.id !== 'tat_none' && (
          <g id="face-tattoos" opacity="0.9">
            {/* Cyber Circuit Lines */}
            <path
              d="M185 220 L210 220 L225 240 L235 240"
              fill="none"
              stroke={primaryAuraColor}
              strokeWidth="2.5"
            />
            <circle cx="185" cy="220" r="3" fill={primaryAuraColor} />
            <circle cx="235" cy="240" r="3" fill={secondaryAuraColor} />

            <path
              d="M315 220 L290 220 L275 240 L265 240"
              fill="none"
              stroke={primaryAuraColor}
              strokeWidth="2.5"
            />
            <circle cx="315" cy="220" r="3" fill={primaryAuraColor} />
            <circle cx="265" cy="240" r="3" fill={secondaryAuraColor} />

            {/* Forehead Crest / Kanji */}
            <polygon points="250,140 256,152 250,164 244,152" fill={secondaryAuraColor} />
          </g>
        )}

        {/* 6. ANIME CYBER EYES (EXPRESSIVE & GLOWING) */}
        <g id="anime-eyes">
          {/* Eyebrows */}
          <path d="M190 185 Q215 175 235 188" stroke="#0e1322" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M310 185 Q285 175 265 188" stroke="#0e1322" strokeWidth="4" strokeLinecap="round" fill="none" />

          {/* Left Eye */}
          <g transform="translate(190, 195)">
            {/* Eye Sclera */}
            <path d="M0 15 Q22 -8 44 15 Q22 32 0 15 Z" fill="#0d111d" stroke="#000" strokeWidth="2.5" />
            {/* Iris Glow */}
            <circle cx="22" cy="14" r="14" fill={eyeColor} />
            <circle cx="22" cy="14" r="10" fill="#04060b" />
            <circle cx="22" cy="14" r="6" fill={secondaryAuraColor} />
            {/* Anime Light Reflections */}
            <circle cx="18" cy="9" r="4.5" fill="#ffffff" />
            <circle cx="27" cy="19" r="2" fill="#ffffff" opacity="0.8" />
            {/* Optic HUD Ring */}
            <circle cx="22" cy="14" r="17" fill="none" stroke={primaryAuraColor} strokeWidth="1" strokeDasharray="3 3" />
          </g>

          {/* Right Eye */}
          <g transform="translate(266, 195)">
            {/* Eye Sclera */}
            <path d="M0 15 Q22 -8 44 15 Q22 32 0 15 Z" fill="#0d111d" stroke="#000" strokeWidth="2.5" />
            {/* Iris Glow */}
            <circle cx="22" cy="14" r="14" fill={eyeColor} />
            <circle cx="22" cy="14" r="10" fill="#04060b" />
            <circle cx="22" cy="14" r="6" fill={secondaryAuraColor} />
            {/* Anime Light Reflections */}
            <circle cx="18" cy="9" r="4.5" fill="#ffffff" />
            <circle cx="27" cy="19" r="2" fill="#ffffff" opacity="0.8" />
            {/* Optic HUD Ring */}
            <circle cx="22" cy="14" r="17" fill="none" stroke={primaryAuraColor} strokeWidth="1" strokeDasharray="3 3" />
          </g>
        </g>

        {/* 7. ANIME OUTFIT / CYBER ARMOR / JACKET */}
        <g id="anime-outfit">
          {/* Main Chest Armor */}
          <path
            d="M170 340 L250 370 L330 340 L380 430 L360 580 L140 580 L120 430 Z"
            fill="#121626"
            stroke={primaryAuraColor}
            strokeWidth="3"
          />

          {/* Armor Collar Guard */}
          <path d="M190 320 L250 350 L310 320 L330 360 L250 390 L170 360 Z" fill="#1f263d" stroke="#ffd700" strokeWidth="2" />

          {/* Plasma Arc Reactor Core */}
          <circle cx="250" cy="430" r="28" fill="#0c101d" stroke={primaryAuraColor} strokeWidth="3" />
          <circle cx="250" cy="430" r="20" fill={primaryAuraColor} fillOpacity="0.8" className="animate-pulse" />
          <polygon points="250,416 262,437 238,437" fill="#ffffff" />

          {/* Shoulders (Samurai Sode / Heavy Tech Pads) */}
          <g id="shoulders">
            <path d="M120 345 L170 330 L160 410 L100 420 Z" fill="#1b2136" stroke={primaryAuraColor} strokeWidth="2.5" />
            <line x1="110" y1="360" x2="165" y2="350" stroke="#ffd700" strokeWidth="3" />
            <line x1="105" y1="390" x2="160" y2="380" stroke={secondaryAuraColor} strokeWidth="3" />

            <path d="M380 345 L330 330 L340 410 L400 420 Z" fill="#1b2136" stroke={primaryAuraColor} strokeWidth="2.5" />
            <line x1="390" y1="360" x2="335" y2="350" stroke="#ffd700" strokeWidth="3" />
            <line x1="395" y1="390" x2="340" y2="380" stroke={secondaryAuraColor} strokeWidth="3" />
          </g>

          {/* Abdominal Cyber Panels */}
          <rect x="180" y="475" width="140" height="90" rx="6" fill="#090d18" stroke={primaryAuraColor} strokeWidth="2" />
          <line x1="195" y1="505" x2="305" y2="505" stroke={secondaryAuraColor} strokeWidth="3" strokeDasharray="15 6" />
          <line x1="195" y1="535" x2="305" y2="535" stroke={primaryAuraColor} strokeWidth="3" strokeDasharray="20 8" />
        </g>

        {/* 8. ACCESSORIES: MASK / VISOR / RESPIRATOR */}
        {accessory.id !== 'acc_none' && (
          <g id="face-accessories">
            {accessory.id.includes('visor') || accessory.id.includes('monocle') ? (
              // Holographic HUD Visor
              <g transform="translate(0, 10)">
                <path
                  d="M170 190 L330 190 L315 230 L250 245 L185 230 Z"
                  fill="url(#animeVisorGrad)"
                  stroke="#ffffff"
                  strokeWidth="2"
                  opacity="0.88"
                />
                <line x1="180" y1="205" x2="320" y2="205" stroke="#ffffff" strokeWidth="2" strokeDasharray="12 4" />
                <rect x="160" y="195" width="14" height="25" rx="3" fill="#1a1f33" stroke={primaryAuraColor} strokeWidth="1.5" />
                <rect x="326" y="195" width="14" height="25" rx="3" fill="#1a1f33" stroke={primaryAuraColor} strokeWidth="1.5" />
              </g>
            ) : accessory.id.includes('mask') || accessory.id.includes('oni') || accessory.id.includes('rebreather') ? (
              // Cyber Oni Respirator Mask
              <g>
                <path
                  d="M185 240 L315 240 L300 325 L250 345 L200 325 Z"
                  fill="#0b0e1b"
                  stroke={secondaryAuraColor}
                  strokeWidth="3"
                />
                {/* Respirator Cylinders */}
                <rect x="205" y="275" width="28" height="42" rx="6" fill="#1b2135" stroke={primaryAuraColor} strokeWidth="2" />
                <rect x="267" y="275" width="28" height="42" rx="6" fill="#1b2135" stroke={primaryAuraColor} strokeWidth="2" />
                <circle cx="219" cy="296" r="6" fill={primaryAuraColor} />
                <circle cx="281" cy="296" r="6" fill={primaryAuraColor} />
                {/* Oni Fang Engravings */}
                <polygon points="238,255 244,272 250,255" fill="#ffd700" />
                <polygon points="250,255 256,272 262,255" fill="#ffd700" />
              </g>
            ) : (
              // Cyber Glasses / Headset
              <g>
                <rect x="180" y="195" width="55" height="30" rx="6" fill="#000" stroke={primaryAuraColor} strokeWidth="2" />
                <rect x="265" y="195" width="55" height="30" rx="6" fill="#000" stroke={primaryAuraColor} strokeWidth="2" />
                <line x1="235" y1="210" x2="265" y2="210" stroke={primaryAuraColor} strokeWidth="3" />
              </g>
            )}
          </g>
        )}

        {/* 9. ANIME HAIRSTYLE (FRONT & BANGS) */}
        <g id="anime-hair">
          {isFemale ? (
            // Female Flowing Anime Hair
            <g>
              {/* Top Hair Volume */}
              <path
                d="M150 170 C130 90 190 60 250 60 C310 60 370 90 350 170 C340 130 310 110 250 110 C190 110 160 130 150 170 Z"
                fill="url(#animeHairGrad)"
                stroke="#0b0e1b"
                strokeWidth="2"
              />
              {/* Front Bangs & Cyber Strands */}
              <path d="M165 140 L190 220 L210 160 L235 245 L250 160 L265 245 L290 160 L310 220 L335 140 Z" fill="url(#animeHairGrad)" />
              {/* Side Locks */}
              <path d="M145 160 C130 220 140 320 160 340 C170 290 170 240 180 190 Z" fill={hairColor} opacity="0.95" />
              <path d="M355 160 C370 220 360 320 340 340 C330 290 330 240 320 190 Z" fill={hairColor} opacity="0.95" />
              {/* Neon Hair Highlights */}
              <path d="M190 100 Q250 80 310 100" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65" />
            </g>
          ) : (
            // Male Spiky Cyber Samurai Hair
            <g>
              {/* Spikes Silhouette */}
              <path
                d="M140 180 L115 110 L165 100 L175 40 L220 80 L250 30 L280 80 L325 40 L335 100 L385 110 L360 180 C340 150 320 130 290 130 C270 150 250 180 230 145 C210 180 190 150 170 130 C150 130 145 155 140 180 Z"
                fill="url(#animeHairGrad)"
                stroke="#0b0e1b"
                strokeWidth="2.5"
              />
              {/* Front Spiky Bangs */}
              <path d="M175 130 L195 195 L215 150 L240 215 L250 150 L260 215 L285 150 L305 195 L325 130 Z" fill="url(#animeHairGrad)" />
              {/* Samurai Topknot Crest if selected */}
              {hair.id.includes('topknot') && (
                <g>
                  <polygon points="250,25 265,-15 235,-15" fill="#ffd700" stroke="#000" strokeWidth="1.5" />
                  <circle cx="250" cy="20" r="10" fill="#1b2135" stroke="#ffd700" strokeWidth="2" />
                </g>
              )}
              {/* Neon Highlights */}
              <line x1="180" y1="70" x2="220" y2="105" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
              <line x1="280" y1="105" x2="320" y2="70" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />
            </g>
          )}
        </g>

        {/* 10. FOREGROUND HOLOGRAM SCANLINE OVERLAY */}
        <rect width="500" height="600" fill="url(#hologramScanlines)" pointerEvents="none" />

        {/* HUD Frame Markers */}
        <g opacity="0.75">
          <text x="30" y="45" fill={primaryAuraColor} fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="bold">
            [AVATAR_NODE // {archetype.toUpperCase()}]
          </text>
          <text x="30" y="62" fill="#8e9bb4" fontFamily="JetBrains Mono, monospace" fontSize="10">
            SYNC_RATE: 99.84% // HD_ANIME_V5
          </text>
          <line x1="30" y1="70" x2="160" y2="70" stroke={primaryAuraColor} strokeWidth="1.5" />

          <text x="470" y="45" textAnchor="end" fill={secondaryAuraColor} fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="bold">
            {gender === 'female' ? '♀ FEMALE' : '♂ MALE'}
          </text>
          <line x1="370" y1="70" x2="470" y2="70" stroke={secondaryAuraColor} strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
};
