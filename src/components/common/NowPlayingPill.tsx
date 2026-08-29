import React from 'react';
import { ambientAudio } from '../../services/audioSynthesizer';
import { Music, Pause, Play } from 'lucide-react';

interface NowPlayingPillProps {
  trackTitle?: string;
  className?: string;
}

export const NowPlayingPill: React.FC<NowPlayingPillProps> = ({ trackTitle, className = '' }) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTrack, setCurrentTrack] = React.useState(trackTitle || 'Synthwave Dreams');

  React.useEffect(() => {
    const unsub = ambientAudio.subscribe((playing, title) => {
      setIsPlaying(playing);
      setCurrentTrack(title);
    });
    return unsub;
  }, []);

  const handleToggle = () => {
    ambientAudio.togglePlay(trackTitle || currentTrack);
  };

  return (
    <div
      onClick={handleToggle}
      className={`glass-panel rounded-full px-3.5 py-1.5 flex items-center gap-2.5 cursor-pointer border border-white/10 hover:border-[#d0bcff]/40 transition-all group backdrop-blur-xl shadow-[0_0_15px_rgba(87,27,193,0.15)] select-none ${className}`}
      title={isPlaying ? 'Müziği Duraklat' : 'Müziği Başlat'}
    >
      {/* Animated waves or static note icon */}
      <div className="w-6 h-6 rounded-full bg-[#571bc1]/40 border border-[#d0bcff]/30 flex items-center justify-center text-[#d0bcff] relative overflow-hidden">
        {isPlaying ? (
          <div className="flex items-end gap-[2px] h-3">
            <span className="w-[2px] bg-[#caff33] rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-full"></span>
            <span className="w-[2px] bg-[#d0bcff] rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-2"></span>
            <span className="w-[2px] bg-[#caff33] rounded-full animate-[pulse_0.7s_ease-in-out_infinite] h-2.5"></span>
          </div>
        ) : (
          <Music className="w-3 h-3 text-[#d0bcff]" />
        )}
      </div>

      <div className="flex flex-col min-w-0 pr-1">
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] font-['JetBrains_Mono'] tracking-widest text-[#c6c6cc]/70 uppercase font-semibold">
            NOW PLAYING
          </span>
          {isPlaying && (
            <span className="w-1.5 h-1.5 rounded-full bg-[#caff33] animate-ping"></span>
          )}
        </div>
        <span className="text-xs font-['Inter'] font-medium text-white truncate max-w-[110px]">
          {currentTrack}
        </span>
      </div>

      <button className="w-5 h-5 rounded-full flex items-center justify-center text-[#c6c6cc] group-hover:text-[#d0bcff] transition-colors ml-auto">
        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
      </button>
    </div>
  );
};
