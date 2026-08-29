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
  X,
  FileCode,
  Shield,
  Layers,
  Sparkles,
} from 'lucide-react';

interface CapacitorBuildGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CapacitorBuildGuideModal: React.FC<CapacitorBuildGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'commands' | 'hardware-test' | 'manifests'>('commands');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [testPhotoUrl, setTestPhotoUrl] = useState<string | null>(null);
  const [hapticStatus, setHapticStatus] = useState<string | null>(null);

  if (!isOpen) return null;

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

  const buildCommands = `# 1. Capacitor Paketlerini Kur
npm install @capacitor/core @capacitor/cli @capacitor/camera @capacitor/haptics @capacitor/push-notifications

# 2. Capacitor Projesini Başlat
npx cap init "AETHER" "com.aether.social" --web-dir=dist

# 3. Android ve iOS Platformlarını Ekle
npx cap add android
npx cap add ios

# 4. Web Projesini Derle ve Native Paketlere Senkronize Et
npm run build
npx cap sync

# 5. Android Studio veya Xcode ile Projeyi Aç & .APK / .IPA Üret
npx cap open android
npx cap open ios`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-3xl bg-[#141318] border border-[#00f0ff]/30 rounded-3xl p-6 md:p-8 shadow-[0_0_60px_rgba(0,240,255,0.2),0_0_80px_rgba(87,27,193,0.3)] max-h-[90vh] overflow-y-auto scrollbar-none">
        {/* Glow Spheres */}
        <div className="absolute top-0 right-1/4 w-60 h-60 bg-[#00f0ff]/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-60 h-60 bg-[#571bc1]/25 rounded-full blur-[100px] pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#c6c6cc] hover:text-white transition z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Title */}
        <div className="flex flex-col items-center text-center gap-2 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#00f0ff] to-[#571bc1] p-0.5 shadow-[0_0_30px_rgba(0,240,255,0.3)] flex items-center justify-center">
            <div className="w-full h-full bg-[#131314] rounded-[14px] flex items-center justify-center">
              <Smartphone className="w-8 h-8 text-[#00f0ff]" />
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-wide flex items-center gap-2">
            <span>CAPACITOR MOBİL DÖNÜŞÜM MERKEZİ</span>
          </h2>
          <p className="text-xs md:text-sm text-[#c6c6cc] max-w-lg">
            AETHER Web projesini iOS (.IPA) ve Android (.APK / Google Play AAB) native uygulamalarına dönüştürme ve donanım test alanı.
          </p>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#00f0ff] bg-[#00f0ff]/10 border border-[#00f0ff]/30 px-3 py-1 rounded-full">
              Platform: {platformInfo.platform.toUpperCase()} ({platformInfo.isNative ? 'Native Capacitor' : 'Web View'})
            </span>
            <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33] bg-[#caff33]/10 border border-[#caff33]/30 px-3 py-1 rounded-full">
              App ID: com.aether.social
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="flex items-center bg-white/5 p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab('commands')}
              className={`px-4 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-bold transition flex items-center gap-1.5 ${
                activeTab === 'commands'
                  ? 'bg-gradient-to-r from-[#00f0ff] to-[#571bc1] text-white shadow-md'
                  : 'text-[#c6c6cc] hover:text-white'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>1. Terminal Komutları</span>
            </button>

            <button
              onClick={() => setActiveTab('hardware-test')}
              className={`px-4 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-bold transition flex items-center gap-1.5 ${
                activeTab === 'hardware-test'
                  ? 'bg-gradient-to-r from-[#571bc1] to-[#d0bcff] text-white shadow-md'
                  : 'text-[#c6c6cc] hover:text-white'
              }`}
            >
              <Vibrate className="w-3.5 h-3.5" />
              <span>2. Donanım & Titreşim Testi</span>
            </button>

            <button
              onClick={() => setActiveTab('manifests')}
              className={`px-4 py-2 rounded-xl text-xs font-['JetBrains_Mono'] font-bold transition flex items-center gap-1.5 ${
                activeTab === 'manifests'
                  ? 'bg-gradient-to-r from-[#caff33] to-[#00f0ff] text-black shadow-md'
                  : 'text-[#c6c6cc] hover:text-white'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>3. İzinler & Manifest</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Step-by-Step Terminal Commands */}
        {activeTab === 'commands' && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-black/70 border border-white/15 relative font-['JetBrains_Mono']">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <span className="text-xs text-[#00f0ff] font-bold flex items-center gap-2">
                  <Terminal className="w-4 h-4" />
                  <span>Native Build & Export CLI Adımları</span>
                </span>
                <button
                  onClick={() => handleCopy(buildCommands, 'build-cmds')}
                  className="flex items-center gap-1 text-[11px] text-[#d0bcff] hover:text-white bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 transition"
                >
                  {copiedCode === 'build-cmds' ? <Check className="w-3 h-3 text-[#caff33]" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCode === 'build-cmds' ? 'Kopyalandı!' : 'Komutları Kopyala'}</span>
                </button>
              </div>

              <pre className="text-[12px] text-[#e5e2e2] leading-relaxed overflow-x-auto whitespace-pre">
                {buildCommands}
              </pre>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left">
                <h4 className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#00f0ff]" />
                  <span>Android (.APK / Google Play AAB)</span>
                </h4>
                <p className="text-[11px] text-[#c6c6cc]">
                  <code className="text-[#00f0ff]">npx cap open android</code> komutu Android Studio'yu açar. <code className="text-[#caff33]">Build &gt; Build Bundle(s) / APK(s)</code> seçeneği ile doğrudan cihazınıza yüklenebilir APK oluşturun.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left">
                <h4 className="text-xs font-bold text-white mb-1 flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-[#d0bcff]" />
                  <span>iOS (.IPA / App Store TestFlight)</span>
                </h4>
                <p className="text-[11px] text-[#c6c6cc]">
                  <code className="text-[#d0bcff]">npx cap open ios</code> komutu Xcode'u açar. Apple Developer hesabınızla imzalanarak doğrudan iPhone cihazınıza veya TestFlight'a yüklenebilir.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Hardware & Sensor Tester */}
        {activeTab === 'hardware-test' && (
          <div className="space-y-4">
            {/* Haptics & Vibration Engine */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Vibrate className="w-4 h-4 text-[#caff33]" />
                  <span>Haptic Donanım Titreşimi (Capacitor Haptics Engine)</span>
                </h4>
                {hapticStatus && (
                  <span className="text-[10px] font-['JetBrains_Mono'] text-[#caff33] bg-[#caff33]/10 border border-[#caff33]/30 px-2 py-0.5 rounded-full animate-pulse">
                    {hapticStatus}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#c6c6cc] mb-4">
                Süper yıldız eşleşmelerinde, like kaydırmalarında ve satın alımlarda çalışan dokunsal geri bildirim motoru.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                <button
                  onClick={() => handleTriggerHaptic('light')}
                  className="py-2 px-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/15 text-xs font-['JetBrains_Mono'] text-white transition active:scale-95"
                >
                  Hafif (Like)
                </button>
                <button
                  onClick={() => handleTriggerHaptic('medium')}
                  className="py-2 px-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/15 text-xs font-['JetBrains_Mono'] text-[#00f0ff] transition active:scale-95"
                >
                  Orta (Kaydırma)
                </button>
                <button
                  onClick={() => handleTriggerHaptic('heavy')}
                  className="py-2 px-3 rounded-xl bg-black/40 hover:bg-white/10 border border-white/15 text-xs font-['JetBrains_Mono'] text-[#d0bcff] transition active:scale-95"
                >
                  Güçlü (Ödeme)
                </button>
                <button
                  onClick={() => handleTriggerHaptic('super')}
                  className="py-2 px-3 rounded-xl bg-gradient-to-r from-[#571bc1] to-[#d0bcff] text-white text-xs font-['JetBrains_Mono'] font-bold transition active:scale-95 shadow-sm"
                >
                  ⭐ Süper Like
                </button>
                <button
                  onClick={() => handleTriggerHaptic('success')}
                  className="py-2 px-3 rounded-xl bg-gradient-to-r from-[#caff33] to-[#00f0ff] text-black text-xs font-['JetBrains_Mono'] font-bold transition active:scale-95 shadow-sm col-span-2 sm:col-span-1"
                >
                  ✨ Eşleşme!
                </button>
              </div>
            </div>

            {/* Native Camera & Photo Picker */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left">
              <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                <Camera className="w-4 h-4 text-[#00f0ff]" />
                <span>Native Kamera & Fotoğraf Yükleyici (@capacitor/camera)</span>
              </h4>
              <p className="text-xs text-[#c6c6cc] mb-3">
                Cihazın yerleşik kamerasını veya fotoğraf galerisini tetikleyerek 3D avatar oluşturma ve sohbet görseli seçme.
              </p>

              <div className="flex items-center gap-4">
                <button
                  onClick={handleTestCamera}
                  className="py-2.5 px-4 rounded-xl bg-[#00f0ff]/20 hover:bg-[#00f0ff]/30 border border-[#00f0ff]/40 text-[#00f0ff] text-xs font-['JetBrains_Mono'] font-bold flex items-center gap-2 transition active:scale-95"
                >
                  <Camera className="w-4 h-4" />
                  <span>Kamerayı veya Galeriyi Aç</span>
                </button>

                {testPhotoUrl && (
                  <div className="flex items-center gap-2">
                    <img
                      src={testPhotoUrl}
                      alt="Captured"
                      className="w-10 h-10 rounded-xl object-cover border border-[#00f0ff]"
                    />
                    <span className="text-[11px] text-[#caff33] font-['JetBrains_Mono']">
                      Fotoğraf başarıyla yüklendi!
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Push Notifications Simulator */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left">
              <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-2">
                <Bell className="w-4 h-4 text-[#ffd700]" />
                <span>Canlı Anlık Bildirim Simülatörü (@capacitor/push-notifications)</span>
              </h4>
              <p className="text-xs text-[#c6c6cc] mb-3">
                Uygulama açıkken veya arka plandayken gelen eşleşme ve rol yapma mesajlarını canlı test edin.
              </p>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleTestPush('match')}
                  className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-['JetBrains_Mono'] text-[#caff33] flex items-center gap-1.5 transition"
                >
                  <span>✨ Eşleşme Bildirimi</span>
                </button>

                <button
                  onClick={() => handleTestPush('message')}
                  className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-['JetBrains_Mono'] text-[#00f0ff] flex items-center gap-1.5 transition"
                >
                  <span>💬 Rol Yapma Mesajı</span>
                </button>

                <button
                  onClick={() => handleTestPush('gift')}
                  className="py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-['JetBrains_Mono'] text-[#ffd700] flex items-center gap-1.5 transition"
                >
                  <span>🎁 Günlük Ödül Bildirimi</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Native Manifest & Permission Previews */}
        {activeTab === 'manifests' && (
          <div className="space-y-4 text-left">
            <div className="p-4 rounded-2xl bg-black/60 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#00f0ff] font-['JetBrains_Mono']">
                  android/app/src/main/AndroidManifest.xml
                </span>
                <span className="text-[10px] text-[#caff33] bg-[#caff33]/10 border border-[#caff33]/30 px-2 py-0.5 rounded-full">
                  Hazır & Yapılandırıldı
                </span>
              </div>
              <p className="text-xs text-[#c6c6cc] mb-2">
                Kamera, Mikrofon, Titreşim ve FCM Bildirim izinleri hazırlandı:
              </p>
              <pre className="text-[11px] font-['JetBrains_Mono'] text-[#e5e2e2] bg-black/40 p-2.5 rounded-xl overflow-x-auto">
{`<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
<uses-permission android:name="android.permission.VIBRATE" />
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />`}
              </pre>
            </div>

            <div className="p-4 rounded-2xl bg-black/60 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#d0bcff] font-['JetBrains_Mono']">
                  ios/App/App/Info.plist
                </span>
                <span className="text-[10px] text-[#caff33] bg-[#caff33]/10 border border-[#caff33]/30 px-2 py-0.5 rounded-full">
                  Hazır & Yapılandırıldı
                </span>
              </div>
              <p className="text-xs text-[#c6c6cc] mb-2">
                Apple App Store onayları için gerekli Privacy Descriptions eklendi:
              </p>
              <pre className="text-[11px] font-['JetBrains_Mono'] text-[#e5e2e2] bg-black/40 p-2.5 rounded-xl overflow-x-auto">
{`<key>NSCameraUsageDescription</key>
<string>AETHER, 3D avatarınızı oluşturmak için kameranıza erişim ister.</string>
<key>NSMicrophoneUsageDescription</key>
<string>AETHER, sesli hologram odaları için mikrofonunuza erişim ister.</string>`}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
