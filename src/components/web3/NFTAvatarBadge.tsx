import React from 'react';
import { NFTAvatarItem } from '../../types';
import { ShieldCheck, Sparkles, ExternalLink } from 'lucide-react';

interface NFTAvatarBadgeProps {
  nft?: NFTAvatarItem;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
}

export const NFTAvatarBadge: React.FC<NFTAvatarBadgeProps> = ({
  nft,
  size = 'md',
  showDetails = false,
}) => {
  if (!nft) return null;

  const sizeClasses = {
    sm: 'text-[9px] px-1.5 py-0.5',
    md: 'text-[10px] px-2 py-0.5',
    lg: 'text-xs px-2.5 py-1',
  };

  return (
    <div className="inline-flex items-center gap-1.5 font-['JetBrains_Mono']">
      <div
        className={`flex items-center gap-1 rounded-full bg-gradient-to-r from-[#ffd700]/20 via-[#ff00ea]/20 to-[#00f0ff]/20 border border-[#ffd700]/60 text-[#ffd700] shadow-[0_0_12px_rgba(255,215,0,0.35)] backdrop-blur-md ${sizeClasses[size]}`}
        title={`Doğrulanmış Web3 NFT: ${nft.name} (${nft.collectionName})`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ffd700] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ffd700]"></span>
        </span>
        <span className="font-bold tracking-wider">NFT VIP</span>
        <ShieldCheck className="w-3 h-3 text-[#00f0ff]" />
      </div>

      {showDetails && (
        <span className="text-[10px] text-[#c6c6cc] truncate max-w-[120px]">
          {nft.name}
        </span>
      )}
    </div>
  );
};
