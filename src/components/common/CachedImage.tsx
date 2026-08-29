import React, { useState, useEffect } from 'react';
import { imageCacheService } from '../../services/imageCacheService';

/**
 * Reusable CachedImage component with skeleton glow and fallback
 */
export const CachedImage: React.FC<{
  src: string;
  alt?: string;
  className?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  onDoubleClick?: () => void;
}> = ({ src, alt = '', className = '', referrerPolicy = 'no-referrer', onDoubleClick }) => {
  const [loaded, setLoaded] = useState<boolean>(imageCacheService.has(src));
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (!src) return;
    if (imageCacheService.has(src)) {
      setLoaded(true);
      return;
    }
    let isMounted = true;
    const img = new Image();
    img.src = src;
    img.onload = () => {
      imageCacheService.set(src, src);
      if (isMounted) setLoaded(true);
    };
    img.onerror = () => {
      if (isMounted) setError(true);
    };
    return () => {
      isMounted = false;
    };
  }, [src]);

  const effectiveSrc = error
    ? 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80'
    : src || null;

  return (
    <div className={`relative overflow-hidden ${className}`} onDoubleClick={onDoubleClick}>
      {!loaded && !error && (
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/15 to-white/5 animate-pulse flex items-center justify-center">
          <span className="text-[9px] text-[#c6c6cc] font-['JetBrains_Mono']">Yükleniyor...</span>
        </div>
      )}
      {effectiveSrc && (
        <img
          src={effectiveSrc}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          referrerPolicy={referrerPolicy}
        />
      )}
    </div>
  );
};
