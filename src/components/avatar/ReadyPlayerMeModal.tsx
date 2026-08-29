import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles, Check, Download, RefreshCw, ExternalLink, ShieldCheck } from 'lucide-react';

interface ReadyPlayerMeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAvatarExported: (glbUrl: string) => void;
  currentGlbUrl?: string;
}

const PRESET_GLB_MODELS = [
  {
    id: 'cyber_nyx',
    name: 'Netrunner Nyx (3D GLB)',
    description: 'Holografik saç telleri ve optik sibernetik göz implantı.',
    glbUrl: 'https://models.readyplayer.me/64b58e72c8466bdfbc13f982.glb',
    previewImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrGmXV3cYMGEM-oDcF4ifiZgRlWgbHTnz_IHGUtbPdYwpQuarDsdii0pC35-o0xBooBTgUA70vOQIe-6mYneG8cM6xYhNNJ_Nfec2W-fc3uinVNXkyv0sfW7AVBDs_YGC38kmD64E0UJ6Rti7IGMfgiYsx_m5kI6Kvgcz2_KLoal2OrSBRMj3mzSdKxvYMyjXtErLtPohbegx-WPWU72hBrtNN9acfWjKeKr-ILBZjg3EaN6a2M2M',
    tag: 'Netrunner',
  },
  {
    id: 'cyber_mage',
    name: 'Siber Büyücü (Mage GLB)',
    description: 'Mor lüminesans aura zırhı ve kuantum odaklayıcı pelerin.',
    glbUrl: 'https://models.readyplayer.me/64b58e99c8466bdfbc13f99a.glb',
    previewImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcXnTu3tsT9sLdOJ-GlpiNpKNmQOOVcvba2EBHp5HfqwMdTSZAvVFXt2l_7dUlNl7EBdC5X95XcndUWDR-HxhxkTFZUBrogboFeCoBBgCcaHZpkpFLQAMZzXM_yWHwVMCmYOuDAULtmHO_MSjHDx106IVsIIV6H8P35348E8qvglq7VIpda758lpeKCZjsjnrehOSgrgT-hQ16X56cJxflCLh3LYbRmhavy-OvpYj6aUaXSrdr2nA',
    tag: 'Mage',
  },
  {
    id: 'magma_pilot',
    name: 'Nova Pilot (3D GLB)',
    description: 'Ateş ceketi ve taktiksel uçuş kaskı entegrasyonu.',
    glbUrl: 'https://models.readyplayer.me/64b58ebac8466bdfbc13f9b2.glb',
    previewImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2rAAzQ6gZpyl9Coi7R_SGLpSUQxjH9oWcoksA2WkKJNU0N5T4Qbpgm-dnboMcgabeO2NnR9fHhqnJbBvNgEmGSxE7f34GTwisF-GGjnPSsZpRdbWsXCGTfiRsehmp8DIuY0HcKIv-QRwKkfU-bNEIjkfEFzwXTeSFkTUNBCqTPcr7bCzgzf0DNbTdu_gBaWcYkoyVbXbnxR6aweLUDtB3mJLpU8fK2sUALDD87NNdSqRCsI-TZpg',
    tag: 'Pilot',
  },
  {
    id: 'samurai_drifter',
    name: 'Street Drifter (3D GLB)',
    description: 'Siyah mat gizlilik zırhı ve lazer katanası aksesuarlı.',
    glbUrl: 'https://models.readyplayer.me/64b58ed3c8466bdfbc13f9ca.glb',
    previewImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ0qFBF2AdG9SU80e1Sfa-t8gv6QUEbW-lyfbkqlaebK9rPWqiiKguA_Hah2XjBu6d7XUPAuD9U_CaYX81EYjEnvNOx18UaB25KYZ3vpjdEqDhhkIrTf8lNpitATJBW3lwkR-i47WQyFOsqAVJxx-ONxPQEa6AFaKriRDPJpYQHyOMjJM5AyvC-KU4xPuDVfmezRXghQfk3XEwHJ6Oibu3w0qB2JtEai0E824mG6-AYRHkHos-3Us',
    tag: 'Samurai',
  },
];

export const ReadyPlayerMeModal: React.FC<ReadyPlayerMeModalProps> = ({
  isOpen,
  onClose,
  onAvatarExported,
  currentGlbUrl,
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'rpm_creator'>('presets');
  const [selectedGlb, setSelectedGlb] = useState<string>(currentGlbUrl || PRESET_GLB_MODELS[0].glbUrl);
  const [isExporting, setIsExporting] = useState(false);
  const [customGlbInput, setCustomGlbInput] = useState('');
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Listen to Ready Player Me iframe PostMessage events
    const handleMessage = (event: MessageEvent) => {
      try {
        const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
        
        // Ready Player Me export event format
        if (data.source === 'readyplayerme' || event.origin.includes('readyplayer.me')) {
          if (data.eventName === 'v1.avatar.exported' && data.data?.url) {
            const glbUrl = data.data.url;
            setSelectedGlb(glbUrl);
            setIsExporting(false);
            onAvatarExported(glbUrl);
            onClose();
          }
        }
      } catch (err) {
        // Not a JSON message, ignore
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onAvatarExported, onClose]);

  if (!isOpen) return null;

  const handleSaveSelected = (glb: string) => {
    setIsExporting(true);
    setTimeout(() => {
      onAvatarExported(glb);
      setIsExporting(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#131314] border border-[#d0bcff]/40 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(87,27,193,0.5)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1c1230]/70">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#571bc1]/40 border border-[#d0bcff]/30 text-[#d0bcff]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white font-['Montserrat']">
                3D Avatar & Ready Player Me Motoru
              </h2>
              <p className="text-xs text-white/60 font-['JetBrains_Mono']">
                3D GLB modelini aktar • Firebase users/{'{uid}'}/avatar_url
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-white/10 bg-black/40 px-6 pt-3 gap-2">
          <button
            onClick={() => setActiveTab('presets')}
            className={`pb-3 px-4 text-xs font-['Montserrat'] font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'presets'
                ? 'border-[#00f0ff] text-[#00f0ff]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Siber Arketip GLB Modelleri
          </button>
          <button
            onClick={() => setActiveTab('rpm_creator')}
            className={`pb-3 px-4 text-xs font-['Montserrat'] font-bold border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'rpm_creator'
                ? 'border-[#caff33] text-[#caff33]'
                : 'border-transparent text-white/50 hover:text-white'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Ready Player Me Studio (Iframe)
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'presets' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PRESET_GLB_MODELS.map((model) => {
                  const isSelected = selectedGlb === model.glbUrl;
                  return (
                    <div
                      key={model.id}
                      onClick={() => setSelectedGlb(model.glbUrl)}
                      className={`relative p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 ${
                        isSelected
                          ? 'bg-[#571bc1]/30 border-[#00f0ff] shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <img
                        src={model.previewImg}
                        alt={model.name}
                        className="w-20 h-20 rounded-xl object-cover border border-white/20 flex-shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-white font-['Montserrat']">
                              {model.name}
                            </h4>
                            <span className="text-[10px] font-['JetBrains_Mono'] px-2 py-0.5 rounded bg-[#00f0ff]/20 text-[#00f0ff]">
                              {model.tag}
                            </span>
                          </div>
                          <p className="text-xs text-white/60 line-clamp-2 mt-1">
                            {model.description}
                          </p>
                        </div>
                        <div className="text-[10px] text-[#d0bcff] font-['JetBrains_Mono'] truncate mt-2">
                          {model.glbUrl.split('/').pop()}
                        </div>
                      </div>
                      {isSelected && (
                        <div className="absolute top-2 right-2 p-1 rounded-full bg-[#00f0ff] text-black">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Custom GLB URL Input */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
                <label className="block text-xs font-['JetBrains_Mono'] text-[#d0bcff] mb-2 font-semibold">
                  ÖZEL 3D MODEL .GLB BAĞLANTISI (URL):
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://models.readyplayer.me/your-avatar.glb"
                    value={customGlbInput}
                    onChange={(e) => setCustomGlbInput(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white font-['JetBrains_Mono'] focus:outline-none focus:border-[#00f0ff]"
                  />
                  <button
                    onClick={() => {
                      if (customGlbInput.trim()) {
                        setSelectedGlb(customGlbInput.trim());
                      }
                    }}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all font-['Montserrat']"
                  >
                    Uygula
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full h-[450px] rounded-2xl overflow-hidden border border-white/15 relative bg-black">
              {/* Ready Player Me Iframe */}
              <iframe
                ref={iframeRef}
                title="Ready Player Me Avatar Studio"
                src="https://demo.readyplayer.me/avatar?frameApi=true&clearCache=true"
                className="w-full h-full border-none"
                allow="camera *; microphone *"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-[#1c1230]/70">
          <div className="flex items-center gap-2 text-xs text-white/60 font-['JetBrains_Mono']">
            <ShieldCheck className="w-4 h-4 text-[#39ff14]" />
            Firestore Senkronizasyonu Aktif
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white/70 hover:text-white hover:bg-white/10 transition-all font-['Montserrat']"
            >
              Vazgeç
            </button>
            <button
              id="save-3d-avatar-glb-btn"
              onClick={() => handleSaveSelected(selectedGlb)}
              disabled={isExporting}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#571bc1] to-[#00f0ff] hover:opacity-90 text-white font-bold text-xs font-['Montserrat'] shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center gap-2 transition-all active:scale-95 disabled:opacity-50"
            >
              {isExporting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Kaydediliyor...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  3D Modeli Kaydet & Kuşan
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
