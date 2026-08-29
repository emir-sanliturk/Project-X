import React, { useState } from 'react';
import { nativeBridge } from '../../services/nativeBridge';
import { fcmService } from '../../services/fcmService';
import {
  Smartphone,
  Terminal,
  Vibrate,
  Camera,
  Bell,
  Copy,
  Check,
  ArrowLeft,
  FileCode,
  Shield,
  Layers,
  Sparkles,
} from 'lucide-react';

interface DevPanelProps {
  onBack: () => void;
}

export const DevPanelView: React.FC<DevPanelProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'commands' | 'hardware-test' | 'manifests'>('commands');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [testPhotoUrl, setTestPhotoUrl] = useState<string | null>(null);
  const [hapticStatus, setHapticStatus] = useState<string | null>(null);

  const platformInfo = nativeBridge.getPlatformInfo();

  const handleCopy = async (text: string, id: string) => {
    await nativeBridge.copyToClipboard(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleTriggerHaptic = (type: 'light' | 'medium' | 'heavy' | 'super' | 'success') => {
    nativeBridge.triggerHaptic(type);
    setHapticStatus(`Haptic Titreşim Tetiklendi: ${type.toUpperCase()}`);
    setTimeout(() => setHapticStatus(null), 1800);
  };

  const handleTestCamera = async () => {
    const photo = await nativeBridge.captureOrPickPhoto();
    if (photo) {
      setTestPhotoUrl(photo);
      nativeBridge.triggerHaptic('success');
    }
  };

  const handleTestPush = (type: 'match' | 'message' | 'gift') => {
    fcmService.simulateNotification(type);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 font-['Inter']">
      <div className="bg-[#18181b] border border-cyan-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[90px] pointer-events-none" />

        {/* Header with Back Button */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition"
              title="Geri Dön"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-cyan-400" />
                <h2 className="text-lg font-bold text-white tracking-wide">
                  Geliştirici & Donanım Test Paneli (/dev-panel)
                </h2>
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Capacitor CLI komutları, platform manifestleri ve donanım simülasyonları
              </p>
            </div>
          </div>

          <div className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-[11px] font-mono text-cyan-400">
            {platformInfo.isNative ? `${platformInfo.platform.toUpperCase()} NATIVE` : 'WEB DEV MODE'}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-black/40 p-1.5 rounded-2xl border border-white/10">
          <button
            onClick={() => setActiveTab('commands')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition ${
              activeTab === 'commands'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Terminal className="w-4 h-4" />
            <span>CLI & Derleme Adımları</span>
          </button>

          <button
            onClick={() => setActiveTab('hardware-test')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition ${
              activeTab === 'hardware-test'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Donanım & Push Testi</span>
          </button>

          <button
            onClick={() => setActiveTab('manifests')}
            className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition ${
              activeTab === 'manifests'
                ? 'bg-cyan-500 text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>Manifest & İzinler</span>
          </button>
        </div>

        {/* TAB 1: CLI & BUILD STEPS */}
        {activeTab === 'commands' && (
          <div className="space-y-4">
            <div className="p-4 bg-black/50 border border-white/10 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-cyan-400 font-mono">1. Production Build & Sync</span>
                <button
                  onClick={() => handleCopy('npm run build && npx cap sync', 'cmd1')}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                >
                  {copiedCode === 'cmd1' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode === 'cmd1' ? 'Kopyalandı' : 'Kopyala'}</span>
                </button>
              </div>
              <pre className="text-xs font-mono bg-[#0d1117] text-gray-300 p-3 rounded-xl overflow-x-auto">
                npm run build && npx cap sync
              </pre>
            </div>

            <div className="p-4 bg-black/50 border border-white/10 rounded-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-purple-400 font-mono">2. Android Studio / Xcode Açma</span>
                <button
                  onClick={() => handleCopy('npx cap open android\nnpx cap open ios', 'cmd2')}
                  className="text-xs text-gray-400 hover:text-white flex items-center gap-1"
                >
                  {copiedCode === 'cmd2' ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode === 'cmd2' ? 'Kopyalandı' : 'Kopyala'}</span>
                </button>
              </div>
              <pre className="text-xs font-mono bg-[#0d1117] text-gray-300 p-3 rounded-xl overflow-x-auto">
                {`# Android için:\nnpx cap open android\n\n# iOS için:\nnpx cap open ios`}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 2: HARDWARE & PUSH TEST */}
        {activeTab === 'hardware-test' && (
          <div className="space-y-4">
            <div className="p-4 bg-black/50 border border-white/10 rounded-2xl">
              <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-2">
                <Vibrate className="w-4 h-4 text-purple-400" />
                <span>Haptic Titreşim Testleri</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  onClick={() => handleTriggerHaptic('light')}
                  className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-300 font-medium transition"
                >
                  Light Tap
                </button>
                <button
                  onClick={() => handleTriggerHaptic('medium')}
                  className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-300 font-medium transition"
                >
                  Medium Impact
                </button>
                <button
                  onClick={() => handleTriggerHaptic('heavy')}
                  className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-300 font-medium transition"
                >
                  Heavy Vibe
                </button>
                <button
                  onClick={() => handleTriggerHaptic('success')}
                  className="py-2.5 px-3 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 rounded-xl text-xs text-cyan-300 font-medium transition"
                >
                  Success Burst
                </button>
              </div>
              {hapticStatus && (
                <p className="mt-2 text-xs text-cyan-400 font-mono animate-fadeIn">{hapticStatus}</p>
              )}
            </div>

            <div className="p-4 bg-black/50 border border-white/10 rounded-2xl">
              <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-2">
                <Bell className="w-4 h-4 text-cyan-400" />
                <span>FCM Push Bildirim Simülasyonu</span>
              </h4>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleTestPush('match')}
                  className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-300 transition"
                >
                  🔥 Yeni Eşleşme
                </button>
                <button
                  onClick={() => handleTestPush('message')}
                  className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-300 transition"
                >
                  💬 Yeni Mesaj
                </button>
                <button
                  onClick={() => handleTestPush('gift')}
                  className="py-2.5 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-300 transition"
                >
                  💎 50 Jeton Hediyesi
                </button>
              </div>
            </div>

            <div className="p-4 bg-black/50 border border-white/10 rounded-2xl">
              <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-2">
                <Camera className="w-4 h-4 text-pink-400" />
                <span>Kamera & Galeri Erişimi</span>
              </h4>
              <button
                onClick={handleTestCamera}
                className="py-2.5 px-4 bg-pink-500/20 hover:bg-pink-500/30 border border-pink-500/40 text-pink-300 rounded-xl text-xs font-semibold transition"
              >
                Fotoğraf Çek / Galeriden Seç
              </button>
              {testPhotoUrl && (
                <div className="mt-3">
                  <img src={testPhotoUrl} alt="Preview" className="w-24 h-24 rounded-xl object-cover border border-white/20" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: MANIFESTS */}
        {activeTab === 'manifests' && (
          <div className="space-y-4">
            <div className="p-4 bg-black/50 border border-white/10 rounded-2xl">
              <span className="text-xs font-bold text-cyan-400 font-mono mb-2 block">capacitor.config.json</span>
              <pre className="text-xs font-mono bg-[#0d1117] text-gray-300 p-3 rounded-xl overflow-x-auto">
{`{
  "appId": "com.projectx.app",
  "appName": "Project X",
  "webDir": "dist",
  "bundledWebRuntime": false,
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 3000,
      "backgroundColor": "#030712",
      "showSpinner": true,
      "spinnerColor": "#06b6d4"
    },
    "PushNotifications": {
      "presentationOptions": ["badge", "sound", "alert"]
    }
  }
}`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
