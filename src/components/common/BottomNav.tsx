import React from 'react';
import { PageRoute } from '../../types';

interface BottomNavProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  isAdmin?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentRoute, onNavigate }) => {
  if (
    currentRoute === 'login' ||
    currentRoute === 'landing' ||
    currentRoute === 'chat-detail' ||
    currentRoute === 'avatar-creator' ||
    currentRoute === 'party' ||
    currentRoute === 'store' ||
    currentRoute === 'admin' ||
    currentRoute === 'dev-panel'
  ) {
    return null;
  }

  return (
    <nav className="h-20 bg-gray-950/95 backdrop-blur-md border-t border-white/5 flex justify-around items-center px-2 pb-safe absolute bottom-0 w-full z-50 select-none">
      {/* 1. Keşfet */}
      <button
        id="nav-btn-discover"
        type="button"
        onClick={() => onNavigate('discover')}
        className="flex flex-col items-center gap-1 w-16 group transition-all active:scale-95 cursor-pointer"
      >
        <span
          className={`text-2xl transition-all duration-300 ${
            currentRoute === 'discover'
              ? 'drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] grayscale-0 scale-105'
              : 'grayscale opacity-70 group-hover:opacity-100'
          }`}
        >
          🔥
        </span>
        <span
          className={`text-[10px] transition-colors ${
            currentRoute === 'discover'
              ? 'text-cyan-400 font-bold'
              : 'text-gray-500 font-medium group-hover:text-gray-300'
          }`}
        >
          Keşfet
        </span>
      </button>

      {/* 2. Akış */}
      <button
        id="nav-btn-feed"
        type="button"
        onClick={() => onNavigate('feed')}
        className="flex flex-col items-center gap-1 w-16 group transition-all active:scale-95 cursor-pointer"
      >
        <span
          className={`text-2xl transition-all duration-300 ${
            currentRoute === 'feed'
              ? 'drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] grayscale-0 scale-105'
              : 'grayscale opacity-70 group-hover:opacity-100'
          }`}
        >
          📸
        </span>
        <span
          className={`text-[10px] transition-colors ${
            currentRoute === 'feed'
              ? 'text-cyan-400 font-bold'
              : 'text-gray-500 font-medium group-hover:text-gray-300'
          }`}
        >
          Akış
        </span>
      </button>

      {/* 3. Sohbet */}
      <button
        id="nav-btn-chat"
        type="button"
        onClick={() => onNavigate('chat')}
        className="flex flex-col items-center gap-1 w-16 group relative transition-all active:scale-95 cursor-pointer"
      >
        <span
          className={`text-2xl transition-all duration-300 ${
            currentRoute === 'chat'
              ? 'drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] grayscale-0 scale-105'
              : 'grayscale opacity-70 group-hover:opacity-100'
          }`}
        >
          💬
        </span>
        <span className="absolute top-0 right-4 w-2.5 h-2.5 bg-cyan-400 rounded-full border border-gray-950" />
        <span
          className={`text-[10px] transition-colors ${
            currentRoute === 'chat'
              ? 'text-cyan-400 font-bold'
              : 'text-gray-500 font-medium group-hover:text-gray-300'
          }`}
        >
          Sohbet
        </span>
      </button>

      {/* 4. Profil */}
      <button
        id="nav-btn-profile"
        type="button"
        onClick={() => onNavigate('profile')}
        className="flex flex-col items-center gap-1 w-16 group transition-all active:scale-95 cursor-pointer"
      >
        <span
          className={`text-2xl transition-all duration-300 ${
            currentRoute === 'profile'
              ? 'drop-shadow-[0_0_8px_rgba(6,182,212,0.6)] grayscale-0 scale-105'
              : 'grayscale opacity-70 group-hover:opacity-100'
          }`}
        >
          👤
        </span>
        <span
          className={`text-[10px] transition-colors ${
            currentRoute === 'profile'
              ? 'text-cyan-400 font-bold'
              : 'text-gray-500 font-medium group-hover:text-gray-300'
          }`}
        >
          Profil
        </span>
      </button>
    </nav>
  );
};

