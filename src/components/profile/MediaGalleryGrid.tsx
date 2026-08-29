import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, Maximize2, X, Sparkles, Upload } from 'lucide-react';

interface MediaGalleryGridProps {
  galleryUrls: string[];
  onAddPhoto: (url: string) => void;
  onRemovePhoto: (url: string) => void;
}

const GALLERY_PRESETS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB3aTsJEnVLwZt2xh89QT3eZdsLPHwQ8BwCx8jGwvvDdr9L10-Tu1ErVn-D7FBoQqpdLPdJviF2L5-SJYr1DlxGErywxP41nC2CVdTbHduSh51OQdKzUwNG65XPE29S7FoV49DgyP1wv-Ath_vFnN4vUpKlwjU3mrnFZZ1qZ_ykKHNsAA2EiZXvtgGy4x6x2aBOUpdEgu1NFJlw5X9ITGR1j4WqbgwDUNAnHIVPL-KivwqTVIz5ttk',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCDLtvd3ONAK4ukLOFuMr6cFioiCtuLwDHjUyvsV60d4PRsYrLu8Uf45j23gKAdsW6xq7kewkF_wOUteMkOPHTHiwfccYQxYXNYx7qe_-f4wBnhJjiXWrqHp6qI6zVVQ_R1djUhrAM210W5dDFFGp13LiueYdveYAQT3uAk6poFwWqYse8-Ci1CRQ9_UhbF9MEevV5_1X5mc-UCRPgjv5XvLyQJNBP1JbAHo7BWyXw6sE9FqGNFFNQ',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAiwrltHqcS_kiTJsXFNZLZ5vZATDuEk1XfW_3ftfleKQ5a6C6D34aGeyWGU9xctXunFW8aq2hbTSBz_O2Qa5qrxwM0YhL1y_1zQUYP0ZiYrzCX1kXidB6GkF2YH8X4qVRAhdFrn8UVUrqMQ0zonvPqV7ygTcI1fhNchPYLzevGP7_Ne2bWmj7qE4jinEUKjPyoqAO18II8zqQm_MavB-tEcoyN92umzOAb4NCeR0gIU7qxcxS8KcE',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBf9kyQG3KsiEt6Lk5GkpDauRCz8FXBFSM6fdP_5ZwvklBrPuY6ragYDjzokwArGdLO66FT3rh1UDjbqzXI3ik6G8PO-RPpAhTZZx9qE2sRQU4oxTGQ_TJUdE59bHI5oyZGCd8PNDgQTpd0QYdoEMIy0H2WcKcN_GnpelpDZLntB_8OLvxepvCQcKyNcLf9Jc2TVRJOyobtesy_KFdtWyjU_nJudDIbZimGagZivorrlTgwcX5Ywk8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCnx5_JGNRnx2z4sk19cIqkkudXYigOoE10Mss3dZ0Pu0lkIPrciVA6zvy-BUKNfLZPAcXBKl5FeWWetM_uu622Oyv2z1C6IT22gdIEyCX-PJ7iFwYat0y2TZYKpAjj_EGcUe5GyyH-CYzz4LlBo9L46gcSb71z2xJEh_mcJ4WenJM4sVMgTp1GHe2ldjZHxfbra8wEapDOdQef84o4LEQYv8LmXUFUm2MkywzwB7w9Qtb26Cjghc8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBs0KnTx_wSuanZQZ8Ilo2KgL7ZFUDSsuxsa8oekpJ7wrfIo7icPV8wDzVLOZPvjVMfZu6Z55JMC7EUZVbaswmdqf3LvK3qWCCLRHJiuamVHBRw8ZINvnWxjCsPwe3AG6d0GYiCaxqZbxXmZivMV6RcvUW9dao0YM2MbuyNj-N1OWV3so0h4ICWuRPGqDT5yZWwZdsfba4JqUNQ5QA92QzEIk8gDq5-_6QdAYuxJ0b7dobPWkFBsEo',
];

export const MediaGalleryGrid: React.FC<MediaGalleryGridProps> = ({
  galleryUrls = [],
  onAddPhoto,
  onRemovePhoto,
}) => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onAddPhoto(reader.result);
          setIsAddModalOpen(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-[#1b1b1c]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-[#caff33]" />
          <h3 className="text-sm font-bold text-white font-['JetBrains_Mono']">
            Medya & Fotoğraf Galerisi
          </h3>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-[#d0bcff] hover:text-white transition"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Fotoğraf Ekle</span>
        </button>
      </div>

      <p className="text-xs text-[#c6c6cc] mb-4">
        Eşleştiğiniz kişilere ve topluluğa açık siberpunk görsel galeriniz
      </p>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {galleryUrls
          .filter((url): url is string => typeof url === 'string' && url.trim().length > 0)
          .map((url, idx) => (
            <div
              key={idx}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#131314] border border-white/10 hover:border-[#d0bcff]/50 transition duration-300 shadow-md"
            >
              <img
                src={url.trim()}
                alt={`Gallery ${idx}`}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2">
                <button
                  onClick={() => setSelectedPhoto(url)}
                  className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition cursor-pointer"
                  title="Büyüt"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onRemovePhoto(url)}
                  className="p-2 rounded-full bg-[#ff5e7e]/40 hover:bg-[#ff5e7e]/60 text-white transition cursor-pointer"
                  title="Sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

        {/* Empty Add Slot */}
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="aspect-square rounded-2xl border-2 border-dashed border-white/15 hover:border-[#d0bcff]/60 bg-white/[0.02] hover:bg-white/[0.05] flex flex-col items-center justify-center gap-1.5 text-white/50 hover:text-white transition"
        >
          <Plus className="w-6 h-6 text-[#d0bcff]" />
          <span className="text-[11px] font-['JetBrains_Mono']">Yeni Görsel</span>
        </button>
      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="relative max-w-xl max-h-[85vh] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center border border-white/20 transition"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedPhoto}
              alt="Expanded preview"
              className="w-full h-full object-contain max-h-[80vh]"
            />
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#1b1b1c] rounded-3xl border border-white/15 p-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h4 className="text-sm font-semibold text-white font-['JetBrains_Mono'] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#caff33]" />
                <span>Galeriye Fotoğraf Ekle</span>
              </h4>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-4">
              <label className="flex flex-col items-center justify-center gap-2 w-full py-6 rounded-2xl bg-white/5 border border-dashed border-white/20 hover:bg-white/10 cursor-pointer transition text-xs text-[#d0bcff]">
                <Upload className="w-6 h-6 text-[#d0bcff]" />
                <span className="font-semibold">Cihazdan Fotoğraf Seç</span>
                <span className="text-[10px] text-[#c6c6cc]">PNG, JPG, WEBP • Max 10MB</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>

              <div>
                <span className="text-xs font-semibold text-[#c6c6cc] mb-2 block">
                  Veya Siberpunk Hazır Görsellerinden Seç
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {GALLERY_PRESETS.map((presetUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        onAddPhoto(presetUrl);
                        setIsAddModalOpen(false);
                      }}
                      className="aspect-square rounded-xl overflow-hidden border border-white/10 hover:border-[#caff33] transition group"
                    >
                      <img
                        src={presetUrl}
                        alt={`Preset ${idx}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
