import React from 'react';
import { X, ShieldCheck, FileText, Bot } from 'lucide-react';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  tab?: 'kvkk' | 'eula' | 'ai';
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, tab = 'kvkk' }) => {
  const [activeTab, setActiveTab] = React.useState<'kvkk' | 'eula' | 'ai'>(tab);

  React.useEffect(() => {
    setActiveTab(tab);
  }, [tab]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#131314] border border-white/20 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(87,27,193,0.3)] flex flex-col max-h-[85vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[#c6c6cc] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#571bc1]/30 border border-[#d0bcff]/30 flex items-center justify-center text-[#d0bcff]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-['Montserrat'] text-white">Yasal Koşullar ve Güvenlik Protokolü</h2>
            <p className="text-xs text-[#c6c6cc] font-['Inter']">AETHER Dijital Evreni Kullanıcı Güvenceleri</p>
          </div>
        </div>

        {/* Tab selector */}
        <div className="flex gap-2 border-b border-white/10 pb-3 mb-4">
          <button
            onClick={() => setActiveTab('kvkk')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold font-['JetBrains_Mono'] transition-all ${
              activeTab === 'kvkk'
                ? 'bg-[#571bc1] text-[#e9ddff] shadow-[0_0_12px_rgba(208,188,255,0.4)]'
                : 'text-[#c6c6cc] hover:bg-white/5'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            KVKK & Biyometri
          </button>
          <button
            onClick={() => setActiveTab('eula')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold font-['JetBrains_Mono'] transition-all ${
              activeTab === 'eula'
                ? 'bg-[#571bc1] text-[#e9ddff] shadow-[0_0_12px_rgba(208,188,255,0.4)]'
                : 'text-[#c6c6cc] hover:bg-white/5'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            EULA & Topluluk
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold font-['JetBrains_Mono'] transition-all ${
              activeTab === 'ai'
                ? 'bg-[#571bc1] text-[#e9ddff] shadow-[0_0_12px_rgba(208,188,255,0.4)]'
                : 'text-[#c6c6cc] hover:bg-white/5'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            AI Moderasyon
          </button>
        </div>

        {/* Tab Content */}
        <div className="overflow-y-auto pr-2 space-y-4 text-sm text-[#c6c6cc] font-['Inter'] leading-relaxed">
          {activeTab === 'kvkk' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">1. Toplanan Veriler ve İşleme Amaçları</h3>
                <p className="text-xs text-[#c6c6cc]">
                  AETHER; hesap oluşturma, kimlik doğrulama ve platform güvenliği amacıyla e-posta adresinizi, seçtiğiniz kullanıcı adını, profil bilgilerinizi ve cihaz tanımlayıcılarını (IDFV, GAID, IP adresi ve bildirimler için FCM Push Token) işler.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm mb-1">2. Kamera ve Medya Erişimi (Biyometrik Veri Koruması)</h3>
                <p className="text-xs text-[#c6c6cc]">
                  3D avatar özelleştirme ve profil fotoğrafı yükleme özellikleri için cihaz kamerası ve galerisine erişim izni talep edilir. Kamera görüntüleri kesinlikle ham yüz tanıma veya biyometrik veri çıkarma amacıyla üçüncü şahıslarla paylaşılmaz; yalnızca 3D görselleştirme ve kullanıcı onaylı profil görseli oluşturmak için istemci tarafında veya güvenli Firebase Cloud Storage sunucularında işlenir.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm mb-1">3. Mesajlaşma Verileri ve Şifreleme (Firebase Firestore)</h3>
                <p className="text-xs text-[#c6c6cc]">
                  Rol yapma sohbet odalarındaki metinler ve durum güncellemeleri Google Cloud / Firebase Firestore üzerinde aktarım sırasında (TLS/SSL) ve durağan halde (AES-256) şifrelenir. Mesajlar, kullanıcı deneyimini sürdürmek ve otomatik yapay zeka içerik moderasyon kurallarını işletmek amacıyla tutulur. Kullanıcı hesabını sildiğinde tüm aktif sohbet kayıtları kalıcı olarak imha edilir.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm mb-1">4. KVKK & GDPR Kapsamındaki Haklarınız</h3>
                <p className="text-xs text-[#c6c6cc]">
                  6698 sayılı KVKK ve AB Genel Veri Koruma Tüzüğü (GDPR) uyarınca; verilerinizin silinmesini, anonimleştirilmesini veya bir kopyasının size iletilmesini dilediğiniz an Ayarlar &gt; Hesabımı Sil panelinden veya privacy@aether-app.io adresine başvurarak talep edebilirsiniz.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'eula' && (
            <div className="space-y-4">
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30">
                <h3 className="text-red-300 font-bold text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-red-400" />
                  Kullanıcı Tarafından Oluşturulan İçerik (UGC) & Sıfır Tolerans Politikası
                </h3>
                <p className="text-xs text-red-200/90 leading-relaxed">
                  AETHER; nefret söylemi, cinsel taciz, zorbalık, ırkçılık, yasadışı madde teşviki ve tehdit içeren Kullanıcı Tarafından Oluşturulan İçeriklere (UGC) karşı <strong>SIFIR TOLERANS (ZERO-TOLERANCE)</strong> politikası uygular. Bu kuralı ihlal eden hesaplar 24 saat içinde herhangi bir geri ödeme yapılmaksızın kalıcı olarak uzaklaştırılır (Hard Ban) ve cihaz tanımlayıcıları engellenir.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm mb-1">1. Şikayet ve Anında Engelleme (Block & Report)</h3>
                <p className="text-xs text-[#c6c6cc]">
                  Kullanıcılar her sohbet odasında ve profil kartında yer alan "Engelle" ve "Bildir" butonlarıyla rahatsız edici içerikleri tek tıkla gizleyebilir ve moderasyon ekibine raporlayabilir. Raporlanan içerikler en geç 24 saat içerisinde incelenir.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm mb-1">2. Sanal Emtia & Abonelik Lisansı (Nebula Coin & VIP)</h3>
                <p className="text-xs text-[#c6c6cc]">
                  Satın alınan Nebula Coin'ler, VIP Elite abonelikleri ve kozmetik donanımlar yalnızca AETHER platformu içinde geçerli sınırlı, devredilemez bir kullanım lisansıdır. Apple App Store ve Google Play faturalandırma şartlarına tabidir.
                </p>
              </div>

              <div>
                <h3 className="text-white font-semibold text-sm mb-1">3. Yaş ve Ehliyet Sınırı</h3>
                <p className="text-xs text-[#c6c6cc]">
                  Uygulama 17+ yaş grubu için tasarlanmıştır. Ebeveyn veya yasal vasi izni olmaksızın küçüklerin uygulamayı kullanması sözleşmenin ihlali sayılır.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">1. Gerçek Zamanlı AI İçerik Filtresi & Moderasyon</h3>
                <p className="text-xs text-[#c6c6cc]">
                  Gelişmiş doğal dil işleme algoritmaları, sohbet akışında küfür, kişisel bilgi sızdırma (doxxing) veya taciz kalıplarını milisaniyeler içinde tespit ederek otomatik sansürler ve uyarı puanı (Warning Count) atar. 3 uyarı alan hesaplar kısıtlanır.
                </p>
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">2. Rol Yapma & Karakter Simülasyon Etiği</h3>
                <p className="text-xs text-[#c6c6cc]">
                  Rol yapma odalarında oluşturulan senaryolar tamamen kurgusaldır. Botlar veya yapay zeka destekli karakterler gerçek kişileri taklit etmez ve tıbbi, finansal ya da hukuki tavsiye vermez.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#571bc1] hover:bg-[#6c28e8] text-[#e9ddff] font-semibold text-xs font-['JetBrains_Mono'] tracking-wider shadow-[0_0_15px_rgba(208,188,255,0.3)] transition-all"
          >
            ANLADIM VE KAPAT
          </button>
        </div>
      </div>
    </div>
  );
};
