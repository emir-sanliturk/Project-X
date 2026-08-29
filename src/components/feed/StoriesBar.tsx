import React from 'react';
import { StoryItem, UserProfile } from '../../types';
import { Plus, Sparkles } from 'lucide-react';

interface StoriesBarProps {
  stories: StoryItem[];
  currentUser: UserProfile;
  onOpenStory: (story: StoryItem) => void;
  onAddStory: () => void;
}

export const StoriesBar: React.FC<StoriesBarProps> = ({
  stories,
  currentUser,
  onOpenStory,
  onAddStory,
}) => {
  return (
    <div className="w-full bg-[#1b1b1c]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#d0bcff]" />
          <h3 className="text-xs font-['JetBrains_Mono'] font-bold text-white uppercase tracking-wider">
            24 Saatlik Siber Hikayeler
          </h3>
        </div>
        <span className="text-[11px] font-['JetBrains_Mono'] text-[#c6c6cc]">
          Canlı Akış
        </span>
      </div>

      <div className="flex items-center gap-3.5 overflow-x-auto pb-1.5 scrollbar-none">
        {/* Add Story Button (+ First Ring) */}
        <button
          id="add-story-btn"
          onClick={onAddStory}
          className="flex flex-col items-center flex-shrink-0 group focus:outline-none"
        >
          <div className="relative w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-[#571bc1] via-[#d0bcff] to-[#00f0ff] transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full rounded-full bg-[#131314] overflow-hidden p-0.5 relative flex items-center justify-center">
              {currentUser.photoURL || currentUser.avatar_url ? (
                <img
                  src={currentUser.photoURL || currentUser.avatar_url}
                  alt={currentUser.displayName || 'Kullanıcı'}
                  className="w-full h-full object-cover rounded-full filter brightness-75 group-hover:brightness-90 transition"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-cyan-400 font-bold text-sm">
                  {currentUser.displayName?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-[#571bc1] border border-[#d0bcff] flex items-center justify-center shadow-[0_0_10px_#571bc1]">
                  <Plus className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          </div>
          <span className="text-[11px] font-medium text-white/90 mt-1.5 truncate max-w-[68px]">
            Hikaye Ekle
          </span>
        </button>

        {/* Stories List with Glowing Rings */}
        {stories.map((story) => {
          const ringGradient = story.viewed
            ? 'from-white/20 to-white/10'
            : story.auraColor === '#caff33'
            ? 'from-[#caff33] via-[#00f0ff] to-[#d0bcff] shadow-[0_0_12px_rgba(202,255,51,0.5)]'
            : story.auraColor === '#ff5e7e'
            ? 'from-[#ff5e7e] via-[#571bc1] to-[#00f0ff] shadow-[0_0_12px_rgba(255,94,126,0.5)]'
            : 'from-[#d0bcff] via-[#571bc1] to-[#00f0ff] shadow-[0_0_12px_rgba(208,188,255,0.5)]';

          return (
            <button
              key={story.id}
              id={`story-ring-${story.id}`}
              onClick={() => onOpenStory(story)}
              className="flex flex-col items-center flex-shrink-0 group focus:outline-none"
            >
              <div
                className={`relative w-16 h-16 rounded-full p-[2.5px] bg-gradient-to-tr ${ringGradient} transition-transform duration-300 group-hover:scale-105`}
              >
                <div className="w-full h-full rounded-full bg-[#131314] overflow-hidden p-0.5 flex items-center justify-center">
                  {story.avatarImg ? (
                    <img
                      src={story.avatarImg}
                      alt={story.authorName}
                      className="w-full h-full object-cover rounded-full group-hover:scale-110 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-cyan-400 font-bold text-xs">
                      {story.authorName?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                  )}
                </div>
                {!story.viewed && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#caff33] rounded-full border-2 border-[#131314] animate-pulse" />
                )}
              </div>
              <span className="text-[11px] font-medium text-[#e5e2e2] mt-1.5 truncate max-w-[68px]">
                {story.authorName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
