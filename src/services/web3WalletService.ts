import { Web3WalletInfo, NFTAvatarItem, UserProfile } from '../types';
import { firebaseAuth } from './firebase';

const STORAGE_KEY_WEB3 = 'aether_web3_wallet_state';
const STORAGE_KEY_ACTIVE_NFT = 'aether_active_nft_avatar';

export const MOCK_USER_NFTS: NFTAvatarItem[] = [
  {
    id: 'nft_cyberape_402',
    name: 'CyberApe #402',
    collectionName: 'Bored Ape Cyber Club',
    contractAddress: '0x1A92f7381B9F03921564a437210bB9396471050C',
    tokenId: '402',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    chain: 'ethereum',
    isVerified: true,
    rarityRank: 88,
    floorPrice: '2.45 ETH',
    attributes: [
      { trait_type: 'Skin', value: 'Chrome Cybernetic' },
      { trait_type: 'Eyes', value: 'Laser Cyan Glow' },
      { trait_type: 'Headwear', value: 'Neural Crown' },
    ],
  },
  {
    id: 'nft_neopunk_88',
    name: 'NeoPunk #88',
    collectionName: 'CyberPunks 2099',
    contractAddress: '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB',
    tokenId: '88',
    imageUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600&auto=format&fit=crop&q=80',
    chain: 'ethereum',
    isVerified: true,
    rarityRank: 12,
    floorPrice: '4.80 ETH',
    attributes: [
      { trait_type: 'Type', value: 'Cyborg Assassin' },
      { trait_type: 'Visor', value: 'HoloHUD Matrix' },
      { trait_type: 'Aura', value: 'Ultra Violet' },
    ],
  },
  {
    id: 'nft_glitchgoddess_77',
    name: 'Glitch Goddess #77',
    collectionName: 'Glitch Dimension NFTs',
    contractAddress: '0x7Be8076f4EA4A4AD08075C2508e481d6C946D12b',
    tokenId: '77',
    imageUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    chain: 'polygon',
    isVerified: true,
    rarityRank: 45,
    floorPrice: '850 MATIC',
    attributes: [
      { trait_type: 'Core', value: 'Quantum Starlight' },
      { trait_type: 'Aura', value: 'Bioluminescent Mint' },
    ],
  },
  {
    id: 'nft_cybersamurai_1024',
    name: 'Ronin Cyber #1024',
    collectionName: 'Neo Tokyo Ronin',
    contractAddress: '0x3B3ee1931Dc30C1957379FAc9aba94D1C48a5405',
    tokenId: '1024',
    imageUrl: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    chain: 'polygon',
    isVerified: true,
    rarityRank: 140,
    floorPrice: '420 MATIC',
    attributes: [
      { trait_type: 'Mask', value: 'Oni Titanium' },
      { trait_type: 'Blade', value: 'Plasma Katana' },
    ],
  },
];

class Web3WalletService {
  private wallet: Web3WalletInfo | null = null;
  private listeners: Array<(wallet: Web3WalletInfo | null) => void> = [];

  constructor() {
    this.loadState();
  }

  private loadState() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_WEB3);
      if (stored) {
        this.wallet = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load Web3 state', e);
    }
  }

  private saveState() {
    try {
      if (this.wallet) {
        localStorage.setItem(STORAGE_KEY_WEB3, JSON.stringify(this.wallet));
      } else {
        localStorage.removeItem(STORAGE_KEY_WEB3);
      }
    } catch (e) {
      console.error('Failed to save Web3 state', e);
    }
  }

  public subscribe(callback: (wallet: Web3WalletInfo | null) => void): () => void {
    this.listeners.push(callback);
    callback(this.wallet);
    return () => {
      this.listeners = this.listeners.filter((cb) => cb !== callback);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => cb(this.wallet));
  }

  public getWallet(): Web3WalletInfo | null {
    return this.wallet;
  }

  public isConnected(): boolean {
    return !!this.wallet?.isConnected;
  }

  /**
   * Simulates MetaMask / Web3Modal / WalletConnect connection
   */
  public async connectWallet(
    provider: 'metamask' | 'walletconnect' | 'phantom' | 'coinbase' = 'metamask',
    targetChain: 'ethereum' | 'polygon' = 'polygon'
  ): Promise<Web3WalletInfo> {
    // Simulate web3 handshake
    await new Promise((r) => setTimeout(r, 900));

    const isEth = targetChain === 'ethereum';
    const mockAddress = '0x71C283F6d8b9E684bA94cE07476839352eE6C3a9';
    const mockInfo: Web3WalletInfo = {
      address: mockAddress,
      ensName: isEth ? 'aether_pilot.eth' : undefined,
      network: isEth ? 'Ethereum Mainnet' : 'Polygon Mainnet',
      chainId: isEth ? 1 : 137,
      balance: isEth ? '1.84 ETH' : '1,420 MATIC',
      isConnected: true,
    };

    this.wallet = mockInfo;
    this.saveState();
    this.notify();

    // Update user profile with wallet address
    const currentUser = firebaseAuth.getCurrentUser();
    if (currentUser) {
      const updated: UserProfile = {
        ...currentUser,
        wallet_address: mockAddress,
      };
      firebaseAuth.updateUserProfileDirect(updated);
    }

    return mockInfo;
  }

  /**
   * Disconnects Web3 wallet
   */
  public disconnectWallet(): void {
    this.wallet = null;
    this.saveState();
    this.notify();

    // Clear active NFT from profile
    const currentUser = firebaseAuth.getCurrentUser();
    if (currentUser) {
      const updated: UserProfile = {
        ...currentUser,
        wallet_address: undefined,
        nft_avatar: undefined,
        has_verified_nft: false,
      };
      firebaseAuth.updateUserProfileDirect(updated);
    }
  }

  /**
   * Switch between Ethereum & Polygon
   */
  public async switchNetwork(targetChain: 'ethereum' | 'polygon'): Promise<void> {
    if (!this.wallet) return;
    await new Promise((r) => setTimeout(r, 400));
    const isEth = targetChain === 'ethereum';
    this.wallet = {
      ...this.wallet,
      network: isEth ? 'Ethereum Mainnet' : 'Polygon Mainnet',
      chainId: isEth ? 1 : 137,
      balance: isEth ? '1.84 ETH' : '1,420 MATIC',
      ensName: isEth ? 'aether_pilot.eth' : undefined,
    };
    this.saveState();
    this.notify();
  }

  /**
   * Fetch NFTs owned by the connected wallet
   */
  public async fetchOwnedNFTs(): Promise<NFTAvatarItem[]> {
    if (!this.wallet) return [];
    await new Promise((r) => setTimeout(r, 500));
    return MOCK_USER_NFTS;
  }

  /**
   * Set selected NFT as active verified avatar
   */
  public setActiveNFTAvatar(nft: NFTAvatarItem): UserProfile | null {
    const currentUser = firebaseAuth.getCurrentUser();
    if (!currentUser) return null;

    const updatedUser: UserProfile = {
      ...currentUser,
      photoURL: nft.imageUrl,
      has_verified_nft: true,
      nft_avatar: nft,
    };

    firebaseAuth.updateUserProfileDirect(updatedUser);
    localStorage.setItem(STORAGE_KEY_ACTIVE_NFT, JSON.stringify(nft));
    return updatedUser;
  }

  /**
   * Remove active NFT avatar and restore standard 3D look
   */
  public removeNFTAvatar(): UserProfile | null {
    const currentUser = firebaseAuth.getCurrentUser();
    if (!currentUser) return null;

    const updatedUser: UserProfile = {
      ...currentUser,
      has_verified_nft: false,
      nft_avatar: undefined,
    };

    firebaseAuth.updateUserProfileDirect(updatedUser);
    localStorage.removeItem(STORAGE_KEY_ACTIVE_NFT);
    return updatedUser;
  }

  public getActiveNFT(): NFTAvatarItem | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_ACTIVE_NFT);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to get active NFT', e);
    }
    return null;
  }
}

export const web3WalletService = new Web3WalletService();
