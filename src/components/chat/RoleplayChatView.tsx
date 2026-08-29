import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, DiscoverProfile } from '../../types';
import { DISCOVER_PROFILES } from '../../data/mockData';
import { ReportModal } from './ReportModal';
import { BlockConfirmModal } from '../ugc/BlockConfirmModal';
import { getAIResponse } from '../../services/aiService';

interface ChatMessageItem {
  id: string | number;
  text: string;
  time: string;
  isMine: boolean;
}

interface RoleplayChatViewProps {
  user: UserProfile;
  activeMatchId?: string;
  onBack: () => void;
  onOpenLegal?: () => void;
  onOpenStore?: () => void;
}

export const RoleplayChatView: React.FC<RoleplayChatViewProps> = ({
  user,
  activeMatchId,
  onBack,
}) => {
  // Find partner profile
  const partner: DiscoverProfile =
    DISCOVER_PROFILES.find((p) => p.id === activeMatchId) || {
      id: activeMatchId || 'unknown_user',
      name: 'Kullanıcı',
      age: 24,
      location: 'Neo-Aether',
      title: 'Bağlantı Kuruldu',
      aura: 'Electric',
      auraColor: '#00f0ff',
      vibingStatus: 'ONLINE',
      nowPlaying: '',
      avatarImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      fullBodyImg: '',
      backdropImg: '',
      tags: ['Siberpunk'],
      bio: 'Siber evrende yeni bir bağlantı.',
      online: true,
      compatibilityScore: 90,
      archetype: 'Netrunner',
      roleplayPrompt: 'Siberpunk dünyasında bir yolcu.',
    };

  const [messages, setMessages] = useState<ChatMessageItem[]>([]);

  const [newMessageText, setNewMessageText] = useState('');
  const [showAIPrompts, setShowAIPrompts] = useState(false);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([
    'Henüz gitmedim ama çok merak ediyorum, beraber gidelim mi?',
    'Evet harika bir yerdi! En çok hangisi ilgini çekti?',
    'Bana biraz oradaki atmosferden bahseder misin?',
  ]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isBlockOpen, setIsBlockOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleToggleAIPrompts = async () => {
    const nextState = !showAIPrompts;
    setShowAIPrompts(nextState);
    if (nextState) {
      setIsAILoading(true);
      try {
        const freshSuggestions = await getAIResponse(messages, partner.name);
        if (freshSuggestions && freshSuggestions.length > 0) {
          setAiSuggestions(freshSuggestions);
        }
      } catch (err) {
        console.warn('AI suggestions error:', err);
      } finally {
        setIsAILoading(false);
      }
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!newMessageText.trim()) return;
    const newMsg: ChatMessageItem = {
      id: Date.now(),
      text: newMessageText.trim(),
      time: 'Şimdi',
      isMine: true,
    };
    setMessages((prev) => [...prev, newMsg]);
    setNewMessageText('');
    setShowAIPrompts(false);

    // Auto reply simulation
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: 'Harika bir fikir, kesinlikle plan yapalım! ✨',
          time: 'Şimdi',
          isMine: false,
        },
      ]);
    }, 1500);
  };

  const useSuggestion = (text: string) => {
    setNewMessageText(text);
    setShowAIPrompts(false);
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-gray-950 text-white font-sans overflow-hidden select-none">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900/95 border border-cyan-500/40 px-4 py-2 rounded-full text-xs text-white shadow-2xl flex items-center gap-2">
          <span>✨</span>
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header */}
      <header className="px-4 py-3 bg-gray-900 border-b border-white/5 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white p-1 text-xl transition-colors active:scale-95"
            title="Geri"
          >
            ←
          </button>

          <div className="relative w-10 h-10 rounded-full flex items-center justify-center bg-gray-900 border border-white/10">
            {partner.avatarImg?.trim() ? (
              <img
                src={partner.avatarImg.trim()}
                alt={partner.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <span className="text-cyan-400 font-bold text-sm">
                {partner.name.charAt(0).toUpperCase()}
              </span>
            )}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-gray-900 rounded-full shadow-[0_0_8px_#34d399]" />
          </div>

          <div>
            <h2 className="text-sm font-bold text-white leading-tight">{partner.name}</h2>
            <p className="text-[10px] text-gray-400">Çevrimiçi</p>
          </div>
        </div>

        {/* 3-Dot UGC Menu */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="p-2 text-gray-400 hover:text-white transition-colors"
          >
            ⋮
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 top-10 z-30 w-44 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl p-1 flex flex-col gap-1">
              <button
                onClick={() => {
                  setIsDropdownOpen(false);
                  setIsReportOpen(true);
                }}
                className="px-3 py-2 text-left text-xs font-semibold text-red-400 hover:bg-red-500/10 rounded-xl"
              >
                🚩 Sohbeti Bildir
              </button>
              <button
                onClick={() => {
                  setIsDropdownOpen(false);
                  setIsBlockOpen(true);
                }}
                className="px-3 py-2 text-left text-xs font-semibold text-gray-300 hover:bg-white/5 rounded-xl"
              >
                🚫 Kullanıcıyı Engelle
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Mesaj Akışı */}
      <main className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] bg-gradient-to-b from-gray-950 to-gray-900 flex flex-col">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 my-auto text-gray-500">
            <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3">
              💬
            </div>
            <p className="text-sm font-semibold text-gray-300 mb-1">{partner.name} ile Sohbet</p>
            <p className="text-xs text-gray-500 max-w-xs">
              Henüz bir mesaj gönderilmedi. Selam vererek sohbeti başlat!
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.isMine ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-md ${
                  msg.isMine
                    ? 'bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-tr-none'
                    : 'bg-gray-800 text-gray-100 border border-white/5 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
              <span className="text-[9px] text-gray-500 mt-1 px-1">{msg.time}</span>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </main>

      {/* AI Önerileri Çubuğu */}
      {showAIPrompts && (
        <div className="bg-gray-900 border-t border-cyan-500/30 p-3 flex gap-2 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] items-center">
          <span className="text-xs text-cyan-400 font-bold flex items-center gap-1 flex-shrink-0">
            🪄 AI Önerileri:
          </span>
          {isAILoading ? (
            <div className="flex items-center gap-2 text-xs text-purple-300 animate-pulse px-2">
              <span className="w-3 h-3 rounded-full border-2 border-purple-400 border-t-transparent animate-spin inline-block"></span>
              <span>Gemini zeki yanıtlar üretiyor...</span>
            </div>
          ) : (
            aiSuggestions.map((suggestion, i) => (
              <button
                key={i}
                onClick={() => useSuggestion(suggestion)}
                className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 active:scale-95 border border-cyan-500/30 rounded-xl text-xs text-cyan-300 flex-shrink-0 whitespace-nowrap transition-all cursor-pointer"
              >
                {suggestion}
              </button>
            ))
          )}
        </div>
      )}

      {/* Alt Mesaj Giriş Barı */}
      <footer className="p-3 bg-gray-900 border-t border-white/5 flex items-center gap-2 pb-safe">
        <button
          onClick={handleToggleAIPrompts}
          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
            showAIPrompts
              ? 'bg-purple-500/30 border-purple-400 text-purple-200'
              : 'bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20'
          }`}
          title="Yapay Zeka Cevap Önerisi"
        >
          🪄
        </button>

        <input
          type="text"
          value={newMessageText}
          onChange={(e) => setNewMessageText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') sendMessage();
          }}
          placeholder="Mesaj yazın..."
          className="flex-1 bg-black/50 border border-gray-800 focus:border-cyan-500 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none transition-colors"
        />

        <button
          onClick={sendMessage}
          disabled={!newMessageText.trim()}
          className="p-2.5 rounded-xl bg-cyan-500 text-gray-950 font-bold hover:bg-cyan-400 transition-colors shadow-lg disabled:opacity-40"
        >
          ➔
        </button>
      </footer>

      {/* UGC Report Modal */}
      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        currentUser={user}
        targetUid={partner.id}
        targetName={partner.name}
        onReportSubmitted={() => {
          setToastMsg('Sohbet bildirildi.');
          setTimeout(() => setToastMsg(null), 3000);
        }}
      />

      {/* UGC Block Modal */}
      <BlockConfirmModal
        isOpen={isBlockOpen}
        onClose={() => setIsBlockOpen(false)}
        targetUid={partner.id}
        targetName={partner.name}
        onBlockedSuccess={() => {
          setToastMsg('Kullanıcı engellendi.');
          setTimeout(() => setToastMsg(null), 3000);
          onBack();
        }}
      />
    </div>
  );
};
