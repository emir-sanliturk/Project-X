import React, { useState, useEffect } from 'react';
import { UserProfile, FeedPost, StoryItem } from '../../types';
import { firestoreService } from '../../services/firestoreService';
import { StoryViewerModal } from './StoryViewerModal';
import { CreateStoryModal } from './CreateStoryModal';
import { CreatePostModal } from './CreatePostModal';
import { ReportModal } from '../ugc/ReportModal';
import { BlockConfirmModal } from '../ugc/BlockConfirmModal';
import { Plus, Bell, MessageSquare, Share2, Heart, PlusCircle, MoreVertical, ShieldBan, AlertTriangle, User } from 'lucide-react';

interface CommunityFeedViewProps {
  user: UserProfile;
  onNavigateToProfile?: (uid: string) => void;
  onOpenNotifications?: () => void;
}

export const CommunityFeedView: React.FC<CommunityFeedViewProps> = ({
  user,
  onOpenNotifications,
}) => {
  const [stories, setStories] = useState<StoryItem[]>([]);
  const [posts, setPosts] = useState<FeedPost[]>([]);

  // Modals
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [isCreateStoryOpen, setIsCreateStoryOpen] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  // UGC Moderation Modals
  const [reportingPost, setReportingPost] = useState<FeedPost | null>(null);
  const [blockingPost, setBlockingPost] = useState<FeedPost | null>(null);
  const [openDropdownPostId, setOpenDropdownPostId] = useState<string | null>(null);

  // Active expanded comments and inputs
  const [expandedComments, setExpandedComments] = useState<{ [postId: string]: boolean }>({});
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Load initial page of feed posts
  useEffect(() => {
    loadInitialPosts();
    setStories(firestoreService.getStories());
  }, [user.blocked_users]);

  const loadInitialPosts = () => {
    const res = firestoreService.getFeedPostsPage({
      pageSize: 10,
      blockedUids: user.blocked_users || [],
    });
    setPosts(res.posts);
  };

  const handleOpenStory = (story: StoryItem) => {
    firestoreService.markStoryViewed(story.id);
    setStories(firestoreService.getStories());
    setActiveStory(story);
  };

  const handleCreateStory = (data: { mediaUrl: string; caption: string; auraColor: string }) => {
    firestoreService.addStory(data);
    setStories(firestoreService.getStories());
  };

  const handleCreatePost = (data: {
    mediaUrl: string;
    moodText: string;
    tags: string[];
    musicTrack: string;
  }) => {
    const newPost = firestoreService.createFeedPost(data);
    setPosts((prev) => [newPost, ...prev]);
  };

  const handleToggleLike = (postId: string) => {
    const updated = firestoreService.togglePostLike(postId);
    setPosts(
      posts.map((p) => {
        const match = updated.find((u) => u.id === p.id);
        return match || p;
      })
    );
  };

  const handleToggleComments = (postId: string) => {
    setExpandedComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = commentInputs[postId]?.trim();
    if (!text) return;

    const updated = firestoreService.addPostComment(postId, text);
    setPosts(
      posts.map((p) => {
        const match = updated.find((u) => u.id === p.id);
        return match || p;
      })
    );
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
    setExpandedComments((prev) => ({ ...prev, [postId]: true }));
  };

  const handleShare = (post: FeedPost) => {
    navigator.clipboard?.writeText?.(window.location.href);
    setToastMsg(`${post.authorName} gönderi linki panoya kopyalandı! 🔗`);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] max-w-md mx-auto bg-gray-950 text-white font-sans overflow-hidden">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gray-900/95 border border-cyan-500/40 px-4 py-2 rounded-full text-xs text-white shadow-2xl flex items-center gap-2">
          <span>✨</span>
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Üst Bar: Sadece sade logo ve bildirim simgesi */}
      <header className="px-5 py-4 flex justify-between items-center bg-gray-950 z-20 border-b border-white/5">
        <h1 className="text-2xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-['Montserrat']">
          PROJECT X
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCreatePostOpen(true)}
            className="p-2 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-cyan-400 cursor-pointer active:scale-95"
            title="Gönderi Paylaş"
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            onClick={onOpenNotifications}
            className="relative p-2 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-gray-300 hover:text-white cursor-pointer active:scale-95"
            title="Bildirimler"
          >
            <Bell className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Kaydırılabilir İçerik Alanı */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-24 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex flex-col">
        {/* Hikayeler Çubuğu (Stories Bar) */}
        <div className="flex gap-4 px-4 py-4 overflow-x-auto border-b border-white/5 scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] shrink-0">
          {/* Hikayen Ekle Butonu */}
          <div
            onClick={() => setIsCreateStoryOpen(true)}
            className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group active:scale-95 transition-transform"
          >
            <div className="relative w-16 h-16 rounded-full bg-gray-900 border border-cyan-500/40 flex items-center justify-center overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              {(user.avatar_url || user.photoURL)?.trim() ? (
                <img
                  src={(user.avatar_url || user.photoURL)!.trim()}
                  alt={user.display_name || 'Profil'}
                  className="w-full h-full rounded-full object-cover opacity-85"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-cyan-400">
                  <User className="w-7 h-7 text-cyan-400/80" />
                </div>
              )}
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-cyan-500 rounded-full border-2 border-gray-950 flex items-center justify-center text-gray-950 text-xs font-black shadow-lg">
                +
              </div>
            </div>
            <span className="text-[10px] text-gray-400 font-medium">Hikayen</span>
          </div>

          {/* Diğer Kullanıcı Hikayeleri */}
          {stories.map((story) => (
            <div
              key={story.id}
              onClick={() => handleOpenStory(story)}
              className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group active:scale-95 transition-transform"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 p-[2px]">
                <div className="w-full h-full bg-gray-950 rounded-full p-[2px] overflow-hidden flex items-center justify-center">
                  {(story.mediaUrl || story.avatarImg)?.trim() ? (
                    <img
                      src={(story.mediaUrl || story.avatarImg)!.trim()}
                      alt={story.authorName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-xs font-bold text-cyan-400">
                      {story.authorName?.charAt(0) || 'U'}
                    </span>
                  )}
                </div>
              </div>
              <span className="text-[10px] text-gray-300 truncate w-16 text-center">
                {story.authorName}
              </span>
            </div>
          ))}
        </div>

        {/* Gönderiler Akışı (Feed Stream) */}
        {posts.length === 0 ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center my-auto">
            <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border border-cyan-500/30 animate-pulse" />
              <PlusCircle className="w-10 h-10 text-cyan-400" />
            </div>

            <h3 className="text-lg font-black text-white mb-2 tracking-tight">
              Ağda Henüz Bir Hareketlilik Yok
            </h3>
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed mb-6 font-medium">
              Ağda henüz bir hareketlilik yok. İlk gönderiyi sen paylaş!
            </p>

            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold text-xs shadow-[0_0_25px_rgba(6,182,212,0.4)] active:scale-95 transition-all flex items-center gap-2 cursor-pointer group"
            >
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
              <span>+ Yeni Gönderi</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col">
            {posts.map((post) => {
              const isCommentsOpen = expandedComments[post.id];
              const isDropdownOpen = openDropdownPostId === post.id;

              return (
                <article key={post.id} className="border-b border-white/5 pb-4 mb-4 relative">
                  {/* Gönderi Üst Başlık Bilgisi */}
                  <div className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3">
                      {post.avatarImg?.trim() ? (
                        <img
                          src={post.avatarImg.trim()}
                          alt={post.authorName}
                          className="w-8 h-8 rounded-full object-cover border border-gray-700"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-cyan-400 font-bold text-xs">
                          {post.authorName?.charAt(0) || 'U'}
                        </div>
                      )}
                      <div>
                        <h3 className="text-sm font-bold text-white">{post.authorName}</h3>
                        <p className="text-[10px] text-gray-500">{post.timestamp}</p>
                      </div>
                    </div>

                    {/* 3-Nokta Seçenekler Butonu */}
                    <div className="relative">
                      <button
                        onClick={() => setOpenDropdownPostId(isDropdownOpen ? null : post.id)}
                        className="text-gray-500 font-bold tracking-widest hover:text-white px-2 py-1"
                      >
                        ...
                      </button>

                      {/* UGC Dropdown Menü */}
                      {isDropdownOpen && (
                        <div className="absolute right-0 top-8 z-30 w-44 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl p-1 flex flex-col gap-1">
                          <button
                            onClick={() => {
                              setOpenDropdownPostId(null);
                              setReportingPost(post);
                            }}
                            className="px-3 py-2 text-left text-xs font-semibold text-red-400 hover:bg-red-500/10 rounded-xl"
                          >
                            🚩 Gönderiyi Bildir
                          </button>
                          <button
                            onClick={() => {
                              setOpenDropdownPostId(null);
                              setBlockingPost(post);
                            }}
                            className="px-3 py-2 text-left text-xs font-semibold text-gray-300 hover:bg-white/5 rounded-xl"
                          >
                            🚫 Kullanıcıyı Engelle
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Gönderi Fotoğrafı / Medyası */}
                  {post.mediaUrl?.trim() && (
                    <div
                      className="w-full aspect-square bg-gray-900 cursor-pointer select-none"
                      onDoubleClick={() => handleToggleLike(post.id)}
                    >
                      <img
                        src={post.mediaUrl.trim()}
                        alt={post.moodText || 'Gönderi'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Buton Etkileşim Barı: ❤️, 💬, ↗️ */}
                  <div className="px-4 py-3 flex items-center gap-4">
                    <button
                      id={`post-like-btn-${post.id}`}
                      onClick={() => handleToggleLike(post.id)}
                      className={`text-2xl hover:scale-110 transition-transform active:scale-95 ${
                        post.isLiked ? 'text-red-500' : 'text-white'
                      }`}
                      title="Beğen"
                    >
                      {post.isLiked ? '❤️' : '🤍'}
                    </button>

                    <button
                      id={`post-comment-btn-${post.id}`}
                      onClick={() => handleToggleComments(post.id)}
                      className="text-2xl hover:scale-110 transition-transform text-white active:scale-95"
                      title="Yorumlar"
                    >
                      💬
                    </button>

                    <button
                      id={`post-share-btn-${post.id}`}
                      onClick={() => handleShare(post)}
                      className="text-2xl hover:scale-110 transition-transform text-white ml-auto active:scale-95"
                      title="Paylaş"
                    >
                      ↗️
                    </button>
                  </div>

                  {/* Gönderi Açıklaması ve Beğeni Sayısı */}
                  <div className="px-4">
                    <p className="text-xs font-bold mb-1">{post.likes} beğenme</p>
                    <p className="text-sm text-gray-300">
                      <span className="font-bold text-white mr-1.5">{post.authorName}</span>
                      {post.moodText}
                    </p>

                    {/* Etiketler */}
                    {post.tags && post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {post.tags.map((tag, idx) => (
                          <span key={idx} className="text-xs text-cyan-400 font-mono">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Yorumlar Bölümü */}
                    {isCommentsOpen && (
                      <div className="mt-3 pt-3 border-t border-white/5 flex flex-col gap-2">
                        <div className="flex flex-col gap-1.5 max-h-36 overflow-y-auto">
                          {post.comments.length === 0 ? (
                            <span className="text-xs text-gray-500 italic py-1">
                              Henüz yorum yok. İlk yorumu sen yap!
                            </span>
                          ) : (
                            post.comments.map((comm) => (
                              <div key={comm.id} className="text-xs text-gray-300">
                                <span className="font-bold text-white mr-1.5">{comm.authorName}</span>
                                <span>{comm.text}</span>
                              </div>
                            ))
                          )}
                        </div>

                        {/* Yorum Giriş Formu */}
                        <form
                          onSubmit={(e) => handleAddComment(post.id, e)}
                          className="flex items-center gap-2 pt-2"
                        >
                          <input
                            type="text"
                            placeholder="Yorum ekle..."
                            value={commentInputs[post.id] || ''}
                            onChange={(e) =>
                              setCommentInputs({ ...commentInputs, [post.id]: e.target.value })
                            }
                            className="flex-1 bg-black/40 border border-gray-800 rounded-full px-3.5 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
                          />
                          <button
                            type="submit"
                            disabled={!commentInputs[post.id]?.trim()}
                            className="px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-bold disabled:opacity-30"
                          >
                            Gönder
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Story Viewer Modal */}
      <StoryViewerModal story={activeStory} onClose={() => setActiveStory(null)} />

      {/* Create Story Modal */}
      <CreateStoryModal
        user={user}
        isOpen={isCreateStoryOpen}
        onClose={() => setIsCreateStoryOpen(false)}
        onSubmitStory={handleCreateStory}
      />

      {/* Create Post Modal */}
      <CreatePostModal
        user={user}
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
        onSubmitPost={handleCreatePost}
      />

      {/* UGC Report Modal */}
      {reportingPost && (
        <ReportModal
          isOpen={!!reportingPost}
          onClose={() => setReportingPost(null)}
          currentUser={user}
          targetType="post"
          targetId={reportingPost.id}
          reportedUid={reportingPost.authorUid}
          reportedName={reportingPost.authorName}
          chatSnippet={`Gönderi: "${reportingPost.moodText}"`}
          onReportSubmitted={() => {
            setToastMsg('Gönderi bildirildi.');
            setTimeout(() => setToastMsg(null), 3000);
          }}
        />
      )}

      {/* UGC Block User Modal */}
      {blockingPost && (
        <BlockConfirmModal
          isOpen={!!blockingPost}
          onClose={() => setBlockingPost(null)}
          targetUid={blockingPost.authorUid}
          targetName={blockingPost.authorName}
          onBlockedSuccess={() => {
            setPosts((prev) => prev.filter((p) => p.authorUid !== blockingPost.authorUid));
            setToastMsg('Kullanıcı engellendi.');
            setTimeout(() => setToastMsg(null), 3000);
          }}
        />
      )}
    </div>
  );
};
