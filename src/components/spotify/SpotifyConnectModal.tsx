import React, { useState } from 'react';
import { SpotifyLiveTrack } from '../../types';
import { spotifySyncService, SPOTIFY_PRESET_TRACKS } from '../../services/spotifySyncService';
import { X, Music, Check, Radio, Disc, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';

interface SpotifyConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SpotifyConnectModal: React.FC<SpotifyConnectModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTrack, setActiveTrack] = useState<SpotifyLiveTrack | null>(
    spotifySyncService.getTrack()
  );
  const [isConnected, setIsConnected] = useState<boolean>(
    spotifySyncService.getIsConnected()
  );
  const [isConnecting, setIsConnecting] = useState(false);

  if (!isOpen) return null;

  const handleConnect = async () => {
    setIsConnecting(true);
    await new Promise((r) => setTimeout(r, 800));
    const track = await spotifySyncService.connectSpotify();
    setActiveTrack(track);
    setIsConnected(true);
    setIsConnecting(false);
  };

  const handleDisconnect = () => {
    spotifySyncService.disconnectSpotify();
    setIsConnected(false);
    setActiveTrack(null);
  };

  const handleSelectPreset = (track: SpotifyLiveTrack) => {
    spotifySyncService.selectPresetTrack(track.id);
    setActiveTrack(track);
    setIsConnected(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-md bg-[#131314] border border-[#1DB954]/40 rounded-3xl p-6 shadow-[0_0_50px_rgba(29,185,84,0.25)] flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1DB954]/20 border border-[#1DB954]/50 flex items-center justify-center text-[#1DB954] shadow-[0_0_15px_rgba(29,185,84,0.3)]">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-['JetBrains_Mono'] text-[#1DB954] font-bold uppercase tracking-wider">
                OAUTH 2.0 CANLI ENTEGRASYON
              </span>
              <h2 className="text-base font-bold text-white font-['Montserrat']">
                Spotify Live Vibe Sync
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* OAuth Connection Card */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Disc className={`w-4 h-4 text-[#1DB954] ${isConnected ? 'animate-spin' : ''}`} />
              <span className="text-xs font-semibold text-white">
                {isConnected ? 'Spotify Hesabı Bağlı' : 'Spotify Hesabı Bağlı Değil'}
              </span>
            </div>
            <span
              className={`text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded-full font-bold ${
                isConnected
                  ? 'bg-[#1DB954]/20 text-[#1DB954] border border-[#1DB954]/40'
                  : 'bg-white/10 text-[#c6c6cc]'
              }`}
            >
              {isConnected ? 'CANLI SENKRON' : 'DEVRE DIŞI'}
            </span>
          </div>

          <p className="text-[11px] text-[#c6c6cc] leading-relaxed">
            Dinlediğin şarkının albüm kapağı, ritmi (BPM) ve ses dalgaları profilinde ve
            eşleşme kartında anlık olarak yansıtılır. Aura tonun şarkıya göre değişir.
          </p>

          <div className="flex items-center gap-2 pt-1">
            {isConnected ? (
              <button
                onClick={handleDisconnect}
                className="w-full py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-400 text-xs font-bold font-['Montserrat'] transition"
              >
                Bağlantıyı Kes
              </button>
            ) : (
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full py-2.5 rounded-xl bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-bold font-['Montserrat'] shadow-[0_0_20px_rgba(29,185,84,0.4)] flex items-center justify-center gap-2 transition"
              >
                {isConnecting ? (
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Radio className="w-4 h-4" /> Spotify ile Bağlan (OAuth 2.0)
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Preset / Live Vibe Playlist selector */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white font-['Montserrat'] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#1DB954]" />
              Vibe Şarkı Seç & Canlı Simüle Et
            </span>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#c6c6cc]">
              {SPOTIFY_PRESET_TRACKS.length} Parça Hazır
            </span>
          </div>

          <div className="space-y-2">
            {SPOTIFY_PRESET_TRACKS.map((track) => {
              const isSelected = activeTrack?.id === track.id && isConnected;
              return (
                <div
                  key={track.id}
                  onClick={() => handleSelectPreset(track)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#1DB954]/15 border-[#1DB954] shadow-[0_0_15px_rgba(29,185,84,0.2)]'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={track.albumArtUrl}
                      alt={track.album}
                      className="w-10 h-10 rounded-xl object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white font-['Montserrat']">
                        {track.name}
                      </h4>
                      <span className="text-[10px] text-[#c6c6cc] block font-['Inter']">
                        {track.artist} • <span className="text-[#1DB954]">{track.genre}</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-['JetBrains_Mono'] text-white/60 bg-black/40 px-2 py-0.5 rounded border border-white/10">
                      {track.bpm} BPM
                    </span>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-[#1DB954] text-black flex items-center justify-center shadow-[0_0_10px_#1DB954]">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Privacy Note */}
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center gap-2.5 text-[10px] text-[#c6c6cc]">
          <ShieldCheck className="w-4 h-4 text-[#1DB954] flex-shrink-0" />
          <span>
            Spotify OAuth sadece anlık çalan şarkı ismini okur (read-only), müzik kütüphanene
            veya şifrene asla erişmez.
          </span>
        </div>
      </div>
    </div>
  );
};
