import React from 'react';
import { PageRoute, UserProfile } from '../../types';
import { ProjectXLogo } from './ProjectXLogo';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  user: UserProfile | null;
  onOpenNotifications?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  user,
  onOpenNotifications,
}) => {
  return (
    <header className="w-full px-4 sm:px-6 py-3.5 bg-[#0d0f17]/85 backdrop-blur-md border-b border-white/10 flex justify-between items-center sticky top-0 z-50 shadow-md">
      {/* Sol: Logo */}
      <div
        onClick={() => onNavigate(user ? 'discover' : 'login')}
        className="flex items-center cursor-pointer select-none active:scale-95 transition-transform"
      >
        <ProjectXLogo size="sm" showText={true} showSubtitle={false} className="!flex-row gap-2.5 items-center !mt-0" />
      </div>

      {/* Sağ: Sadece Bildirim Çanı ve Profil Avatarı */}
      <div className="flex items-center gap-3">
        {/* Bildirim Butonu */}
        <button
          type="button"
          onClick={onOpenNotifications}
          className="relative p-2.5 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 transition-colors"
          title="Bildirimler"
        >
          <span className="text-lg leading-none">🔔</span>
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full" />
        </button>

        {/* Profil / Avatar Butonu */}
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 p-[2px] hover:scale-105 active:scale-95 transition-transform overflow-hidden shadow-sm cursor-pointer"
          title="Profil"
        >
          <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center text-sm font-bold overflow-hidden">
            {user?.photoURL || (user as any)?.avatar_url ? (
              <img
                src={user.photoURL || (user as any)?.avatar_url}
                alt={user.displayName || 'Profil'}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : user?.displayName ? (
              <span className="text-cyan-400">{user.displayName.charAt(0).toUpperCase()}</span>
            ) : (
              <span className="text-gray-400">👤</span>
            )}
          </div>
        </button>
      </div>
    </header>
  );
};
