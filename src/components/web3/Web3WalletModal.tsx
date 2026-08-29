import React, { useState, useEffect } from 'react';
import { Web3WalletInfo, NFTAvatarItem, UserProfile } from '../../types';
import { web3WalletService, MOCK_USER_NFTS } from '../../services/web3WalletService';
import {
  X,
  Wallet,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  Layers,
  Hexagon,
  ArrowRight,
  Zap,
} from 'lucide-react';

interface Web3WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
}

export const Web3WalletModal: React.FC<Web3WalletModalProps> = ({
  isOpen,
  onClose,
  currentUser,
}) => {
  const [wallet, setWallet] = useState<Web3WalletInfo | null>(
    web3WalletService.getWallet()
  );
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<'metamask' | 'walletconnect' | 'phantom'>('metamask');
  const [selectedChain, setSelectedChain] = useState<'polygon' | 'ethereum'>('polygon');
  const [nfts, setNfts] = useState<NFTAvatarItem[]>([]);
  const [isLoadingNfts, setIsLoadingNfts] = useState(false);
  const [activeNftId, setActiveNftId] = useState<string | null>(
    currentUser.nft_avatar?.id || null
  );

  useEffect(() => {
    const unsubscribe = web3WalletService.subscribe((w) => {
      setWallet(w);
      if (w?.isConnected) {
        loadNfts();
      }
    });
    return unsubscribe;
  }, []);

  const loadNfts = async () => {
    setIsLoadingNfts(true);
    const items = await web3WalletService.fetchOwnedNFTs();
    setNfts(items);
    setIsLoadingNfts(false);
  };

  if (!isOpen) return null;

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      const res = await web3WalletService.connectWallet(selectedProvider, selectedChain);
      setWallet(res);
      await loadNfts();
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    web3WalletService.disconnectWallet();
    setWallet(null);
    setNfts([]);
    setActiveNftId(null);
  };

  const handleSelectNFT = (nft: NFTAvatarItem) => {
    setActiveNftId(nft.id);
    web3WalletService.setActiveNFTAvatar(nft);
  };

  const handleRemoveNFT = () => {
    setActiveNftId(null);
    web3WalletService.removeNFTAvatar();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fadeIn font-['Inter']">
      <div className="relative w-full max-w-xl bg-[#131314] border border-[#ffd700]/40 rounded-3xl p-6 shadow-[0_0_60px_rgba(255,215,0,0.2)] flex flex-col gap-5 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#ffd700]/30 to-[#ff00ea]/20 border border-[#ffd700]/60 flex items-center justify-center text-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.3)]">
              <Hexagon className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-['JetBrains_Mono'] text-[#ffd700] font-bold uppercase tracking-wider">
                  WEB3 & BLOCKCHAIN ENTEGRASYONU
                </span>
                <span className="text-[9px] bg-[#ffd700]/20 text-[#ffd700] px-1.5 py-0.2 rounded font-bold">
                  NFT AVATAR
                </span>
              </div>
              <h2 className="text-base font-bold text-white font-['Montserrat']">
                Kripto Cüzdan Bağla & Doğrulanmış NFT Avatarı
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

        {/* Web3 Connection Status Banner */}
        {wallet?.isConnected ? (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#ffd700]/15 via-[#ff00ea]/10 to-black/60 border border-[#ffd700]/30 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#ffd700]/20 border border-[#ffd700]/50 flex items-center justify-center text-[#ffd700]">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-['JetBrains_Mono'] text-[#ffd700] font-bold block">
                    {wallet.network.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono font-bold text-white">
                    {wallet.ensName || `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#caff33] font-['JetBrains_Mono'] bg-black/40 px-2.5 py-1 rounded-xl border border-white/10">
                  {wallet.balance}
                </span>
                <button
                  onClick={handleDisconnect}
                  className="px-2.5 py-1 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/30 text-red-300 text-[11px] font-bold transition"
                >
                  Bağlantıyı Kes
                </button>
              </div>
            </div>

            {/* Network switch */}
            <div className="flex items-center gap-2 pt-1 border-t border-white/5 text-[11px]">
              <span className="text-[#c6c6cc]">Ağ Değiştir:</span>
              <button
                onClick={() => web3WalletService.switchNetwork('polygon')}
                className={`px-2.5 py-0.5 rounded-lg font-['JetBrains_Mono'] font-bold text-[10px] transition ${
                  wallet.network.includes('Polygon')
                    ? 'bg-[#8247E5] text-white shadow-[0_0_10px_#8247E5]'
                    : 'bg-white/5 text-[#c6c6cc] hover:bg-white/10'
                }`}
              >
                Polygon
              </button>
              <button
                onClick={() => web3WalletService.switchNetwork('ethereum')}
                className={`px-2.5 py-0.5 rounded-lg font-['JetBrains_Mono'] font-bold text-[10px] transition ${
                  wallet.network.includes('Ethereum')
                    ? 'bg-[#627EEA] text-white shadow-[0_0_10px_#627EEA]'
                    : 'bg-white/5 text-[#c6c6cc] hover:bg-white/10'
                }`}
              >
                Ethereum
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3.5">
            <div>
              <h3 className="text-xs font-bold text-white font-['Montserrat']">
                Web3 Cüzdanınızı Seçin
              </h3>
              <p className="text-[11px] text-[#c6c6cc] mt-0.5 leading-relaxed">
                Ethereum veya Polygon cüzdanını bağlayarak sahip olduğun NFT'leri anında doğrulanmış
                altıgen VIP avatarı olarak kullan.
              </p>
            </div>

            {/* Provider choices */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setSelectedProvider('metamask')}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition ${
                  selectedProvider === 'metamask'
                    ? 'bg-[#F6851B]/20 border-[#F6851B] text-white shadow-[0_0_15px_rgba(246,133,27,0.3)]'
                    : 'bg-white/5 border-white/10 text-[#c6c6cc] hover:bg-white/10'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-[#F6851B]/30 flex items-center justify-center text-sm font-bold text-[#F6851B]">
                  🦊
                </div>
                <span className="text-[11px] font-bold font-['Montserrat']">MetaMask</span>
              </button>

              <button
                onClick={() => setSelectedProvider('walletconnect')}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition ${
                  selectedProvider === 'walletconnect'
                    ? 'bg-[#3B99FC]/20 border-[#3B99FC] text-white shadow-[0_0_15px_rgba(59,153,252,0.3)]'
                    : 'bg-white/5 border-white/10 text-[#c6c6cc] hover:bg-white/10'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-[#3B99FC]/30 flex items-center justify-center text-sm font-bold text-[#3B99FC]">
                  🔗
                </div>
                <span className="text-[11px] font-bold font-['Montserrat']">WalletConnect</span>
              </button>

              <button
                onClick={() => setSelectedProvider('phantom')}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition ${
                  selectedProvider === 'phantom'
                    ? 'bg-[#AB9FF2]/20 border-[#AB9FF2] text-white shadow-[0_0_15px_rgba(171,159,242,0.3)]'
                    : 'bg-white/5 border-white/10 text-[#c6c6cc] hover:bg-white/10'
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-[#AB9FF2]/30 flex items-center justify-center text-sm font-bold text-[#AB9FF2]">
                  👻
                </div>
                <span className="text-[11px] font-bold font-['Montserrat']">Phantom</span>
              </button>
            </div>

            <button
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ffd700] via-[#ff00ea] to-[#00f0ff] hover:opacity-90 text-black font-black text-xs font-['Montserrat'] shadow-[0_0_25px_rgba(255,215,0,0.4)] flex items-center justify-center gap-2 transition"
            >
              {isConnecting ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-black" /> Cüzdanı Bağla (Web3Modal)
                </>
              )}
            </button>
          </div>
        )}

        {/* NFT Gallery Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#ffd700]" />
              <span className="text-xs font-bold text-white font-['Montserrat']">
                Cüzdandaki NFT Koleksiyonu ({nfts.length})
              </span>
            </div>
            {wallet?.isConnected && (
              <button
                onClick={loadNfts}
                className="text-[10px] text-[#ffd700] hover:underline flex items-center gap-1 font-['JetBrains_Mono']"
              >
                <RefreshCw className={`w-3 h-3 ${isLoadingNfts ? 'animate-spin' : ''}`} />
                Yenile
              </button>
            )}
          </div>

          {!wallet?.isConnected ? (
            <div className="p-6 rounded-2xl bg-white/5 border border-dashed border-white/10 text-center flex flex-col items-center justify-center gap-2">
              <Hexagon className="w-8 h-8 text-[#ffd700]/40 stroke-[1.5]" />
              <p className="text-xs text-[#c6c6cc]">
                NFT'lerinizi görüntülemek ve avatar olarak atamak için lütfen cüzdanınızı bağlayın.
              </p>
            </div>
          ) : isLoadingNfts ? (
            <div className="p-8 text-center flex flex-col items-center justify-center gap-2">
              <div className="w-6 h-6 border-2 border-[#ffd700] border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-[#ffd700] font-['JetBrains_Mono']">
                Blockchain taranıyor & NFT varlıkları okunuyor...
              </span>
            </div>
          ) : nfts.length === 0 ? (
            <div className="p-6 rounded-2xl bg-white/5 border border-dashed border-white/10 text-center text-xs text-[#c6c6cc]">
              Bağlı cüzdanda uyumlu bir NFT bulunamadı.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {nfts.map((nft) => {
                const isSelected = activeNftId === nft.id;
                return (
                  <div
                    key={nft.id}
                    className={`relative p-3.5 rounded-2xl border transition-all flex flex-col gap-2.5 ${
                      isSelected
                        ? 'bg-[#ffd700]/15 border-[#ffd700] shadow-[0_0_20px_rgba(255,215,0,0.3)]'
                        : 'bg-white/5 border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="relative aspect-square w-full rounded-xl overflow-hidden group">
                      <img
                        src={nft.imageUrl}
                        alt={nft.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md border border-[#ffd700]/50 text-[#ffd700] text-[9px] font-['JetBrains_Mono'] font-bold">
                        <Hexagon className="w-2.5 h-2.5 stroke-[2.5]" />
                        DOĞRULANMIŞ
                      </div>
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-black/80 text-[9px] text-[#caff33] font-['JetBrains_Mono'] font-bold border border-white/10">
                        {nft.floorPrice}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-white font-['Montserrat'] flex items-center justify-between">
                        <span>{nft.name}</span>
                        <span className="text-[10px] text-[#ffd700] font-mono">#{nft.tokenId}</span>
                      </h4>
                      <span className="text-[10px] text-[#c6c6cc] block truncate mt-0.5 font-['Inter']">
                        {nft.collectionName}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 pt-1 border-t border-white/5">
                      {isSelected ? (
                        <button
                          onClick={handleRemoveNFT}
                          className="w-full py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-300 text-[11px] font-bold font-['Montserrat'] transition"
                        >
                          Avatarı Kaldır
                        </button>
                      ) : (
                        <button
                          onClick={() => handleSelectNFT(nft)}
                          className="w-full py-1.5 rounded-xl bg-[#ffd700] hover:bg-[#ffe135] text-black text-[11px] font-bold font-['Montserrat'] shadow-[0_0_15px_rgba(255,215,0,0.35)] transition flex items-center justify-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Avatar Olarak Kullan
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* VIP Hexagon Feature Note */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#ffd700]/10 to-transparent border border-[#ffd700]/20 flex items-center gap-3 text-[11px] text-[#c6c6cc]">
          <ShieldCheck className="w-5 h-5 text-[#ffd700] flex-shrink-0" />
          <p className="leading-relaxed">
            NFT avatar seçtiğinde profilin ve sohbet kartlarının etrafında altın-neon renginde parlayan{' '}
            <strong className="text-white font-['Montserrat']">Özel Altıgen (Hexagon) VIP Çerçevesi</strong>{' '}
            ve blokzincir doğrulaması otomatik olarak belirir.
          </p>
        </div>
      </div>
    </div>
  );
};
