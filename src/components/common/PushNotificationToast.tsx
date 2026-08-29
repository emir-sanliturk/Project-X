import React, { useEffect, useState } from 'react';
import { PushNotificationPayload, PageRoute } from '../../types';
import { fcmService } from '../../services/fcmService';
import { MessageSquare, Flame, Gift, Sparkles, X, ArrowRight } from 'lucide-react';

interface PushNotificationToastProps {
  onNavigate: (route: PageRoute, matchId?: string) => void;
}

export const PushNotificationToast: React.FC<PushNotificationToastProps> = ({ onNavigate }) => {
  const [activeToast, setActiveToast] = useState<PushNotificationPayload | null>(null);

  useEffect(() => {
    // Subscribe to in-app foreground FCM notifications
    const unsubscribe = fcmService.onForegroundNotification((payload) => {
      setActiveToast(payload);

      // Auto dismiss after 7 seconds
      const timer = setTimeout(() => {
        setActiveToast((current) => (current?.id === payload.id ? null : current));
      }, 7000);

      return () => clearTimeout(timer);
    });

    return unsubscribe;
  }, []);

  if (!activeToast) return null;

  const handleActionClick = () => {
    if (activeToast.type === 'match' || activeToast.type === 'message') {
      const matchId = activeToast.data?.matchId || activeToast.targetId || 'lyra_09';
      onNavigate('chat', matchId);
    } else if (activeToast.type === 'gift') {
      onNavigate('store');
    } else {
      onNavigate('discover');
    }
    setActiveToast(null);
  };

  const getIcon = () => {
    switch (activeToast.type) {
      case 'match':
        return <Flame className="w-5 h-5 text-[#caff33]" />;
      case 'message':
        return <MessageSquare className="w-5 h-5 text-[#00f0ff]" />;
      case 'gift':
        return <Gift className="w-5 h-5 text-[#ffd700]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#d0bcff]" />;
    }
  };

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md animate-slideDown font-['Inter']">
      <div className="relative p-3.5 rounded-2xl bg-[#1c1b1c]/95 border border-[#d0bcff]/40 shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_20px_rgba(87,27,193,0.3)] backdrop-blur-xl flex items-center justify-between gap-3 overflow-hidden">
        {/* Left Glow */}
        <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-[#00f0ff] via-[#d0bcff] to-[#caff33]" />

        {/* Avatar or Icon */}
        <div className="flex items-center gap-3 min-w-0">
          {activeToast.data?.avatarImg ? (
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/20 flex-shrink-0">
              <img
                src={activeToast.data.avatarImg}
                alt="Notification Avatar"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
              {getIcon()}
            </div>
          )}

          <div className="text-left min-w-0">
            <h4 className="text-xs font-bold text-white truncate flex items-center gap-1.5">
              <span>{activeToast.title}</span>
            </h4>
            <p className="text-[11px] text-[#c6c6cc] truncate line-clamp-1">
              {activeToast.body}
            </p>
          </div>
        </div>

        {/* Action Button & Close */}
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={handleActionClick}
            className="py-1.5 px-3 rounded-xl bg-[#571bc1] hover:bg-[#6c28e8] text-white text-[11px] font-['JetBrains_Mono'] font-medium flex items-center gap-1 transition shadow-sm"
          >
            <span>{activeToast.type === 'gift' ? 'Al' : 'Gör'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>

          <button
            onClick={() => setActiveToast(null)}
            className="p-1.5 rounded-lg hover:bg-white/10 text-[#c6c6cc] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
