import React from 'react';
import { SpotifyLiveTrack } from '../../types';
import { spotifySyncService } from '../../services/spotifySyncService';
import { Play, Pause, Music, Disc, Sparkles, Radio } from 'lucide-react';

interface SpotifyLiveWidgetProps {
  track: SpotifyLiveTrack | null;
  isConnected: boolean;
  onOpenConnectModal?: () => void;
  compact?: boolean;
}

export const SpotifyLiveWidget: React.FC<SpotifyLiveWidgetProps> = ({
  track,
  isConnected,
  onOpenConnectModal,
  compact = false,
}) => {
  if (!isConnected || !track) {
    return (
      <div
        onClick={onOpenConnectModal}
        className="p-3.5 rounded-2xl bg-[#1b1b1c]/80 border border-white/10 hover:border-[#1DB954]/50 cursor-pointer transition-all flex items-center justify-between group"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1DB954]/10 border border-[#1DB954]/30 flex items-center justify-center text-[#1DB954] group-hover:scale-105 transition-transform">
            <Music className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#1DB954] font-bold uppercase tracking-wider">
                SPOTIFY LIVE VIBE
              </span>
            </div>
            <h4 className="text-xs font-semibold text-white group-hover:text-[#1DB954] transition-colors">
              Spotify Hesabını Bağla
            </h4>
          </div>
        </div>

        <span className="text-[10px] font-['JetBrains_Mono'] px-2.5 py-1 rounded-lg bg-[#1DB954]/20 text-[#1DB954] border border-[#1DB954]/40 font-bold">
          Bağla +
        </span>
      </div>
    );
  }

  const progressPercent = Math.min(100, (track.progressMs / track.durationMs) * 100);

  if (compact) {
    return (
      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#1DB954]/40 text-xs text-white shadow-[0_0_15px_rgba(29,185,84,0.25)]">
        <div className="relative w-4 h-4 flex items-center justify-center">
          <Disc className={`w-4 h-4 text-[#1DB954] ${track.isPlaying ? 'animate-spin' : ''}`} />
        </div>
        <div className="flex items-center gap-1.5 min-w-0 max-w-[140px] sm:max-w-[180px]">
          <span className="text-[10px] font-['Montserrat'] font-bold text-[#1DB954] truncate">
            {track.name}
          </span>
          <span className="text-[9px] text-[#c6c6cc] truncate">
            • {track.artist}
          </span>
        </div>
        {/* Animated Equalizer Wave Bars */}
        <div className="flex items-end gap-0.5 h-3">
          <span className="w-0.5 bg-[#1DB954] rounded-full animate-[bounce_0.8s_infinite] h-2"></span>
          <span className="w-0.5 bg-[#1DB954] rounded-full animate-[bounce_0.6s_infinite_0.2s] h-3"></span>
          <span className="w-0.5 bg-[#1DB954] rounded-full animate-[bounce_0.9s_infinite_0.4s] h-1.5"></span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`p-4 rounded-3xl bg-gradient-to-r ${track.moodAura.vibeGradient} border border-white/10 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#1DB954] animate-ping" />
          <span className="text-[10px] font-['JetBrains_Mono'] text-[#1DB954] font-bold uppercase tracking-wider flex items-center gap-1">
            <Radio className="w-3 h-3 text-[#1DB954]" /> CANLI SPOTIFY VIBE
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[9px] font-['JetBrains_Mono'] font-bold text-white/80 bg-black/40 px-2 py-0.5 rounded-full border border-white/10">
            {track.bpm} BPM • {track.genre}
          </span>
          {onOpenConnectModal && (
            <button
              onClick={onOpenConnectModal}
              className="text-[10px] text-[#1DB954] hover:underline font-['JetBrains_Mono']"
            >
              Değiştir
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3.5">
        {/* Album Artwork with Rotating Spin Glow */}
        <div className="relative group">
          <img
            src={track.albumArtUrl}
            alt={track.album}
            className={`w-14 h-14 rounded-2xl object-cover border border-white/20 shadow-lg ${
              track.isPlaying ? 'shadow-[0_0_20px_rgba(29,185,84,0.4)]' : ''
            }`}
          />
          <button
            onClick={() => spotifySyncService.togglePlayback()}
            className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-black/70 border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
          >
            {track.isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
          </button>
        </div>

        {/* Track Title & Artist */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5">
            <h4 className="text-xs font-bold text-white truncate font-['Montserrat']">
              {track.name}
            </h4>
            <Sparkles className="w-3 h-3 text-[#1DB954] flex-shrink-0" />
          </div>
          <p className="text-[11px] text-[#c6c6cc] truncate font-['Inter'] mt-0.5">
            {track.artist} — <span className="opacity-75">{track.album}</span>
          </p>

          {/* Progress Bar & Live Equalizer */}
          <div className="mt-2.5 flex items-center gap-2">
            <span className="text-[9px] font-['JetBrains_Mono'] text-[#c6c6cc]">
              {spotifySyncService.formatDuration(track.progressMs)}
            </span>
            <div className="flex-1 h-1.5 bg-black/40 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#1DB954] to-[#00f0ff] rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-[9px] font-['JetBrains_Mono'] text-[#c6c6cc]">
              {spotifySyncService.formatDuration(track.durationMs)}
            </span>

            {/* Equalizer bars */}
            <div className="flex items-end gap-0.5 h-3 pl-1">
              <span className={`w-0.5 bg-[#1DB954] rounded-full ${track.isPlaying ? 'animate-[bounce_0.7s_infinite] h-3' : 'h-1'}`}></span>
              <span className={`w-0.5 bg-[#1DB954] rounded-full ${track.isPlaying ? 'animate-[bounce_0.5s_infinite_0.2s] h-2.5' : 'h-1'}`}></span>
              <span className={`w-0.5 bg-[#1DB954] rounded-full ${track.isPlaying ? 'animate-[bounce_0.9s_infinite_0.4s] h-3.5' : 'h-1'}`}></span>
            </div>
          </div>
        </div>
      </div>

      {/* Mood Aura indicator banner */}
      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px]">
        <span className="text-[#c6c6cc] font-['Inter']">
          Aura Senkronizasyonu:
        </span>
        <span className="font-['JetBrains_Mono'] font-bold text-white flex items-center gap-1">
          <span
            className="w-2 h-2 rounded-full inline-block"
            style={{ backgroundColor: track.moodAura.primaryColor }}
          />
          {track.moodAura.vibeName}
        </span>
      </div>
    </div>
  );
};
