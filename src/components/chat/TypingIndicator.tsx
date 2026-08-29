import React from 'react';
import { Sparkles } from 'lucide-react';

interface TypingIndicatorProps {
  partnerName: string;
  avatarImg?: string;
  auraColor?: string;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  partnerName,
  avatarImg,
  auraColor = '#00f0ff',
}) => {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2 my-1.5 rounded-2xl bg-[#1b1b1c]/90 border border-white/10 backdrop-blur-md self-start max-w-[280px] shadow-[0_4px_20px_rgba(0,0,0,0.4)] animate-fadeIn">
      {avatarImg?.trim() ? (
        <div className="relative w-6 h-6 flex-shrink-0">
          <img
            src={avatarImg.trim()}
            alt={partnerName}
            className="w-6 h-6 rounded-full object-cover border"
            style={{ borderColor: auraColor }}
          />
          <span
            className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full animate-ping"
            style={{ backgroundColor: auraColor }}
          />
        </div>
      ) : (
        <Sparkles className="w-3.5 h-3.5 text-[#00f0ff] animate-spin" />
      )}

      <div className="flex items-center gap-1.5 min-w-0">
        <span className="text-xs text-[#c6c6cc] font-['Inter'] truncate">
          <strong className="text-white font-['Montserrat'] font-semibold">{partnerName}</strong> yazıyor
        </span>

        {/* 3 Bouncing Dots */}
        <div className="flex items-center gap-1 pl-1">
          <span
            className="w-1.5 h-1.5 rounded-full animate-[bounce_1s_infinite_100ms]"
            style={{ backgroundColor: auraColor }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full animate-[bounce_1s_infinite_250ms]"
            style={{ backgroundColor: auraColor }}
          />
          <span
            className="w-1.5 h-1.5 rounded-full animate-[bounce_1s_infinite_400ms]"
            style={{ backgroundColor: auraColor }}
          />
        </div>
      </div>
    </div>
  );
};
