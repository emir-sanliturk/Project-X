import type { SyntheticEvent } from 'react';

// Cyberpunk Fallback Image Generators & High-Res CDN Assets
export const CYBER_FALLBACK_SVG = (label: string, color: string = '#00f0ff', secondary: string = '#9d4edd') => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0a0a14"/>
        <stop offset="50%" stop-color="#140f28"/>
        <stop offset="100%" stop-color="#070913"/>
      </linearGradient>
      <linearGradient id="glow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${color}"/>
        <stop offset="100%" stop-color="${secondary}"/>
      </linearGradient>
      <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${color}" stroke-width="0.5" opacity="0.15"/>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)"/>
    <rect width="100%" height="100%" fill="url(#grid)"/>
    
    <!-- Outer Cyber Hex / Shield -->
    <polygon points="200,60 310,125 310,255 200,320 90,255 90,125" fill="none" stroke="url(#glow)" stroke-width="3" opacity="0.8"/>
    <polygon points="200,75 295,133 295,247 200,305 105,247 105,133" fill="#16122c" fill-opacity="0.6" stroke="${color}" stroke-width="1" opacity="0.4"/>
    
    <!-- Cyberpunk Icon Elements -->
    <circle cx="200" cy="180" r="45" fill="none" stroke="url(#glow)" stroke-width="2.5"/>
    <circle cx="200" cy="180" r="15" fill="${color}" fill-opacity="0.8"/>
    <line x1="130" y1="180" x2="270" y2="180" stroke="${secondary}" stroke-width="1.5" opacity="0.7"/>
    <line x1="200" y1="110" x2="200" y2="250" stroke="${color}" stroke-width="1.5" opacity="0.7"/>
    
    <!-- Text Label -->
    <rect x="50" y="340" width="300" height="32" rx="6" fill="#090a12" stroke="${color}" stroke-width="1" opacity="0.85"/>
    <text x="200" y="361" fill="#ffffff" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle" letter-spacing="2">
      ${label.toUpperCase().slice(0, 24)}
    </text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const handleCyberImageError = (e: SyntheticEvent<HTMLImageElement, Event>, fallbackLabel: string = 'CYBER ASSET', color: string = '#00f0ff') => {
  const target = e.currentTarget;
  target.onerror = null; // Prevent loop
  target.src = CYBER_FALLBACK_SVG(fallbackLabel, color);
};
