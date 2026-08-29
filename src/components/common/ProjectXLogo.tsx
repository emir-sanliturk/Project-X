import React from 'react';

interface ProjectXLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  subtitle?: string;
  className?: string;
}

export const ProjectXLogo: React.FC<ProjectXLogoProps> = ({
  size = 'md',
  showText = true,
  showSubtitle = true,
  subtitle = 'Bağlantıların ve Keşiflerin Sanal Evreni',
  className = '',
}) => {
  const iconSizeMap = {
    sm: 'w-8 h-8 rounded-xl',
    md: 'w-16 h-16 rounded-2xl',
    lg: 'w-24 h-24 rounded-3xl',
    xl: 'w-28 h-28 rounded-3xl',
  };

  const titleSizeMap = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl sm:text-4xl',
    xl: 'text-4xl sm:text-5xl',
  };

  const subtitleSizeMap = {
    sm: 'text-[10px]',
    md: 'text-xs',
    lg: 'text-xs sm:text-sm',
    xl: 'text-sm sm:text-base',
  };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Outer Neon Glow & Squircle Container */}
      <div
        className={`relative ${iconSizeMap[size]} p-[2.5px] bg-gradient-to-tr from-[#00f0ff] via-[#8b5cf6] via-[#ec4899] to-[#f59e0b] shadow-[0_0_35px_rgba(139,92,246,0.45)] transition-transform duration-300 hover:scale-105`}
      >
        <div className="w-full h-full bg-[#0d0f17] rounded-[inherit] flex items-center justify-center p-2.5 relative overflow-hidden shadow-inner">
          {/* Subtle Ambient Radial Light behind lens */}
          <div className="absolute inset-0 bg-radial from-[#8b5cf6]/30 via-transparent to-transparent pointer-events-none" />

          {/* Heart & Lens Aperture Vector Artwork */}
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full relative z-10 filter drop-shadow-[0_0_8px_rgba(236,72,153,0.6)]"
          >
            <defs>
              {/* Outer Heart Left Flame Gradient */}
              <linearGradient id="heartLeftGrad" x1="10%" y1="0%" x2="90%" y2="100%">
                <stop offset="0%" stopColor="#ff5e7e" />
                <stop offset="40%" stopColor="#ff8a00" />
                <stop offset="80%" stopColor="#e11d48" />
                <stop offset="100%" stopColor="#c026d3" />
              </linearGradient>

              {/* Outer Heart Right Bubble Gradient */}
              <linearGradient id="heartRightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d946ef" />
                <stop offset="35%" stopColor="#ec4899" />
                <stop offset="75%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>

              {/* Heart Bottom Wings Gradient */}
              <linearGradient id="heartBottomGrad" x1="0%" y1="50%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>

              {/* Lens Shutter Blade Gradient */}
              <linearGradient id="apertureGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>

              <linearGradient id="apertureGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>

              {/* Central Iris Gradient */}
              <radialGradient id="irisGrad" cx="45%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="35%" stopColor="#3b82f6" />
                <stop offset="70%" stopColor="#1e1b4b" />
                <stop offset="100%" stopColor="#09090b" />
              </radialGradient>

              {/* Neon Glow Outer Filter */}
              <filter id="neonAura" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background Chat Bubble / Heart Contour */}
            <g filter="url(#neonAura)">
              {/* Left Heart Lob & Chat Tail */}
              <path
                d="M 50 24 
                   C 38 10, 18 12, 14 26 
                   C 10 40, 18 56, 32 68 
                   C 26 73, 16 75, 14 77 
                   C 23 79, 36 76, 44 71 
                   L 50 82 
                   Z"
                fill="url(#heartLeftGrad)"
                opacity="0.95"
              />

              {/* Right Heart Lob & Chat Tail */}
              <path
                d="M 50 24 
                   C 62 10, 82 12, 86 26 
                   C 90 40, 82 56, 68 68 
                   C 74 73, 84 75, 86 77 
                   C 77 79, 64 76, 56 71 
                   L 50 82 
                   Z"
                fill="url(#heartRightGrad)"
                opacity="0.95"
              />
            </g>

            {/* Inner Dark Mask for Aperture Housing */}
            <circle cx="50" cy="46" r="23" fill="#0d0f17" stroke="url(#heartBottomGrad)" strokeWidth="2" />

            {/* Camera Shutter / Aperture Blades in Spiral Geometry */}
            <g stroke="#0d0f17" strokeWidth="1.5">
              {/* Blade 1 */}
              <path
                d="M 50 25 C 57 25, 66 33, 67 43 L 53 43 Z"
                fill="url(#apertureGrad1)"
              />
              {/* Blade 2 */}
              <path
                d="M 71 43 C 71 52, 65 61, 55 65 L 52 51 Z"
                fill="url(#apertureGrad2)"
              />
              {/* Blade 3 */}
              <path
                d="M 55 67 C 45 67, 35 61, 31 51 L 43 47 Z"
                fill="url(#heartLeftGrad)"
              />
              {/* Blade 4 */}
              <path
                d="M 29 49 C 29 39, 36 30, 46 26 L 47 40 Z"
                fill="url(#heartRightGrad)"
              />
            </g>

            {/* Central Glowing Camera Lens / Iris Eye */}
            <circle
              cx="50"
              cy="46"
              r="10"
              fill="url(#irisGrad)"
              stroke="#60a5fa"
              strokeWidth="1.2"
            />

            {/* Lens Pupil & Specular Highlights */}
            <circle cx="50" cy="46" r="5" fill="#020617" />
            <circle cx="47" cy="43" r="2.2" fill="#ffffff" opacity="0.9" />
            <circle cx="53" cy="48" r="1.2" fill="#93c5fd" opacity="0.7" />

            {/* Subtle Outer Neon Accent Rings */}
            <path
              d="M 22 28 C 24 18, 38 16, 48 24"
              stroke="#ffffff"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>
        </div>
      </div>

      {/* Brand Title & Subtitle */}
      {showText && (
        <div className="text-center mt-3.5">
          <h1
            className={`font-black tracking-wide font-['Montserrat'] bg-clip-text text-transparent bg-gradient-to-r from-[#00f0ff] via-[#818cf8] via-[#f472b6] to-[#fb923c] drop-shadow-[0_0_20px_rgba(0,240,255,0.4)] ${titleSizeMap[size]}`}
          >
            PROJECT X
          </h1>

          {showSubtitle && (
            <p
              className={`font-light text-[#cbd5e1] mt-1 tracking-wide font-['Inter'] drop-shadow-sm opacity-90 ${subtitleSizeMap[size]}`}
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
