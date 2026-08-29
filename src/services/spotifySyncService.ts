import { SpotifyLiveTrack } from '../types';

const SPOTIFY_STORAGE_KEY = 'aether_spotify_sync_state';

export const SPOTIFY_PRESET_TRACKS: SpotifyLiveTrack[] = [
  {
    id: 'track_1',
    name: 'Resonance (Cyberpunk Edit)',
    artist: 'HOME & Kavinsky',
    album: 'Odyssey Echoes',
    albumArtUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80',
    isPlaying: true,
    progressMs: 74000,
    durationMs: 212000,
    bpm: 128,
    genre: 'Synthwave / Retro',
    moodAura: {
      primaryColor: '#00f0ff',
      secondaryColor: '#d0bcff',
      vibeGradient: 'from-[#00f0ff]/30 via-[#571bc1]/20 to-[#131314]',
      vibeName: 'Neon Cyberpunk Dreams',
    },
  },
  {
    id: 'track_2',
    name: 'After Hours (Nightfall Mix)',
    artist: 'The Weeknd & Gesaffelstein',
    album: 'Midnight Odyssey',
    albumArtUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80',
    isPlaying: true,
    progressMs: 142000,
    durationMs: 240000,
    bpm: 120,
    genre: 'Dark Electro / R&B',
    moodAura: {
      primaryColor: '#ff5e7e',
      secondaryColor: '#571bc1',
      vibeGradient: 'from-[#ff5e7e]/30 via-[#571bc1]/30 to-[#131314]',
      vibeName: 'Midnight Crimson Vibe',
    },
  },
  {
    id: 'track_3',
    name: 'Solaris Orbit (Deep Pulse)',
    artist: 'Bicep & Jon Hopkins',
    album: 'Singularity Drift',
    albumArtUrl: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&q=80',
    isPlaying: true,
    progressMs: 98000,
    durationMs: 310000,
    bpm: 124,
    genre: 'Deep Melodic House',
    moodAura: {
      primaryColor: '#caff33',
      secondaryColor: '#00f0ff',
      vibeGradient: 'from-[#caff33]/25 via-[#00f0ff]/20 to-[#131314]',
      vibeName: 'Quantum Starlight Aura',
    },
  },
  {
    id: 'track_4',
    name: 'Angel of the Matrix',
    artist: 'Grimes & Anyma',
    album: 'Genesis IV',
    albumArtUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80',
    isPlaying: true,
    progressMs: 45000,
    durationMs: 198000,
    bpm: 130,
    genre: 'Hyperpop / Ethereal',
    moodAura: {
      primaryColor: '#ffd700',
      secondaryColor: '#ff5e7e',
      vibeGradient: 'from-[#ffd700]/25 via-[#ff5e7e]/25 to-[#131314]',
      vibeName: 'Ethereal Siren Frequency',
    },
  },
];

type SpotifySubscriber = (track: SpotifyLiveTrack | null, isConnected: boolean) => void;

class SpotifySyncService {
  private subscribers: Set<SpotifySubscriber> = new Set();
  private currentTrack: SpotifyLiveTrack | null = SPOTIFY_PRESET_TRACKS[0];
  private isConnected: boolean = true;
  private tickerInterval: number | null = null;

  constructor() {
    this.loadState();
    this.startProgressTicker();
  }

  private loadState() {
    try {
      const raw = localStorage.getItem(SPOTIFY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this.isConnected = parsed.isConnected ?? true;
        this.currentTrack = parsed.currentTrack || SPOTIFY_PRESET_TRACKS[0];
      }
    } catch {
      // fallback
    }
  }

  private saveState() {
    try {
      localStorage.setItem(
        SPOTIFY_STORAGE_KEY,
        JSON.stringify({
          isConnected: this.isConnected,
          currentTrack: this.currentTrack,
        })
      );
    } catch {
      // fallback
    }
  }

  private startProgressTicker() {
    if (typeof window === 'undefined') return;
    if (this.tickerInterval) clearInterval(this.tickerInterval);

    this.tickerInterval = window.setInterval(() => {
      if (this.isConnected && this.currentTrack && this.currentTrack.isPlaying) {
        let newProgress = this.currentTrack.progressMs + 1000;
        if (newProgress >= this.currentTrack.durationMs) {
          newProgress = 0; // loop
        }
        this.currentTrack = {
          ...this.currentTrack,
          progressMs: newProgress,
        };
        this.notifySubscribers();
      }
    }, 1000);
  }

  public getTrack(): SpotifyLiveTrack | null {
    return this.isConnected ? this.currentTrack : null;
  }

  public getIsConnected(): boolean {
    return this.isConnected;
  }

  public connectSpotify(customTrack?: SpotifyLiveTrack): Promise<SpotifyLiveTrack> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.isConnected = true;
        this.currentTrack = customTrack || SPOTIFY_PRESET_TRACKS[0];
        this.saveState();
        this.notifySubscribers();
        resolve(this.currentTrack);
      }, 600);
    });
  }

  public disconnectSpotify() {
    this.isConnected = false;
    this.saveState();
    this.notifySubscribers();
  }

  public togglePlayback() {
    if (this.currentTrack) {
      this.currentTrack = {
        ...this.currentTrack,
        isPlaying: !this.currentTrack.isPlaying,
      };
      this.saveState();
      this.notifySubscribers();
    }
  }

  public selectPresetTrack(trackId: string) {
    const found = SPOTIFY_PRESET_TRACKS.find((t) => t.id === trackId);
    if (found) {
      this.isConnected = true;
      this.currentTrack = { ...found, isPlaying: true, progressMs: 15000 };
      this.saveState();
      this.notifySubscribers();
    }
  }

  public subscribe(callback: SpotifySubscriber): () => void {
    this.subscribers.add(callback);
    callback(this.getTrack(), this.isConnected);

    return () => {
      this.subscribers.delete(callback);
    };
  }

  private notifySubscribers() {
    this.subscribers.forEach((cb) => {
      try {
        cb(this.getTrack(), this.isConnected);
      } catch {
        // ignore
      }
    });
  }

  public formatDuration(ms: number): string {
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
}

export const spotifySyncService = new SpotifySyncService();
