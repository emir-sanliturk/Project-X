import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { RoleplayChatView } from './RoleplayChatView';
import { Compass, Sparkles, MessageSquare, Search } from 'lucide-react';

interface MessagesViewProps {
  user: UserProfile;
  initialChatId?: string;
  onNavigateToDiscover?: () => void;
  onOpenLegal?: () => void;
  onSelectChat?: (matchId: string) => void;
}

interface MatchItem {
  id: string;
  name: string;
  image: string;
}

interface ChatItem {
  id: string;
  name: string;
  image: string;
  lastMessage: string;
  time: string;
  unread: number;
  isOnline: boolean;
  isMine: boolean;
}

export const MessagesView: React.FC<MessagesViewProps> = ({
  user,
  initialChatId,
  onNavigateToDiscover,
  onOpenLegal,
  onSelectChat,
}) => {
  const [activeChatPartnerId, setActiveChatPartnerId] = useState<string | null>(
    initialChatId || null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const handleOpenChat = (matchId: string) => {
    if (onSelectChat) {
      onSelectChat(matchId);
    } else {
      setActiveChatPartnerId(matchId);
    }
  };

  // 1. Yeni Eşleşmeler (Boş dizi - dinamik eşleşmeler geldikçe dolacak)
  const newMatches: MatchItem[] = [];

  // 2. Aktif Sohbet Listesi (Boş dizi - dinamik mesajlaşmalar geldikçe dolacak)
  const [chatList, setChatList] = useState<ChatItem[]>([]);

  const filteredChats = chatList.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // If a specific conversation is opened, show the conversation view
  if (activeChatPartnerId) {
    return (
      <RoleplayChatView
        user={user}
        activeMatchId={activeChatPartnerId}
        onBack={() => setActiveChatPartnerId(null)}
        onOpenLegal={onOpenLegal || (() => {})}
      />
    );
  }

  const hasNoActivity = newMatches.length === 0 && chatList.length === 0;

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-w-md mx-auto bg-gray-950 text-white font-sans overflow-hidden select-none">
      {/* Üst Başlık Barı */}
      <header className="px-5 py-4 flex justify-between items-center bg-gray-950 z-20 border-b border-white/5">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black tracking-tight text-white">
            Sohbetler
          </h1>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            {chatList.length}
          </span>
        </div>
        <button
          onClick={() => setShowSearch(!showSearch)}
          className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5 active:scale-95 cursor-pointer"
          title="Ara"
        >
          <Search className="w-5 h-5" />
        </button>
      </header>

      {/* Arama Çubuğu (Gerektiğinde açılır) */}
      {showSearch && (
        <div className="px-4 py-2 border-b border-white/5 bg-gray-900/50 animate-in fade-in duration-150">
          <input
            type="text"
            placeholder="Sohbetlerde ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 border border-gray-800 rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
            autoFocus
          />
        </div>
      )}

      {/* Kaydırılabilir İçerik Alanı */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-24 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex flex-col">
        {/* Üst Kısım: Yeni Eşleşmeler */}
        {newMatches.length > 0 && (
          <section className="py-4 border-b border-white/5">
            <h2 className="px-5 text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
              Yeni Eşleşmeler
            </h2>
            <div className="flex gap-4 px-5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {newMatches.map((match) => (
                <div
                  key={match.id}
                  onClick={() => handleOpenChat(match.id)}
                  className="flex flex-col items-center gap-2 flex-shrink-0 cursor-pointer group active:scale-95 transition-transform"
                >
                  <div className="relative w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-cyan-500 to-purple-500 shadow-md flex items-center justify-center">
                    {match.image?.trim() ? (
                      <img
                        src={match.image.trim()}
                        alt={match.name}
                        className="w-full h-full rounded-full object-cover border-2 border-gray-950"
                      />
                    ) : (
                      <div className="w-full h-full rounded-full bg-gray-900 border-2 border-gray-950 flex items-center justify-center text-cyan-400 font-bold text-sm">
                        {match.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-gray-300 group-hover:text-white">
                    {match.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Cyberpunk Empty State when no matches & no chats */}
        {hasNoActivity ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            {/* Cyber Radar / Hologram Icon Glow */}
            <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-500/20 animate-ping opacity-30" />
              <div className="absolute inset-2 rounded-full border border-purple-500/30 animate-pulse" />
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-950/60 to-purple-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.25)]">
                <MessageSquare className="w-8 h-8 text-cyan-400" />
              </div>
            </div>

            <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
              Henüz Mesajlaşma Yok
            </h3>
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed mb-6 font-medium">
              Henüz kimseyle eşleşmedin. Ağdaki yeni kişileri bulmak için Keşfet'e git.
            </p>

            <button
              onClick={onNavigateToDiscover}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs shadow-[0_0_25px_rgba(6,182,212,0.4)] active:scale-95 transition-all flex items-center gap-2 cursor-pointer group"
            >
              <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              <span>Keşfet'e Git</span>
            </button>
          </div>
        ) : (
          /* Alt Kısım: Aktif Sohbet Listesi */
          <section className="py-2">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => {
                  setChatList((prev) =>
                    prev.map((c) => (c.id === chat.id ? { ...c, unread: 0 } : c))
                  );
                  handleOpenChat(chat.id);
                }}
                className="flex items-center px-5 py-4 hover:bg-white/5 transition-colors cursor-pointer active:bg-white/10 border-b border-white/[0.03]"
              >
                {/* Avatar & Online Dot */}
                <div className="relative w-14 h-14 rounded-full flex-shrink-0 mr-4 flex items-center justify-center bg-gray-900 border border-white/10">
                  {chat.image?.trim() ? (
                    <img
                      src={chat.image.trim()}
                      alt={chat.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-cyan-400 font-bold text-sm">
                      {chat.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                  {chat.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-gray-950 rounded-full shadow-[0_0_8px_#34d399]" />
                  )}
                </div>

                {/* Chat Info & Preview */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-bold text-white truncate">{chat.name}</h3>
                    <span className="text-[10px] text-gray-500 flex-shrink-0 ml-2">{chat.time}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <p
                      className={`text-xs truncate ${
                        chat.unread > 0 ? 'text-white font-semibold' : 'text-gray-400'
                      }`}
                    >
                      {chat.isMine && <span className="text-gray-500 mr-1 font-normal">Sen:</span>}
                      {chat.lastMessage}
                    </p>

                    {chat.unread > 0 && (
                      <span className="ml-2 w-5 h-5 bg-cyan-500 text-gray-950 text-[10px] font-bold rounded-full flex items-center justify-center flex-shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {filteredChats.length === 0 && chatList.length > 0 && (
              <div className="p-8 text-center text-gray-500 text-sm">
                Sohbet bulunamadı.
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};
