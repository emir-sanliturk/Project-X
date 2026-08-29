import React, { useEffect, useState } from 'react';
import { SponsoredAdItem } from '../../types';
import { adEngineService } from '../../services/adEngineService';
import { ExternalLink, Sparkles, Tag, Check, ArrowRight, Eye } from 'lucide-react';

interface AdCardProps {
  ad: SponsoredAdItem;
  placement?: 'feed_stream' | 'discover_swipe' | 'party_banner';
  userUid?: string;
}

export const AdCard: React.FC<AdCardProps> = ({
  ad,
  placement = 'feed_stream',
  userUid,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [hasTrackedImpression, setHasTrackedImpression] = useState(false);

  useEffect(() => {
    if (!hasTrackedImpression) {
      adEngineService.trackImpression(ad.id, placement, userUid);
      setHasTrackedImpression(true);
    }
  }, [ad.id, hasTrackedImpression, placement, userUid]);

  const handleCtaClick = () => {
    adEngineService.trackClick(ad.id, placement, userUid);
    if (ad.discountCode) {
      navigator.clipboard?.writeText(ad.discountCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 3000);
    }
  };

  return (
    <div
      className="relative w-full rounded-3xl overflow-hidden border transition-all duration-300 group font-['Inter']"
      style={{
        borderColor: `${ad.glowColor}50`,
        backgroundColor: '#131314',
        boxShadow: `0 0 35px ${ad.glowColor}15`,
      }}
    >
      {/* Top Banner Tag */}
      <div className="relative h-48 sm:h-56 w-full overflow-hidden">
        <img
          src={ad.imageUrl}
          alt={ad.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131314] via-[#131314]/40 to-transparent" />

        {/* Sponsor & Category Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span
            className="px-2.5 py-1 rounded-full text-[10px] font-['JetBrains_Mono'] font-bold uppercase tracking-wider backdrop-blur-md border shadow-lg"
            style={{
              backgroundColor: `${ad.glowColor}25`,
              borderColor: `${ad.glowColor}80`,
              color: ad.glowColor,
            }}
          >
            {ad.badge}
          </span>
          <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] text-[#c6c6cc] border border-white/10 font-mono">
            {ad.sponsorName}
          </span>
        </div>

        {ad.discountCode && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#caff33]/50 text-[#caff33] text-[10px] font-['JetBrains_Mono'] font-bold shadow-[0_0_15px_rgba(202,255,51,0.3)]">
            <Tag className="w-3 h-3" />
            <span>KOD: {ad.discountCode}</span>
          </div>
        )}
      </div>

      {/* Content Body */}
      <div className="p-5 flex flex-col gap-3 -mt-6 relative z-10">
        <div>
          <h3 className="text-base font-bold text-white font-['Montserrat'] leading-snug">
            {ad.headline}
          </h3>
          <p className="text-xs text-[#c6c6cc] mt-1 leading-relaxed">
            {ad.description}
          </p>
        </div>

        {/* Action Button & Disclaimer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-white/5">
          <div className="flex items-center gap-1.5 text-[10px] text-[#c6c6cc]/70 font-['JetBrains_Mono'] w-full sm:w-auto">
            <Sparkles className="w-3 h-3 text-[#ffd700]" />
            <span>Aether Cyberpunk Billboard Ağı</span>
          </div>

          <button
            onClick={handleCtaClick}
            className="w-full sm:w-auto px-5 py-2.5 rounded-2xl font-['Montserrat'] text-xs font-bold text-black transition-all duration-300 flex items-center justify-center gap-2 hover:opacity-95 shadow-lg"
            style={{
              backgroundColor: ad.glowColor,
              boxShadow: `0 0 20px ${ad.glowColor}50`,
            }}
          >
            {copiedCode ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                Kupon Kopyalandı!
              </>
            ) : (
              <>
                <span>{ad.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
