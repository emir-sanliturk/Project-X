import React, { useState, useEffect } from 'react';
import { StoryItem } from '../../types';
import { X, Send, Heart, Flame, Sparkles } from 'lucide-react';

interface StoryViewerModalProps {
  story: StoryItem | null;
  onClose: () => void;
  onNext?: () => void;
}

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({
  story,
  onClose,
  onNext,
}) => {
  const [progress, setProgress] = useState(0);
  const [replyText, setReplyText] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [reaction, setReaction] = useState<string | null>(null);

  useEffect(() => {
    if (!story) return;
    setProgress(0);
    setIsSent(false);
    setReaction(null);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          if (onNext) {
            onNext();
          } else {
            onClose();
          }
          return 100;
        }
        return prev + 1.25;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [story, onNext, onClose]);

  if (!story) return null;

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setIsSent(true);
    setReplyText('');
    setTimeout(() => setIsSent(false), 2000);
  };

  const handleReaction = (type: string) => {
    setReaction(type);
    setTimeout(() => setReaction(null), 1500);
  };

  return (
    <div
      id="story-viewer-modal"
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-sm h-[85vh] max-h-[720px] bg-[#131314] rounded-3xl overflow-hidden border border-white/20 shadow-[0_0_50px_rgba(87,27,193,0.5)] flex flex-col">
        {/* Top Progress Bar */}
        <div className="absolute top-3 left-3 right-3 z-30 flex gap-1.5">
          <div className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#d0bcff] to-[#00f0ff] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Header (Author info) */}
        <div className="absolute top-6 left-4 right-4 z-30 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full p-[1.5px] bg-gradient-to-tr from-[#d0bcff] to-[#00f0ff]">
              <img
                src={story.avatarImg}
                alt={story.authorName}
                className="w-full h-full object-cover rounded-full bg-[#1b1b1c]"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-white">
                  {story.authorName}
                </span>
                <span className="text-[10px] bg-[#571bc1]/60 text-[#d0bcff] px-1.5 py-0.5 rounded font-['JetBrains_Mono']">
                  24h
                </span>
              </div>
              <span className="text-[11px] text-white/70 block">
                Siber Hikaye • Canlı
              </span>
            </div>
          </div>

          <button
            id="close-story-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white/80 hover:text-white flex items-center justify-center border border-white/20 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Story Background / Media */}
        <div className="relative flex-1 w-full h-full bg-[#0e0e0f] flex items-center justify-center overflow-hidden">
          <img
            src={story.mediaUrl}
            alt={story.caption || 'Story'}
            className="w-full h-full object-cover select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

          {/* Reaction Float Animation */}
          {reaction && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none animate-bounce">
              <span className="text-6xl filter drop-shadow-[0_0_20px_#ff5e7e]">
                {reaction}
              </span>
            </div>
          )}

          {/* Story Caption Overlay */}
          {story.caption && (
            <div className="absolute bottom-20 left-4 right-4 z-20">
              <div className="bg-black/60 backdrop-blur-md border border-white/15 p-3 rounded-2xl">
                <p className="text-sm text-white font-medium leading-relaxed">
                  {story.caption}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Bar: Reply & Quick Reactions */}
        <div className="p-3 bg-[#131314]/90 backdrop-blur-xl border-t border-white/10 z-30">
          <form onSubmit={handleSendReply} className="flex items-center gap-2">
            <input
              id="story-reply-input"
              type="text"
              placeholder={`${story.authorName} adlı kullanıcıya yanıt ver...`}
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className="flex-1 bg-white/5 border border-white/15 rounded-full px-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#d0bcff]"
            />

            {/* Quick Reactions */}
            <button
              type="button"
              onClick={() => handleReaction('🔥')}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#ff5e7e] transition"
              title="Alev"
            >
              <Flame className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleReaction('💜')}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#d0bcff] transition"
              title="Kalp"
            >
              <Heart className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleReaction('✨')}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#caff33] transition"
              title="Parıltı"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {replyText.trim() && (
              <button
                type="submit"
                className="p-2 rounded-full bg-[#571bc1] text-white hover:bg-[#6c28e8] transition"
              >
                <Send className="w-4 h-4" />
              </button>
            )}
          </form>

          {isSent && (
            <div className="mt-1 text-center text-[10px] text-[#caff33] font-['JetBrains_Mono']">
              ✓ Yanıt iletildi (Özel Frekans)
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
