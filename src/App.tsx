import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageRoute, UserProfile } from './types';
import { firebaseAuth } from './services/firebase';
import { revenueCatService } from './services/revenueCatService';
import { remoteConfigService } from './services/remoteConfigService';
import { smartPushService } from './services/smartPushService';
import { fcmService } from './services/fcmService';
import { I18nProvider } from './services/i18n';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { LegalModal } from './components/common/LegalModal';
import { SettingsModal } from './components/settings/SettingsModal';
import { PushNotificationToast } from './components/common/PushNotificationToast';
import { NotificationPermissionModal } from './components/common/NotificationPermissionModal';
import { CapacitorBuildGuideModal } from './components/settings/CapacitorBuildGuideModal';
import { LoginView } from './components/auth/LoginView';
import { LandingPageView } from './components/landing/LandingPageView';
import { AvatarCreatorView } from './components/avatar/AvatarCreatorView';
import { DiscoverView } from './components/discover/DiscoverView';
import { CommunityFeedView } from './components/feed/CommunityFeedView';
import { ProfileView } from './components/profile/ProfileView';
import { OtherUserProfileView, OtherUserTarget } from './components/profile/OtherUserProfileView';
import { RoleplayChatView } from './components/chat/RoleplayChatView';
import { MessagesView } from './components/chat/MessagesView';
import { shouldHideBottomNav } from './router';
import { StoreView } from './components/store/StoreView';
import { PartyRoomsView } from './components/party/PartyRoomsView';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { DevPanelView } from './components/admin/DevPanelView';
import { CyberBannedScreen } from './components/common/CyberBannedScreen';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(firebaseAuth.getCurrentUser());
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('login');
  const [activeChatMatchId, setActiveChatMatchId] = useState<string>('');
  const [selectedOtherUser, setSelectedOtherUser] = useState<OtherUserTarget | null>(null);
  
  // Modal states
  const [isLegalModalOpen, setIsLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<'kvkk' | 'eula' | 'ai'>('kvkk');
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isAutoPushModalOpen, setIsAutoPushModalOpen] = useState(false);
  const [isCapacitorModalOpen, setIsCapacitorModalOpen] = useState(false);

  // Subscribe to Firebase Authentication & Firestore User State
  useEffect(() => {
    // Initial fetch of Remote Config & A/B Testing Parameters
    remoteConfigService.fetchAndActivate();

    const unsubscribe = firebaseAuth.subscribe((user) => {
      setCurrentUser(user);

      // Route Guard Logic
      if (!user || !user.accepted_legal_terms) {
        setCurrentRoute((prev) => (prev === 'landing' ? 'landing' : 'login'));
      }
    });

    return unsubscribe;
  }, []);

  // Periodic user lifecycle & smart push recording (isolated from subscription callback)
  useEffect(() => {
    fcmService.initNativePushNotifications(currentUser?.uid);
    if (currentUser) {
      revenueCatService.checkSubscriptionStatus(currentUser);
      smartPushService.recordUserActivity(currentUser.uid);
    }
  }, [currentUser?.uid]);

  // Listen for Service Worker background notification click events
  useEffect(() => {
    const handleSwNavigation = (event: any) => {
      const { route, matchId } = event.detail || {};
      if (route === 'chat' && matchId) {
        setActiveChatMatchId(matchId);
        setCurrentRoute('chat');
      } else if (route) {
        setCurrentRoute(route);
      }
    };

    window.addEventListener('AETHER_INTERNAL_NAVIGATE', handleSwNavigation);
    return () => window.removeEventListener('AETHER_INTERNAL_NAVIGATE', handleSwNavigation);
  }, []);

  // Route Guard check whenever navigation is triggered
  const navigateTo = (targetRoute: PageRoute, matchId?: string) => {
    if ((!currentUser || !currentUser.accepted_legal_terms) && targetRoute !== 'login' && targetRoute !== 'landing') {
      setCurrentRoute('login');
      return;
    }
    if (matchId) {
      setActiveChatMatchId(matchId);
    }
    setCurrentRoute(targetRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = () => {
    setCurrentRoute('avatar-creator');
  };

  const handleAvatarConfirmed = () => {
    if (currentUser && !currentUser.fcm_token) {
      setTimeout(() => {
        setIsAutoPushModalOpen(true);
      }, 1200);
    }
    setCurrentRoute('discover');
  };

  const handleNavigateToChat = (matchId: string) => {
    setActiveChatMatchId(matchId);
    setCurrentRoute('chat');
  };

  const handleOpenLegalWithTab = (tab: 'kvkk' | 'eula' | 'ai') => {
    setLegalModalTab(tab);
    setIsLegalModalOpen(true);
  };

  const handleLogout = async () => {
    await firebaseAuth.signOut();
    setCurrentRoute('login');
  };

  const handleEquipItemFromStore = (itemId: string) => {
    if (itemId.includes('fire-jacket') || itemId.includes('clothing')) {
      firebaseAuth.updateAvatarData({ clothing: 'fire-jacket' });
    } else if (itemId.includes('pixel-rain') || itemId.includes('aura')) {
      firebaseAuth.updateAvatarData({ aura: 'pixel-rain' });
    } else if (itemId.includes('glitch') || itemId.includes('bubble')) {
      firebaseAuth.updateAvatarData({ chatBubble: 'glitch' });
    }
  };

  const isUserBanned = currentUser && (currentUser.status === 'banned' || (currentUser.warning_count || 0) >= 2);

  return (
    <I18nProvider>
      <div className="h-screen w-full bg-gray-950 text-white overflow-hidden relative font-sans flex flex-col">
        {/* If user is banned, display high-security lockout screen */}
        {isUserBanned && (
          <CyberBannedScreen
            user={currentUser}
            onRestoreAccess={() => {
              const restored = firebaseAuth.getCurrentUser();
              setCurrentUser(restored);
            }}
          />
        )}

        {/* Top Header (Shown on authenticated internal views) */}
        {!isUserBanned && currentRoute !== 'login' && currentRoute !== 'landing' && (
          <Header
            currentRoute={currentRoute}
            onNavigate={navigateTo}
            user={currentUser}
            onOpenSettings={() => setIsSettingsModalOpen(true)}
            onOpenLegal={() => handleOpenLegalWithTab('kvkk')}
            onOpenNotifications={() => setIsAutoPushModalOpen(true)}
            onOpenMobileCenter={() => setIsCapacitorModalOpen(true)}
          />
        )}

        {/* Dynamic View Router with Slide-Fade Transitions */}
        <main className="flex-1 w-full overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{
                duration: 0.25,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="w-full h-full overflow-y-auto hide-scrollbar"
            >
              {currentRoute === 'landing' && (
                <LandingPageView
                  onEnterApp={() => {
                    if (currentUser && currentUser.accepted_legal_terms) {
                      navigateTo('discover');
                    } else {
                      navigateTo('login');
                    }
                  }}
                />
              )}

              {currentRoute === 'login' && (
                <LoginView
                  onLoginSuccess={handleLoginSuccess}
                  onOpenLegalTab={handleOpenLegalWithTab}
                  onNavigateToLanding={() => navigateTo('landing')}
                />
              )}

              {currentRoute === 'avatar-creator' && currentUser && (
                <AvatarCreatorView
                  user={currentUser}
                  onAvatarConfirmed={handleAvatarConfirmed}
                />
              )}

              {currentRoute === 'discover' && currentUser && (
                <DiscoverView
                  user={currentUser}
                  onNavigateToChat={handleNavigateToChat}
                />
              )}

              {currentRoute === 'feed' && currentUser && (
                <CommunityFeedView
                  user={currentUser}
                  onNavigateToProfile={(uid) => {
                    if (uid === currentUser.uid) {
                      navigateTo('profile');
                    } else {
                      setSelectedOtherUser({
                        uid: uid || 'target_user',
                        displayName: '',
                        username: '',
                        avatarUrl: '',
                        bio: '',
                        followersCount: 0,
                        followingCount: 0,
                        postsCount: 0,
                      });
                      navigateTo('other-profile');
                    }
                  }}
                />
              )}

              {currentRoute === 'chat' && currentUser && (
                <MessagesView
                  user={currentUser}
                  initialChatId={activeChatMatchId}
                  onNavigateToDiscover={() => navigateTo('discover')}
                  onOpenLegal={() => handleOpenLegalWithTab('ai')}
                  onSelectChat={(matchId) => {
                    setActiveChatMatchId(matchId);
                    navigateTo('chat-detail', matchId);
                  }}
                />
              )}

              {currentRoute === 'chat-detail' && currentUser && (
                <RoleplayChatView
                  user={currentUser}
                  activeMatchId={activeChatMatchId}
                  onBack={() => navigateTo('chat')}
                  onOpenLegal={() => handleOpenLegalWithTab('ai')}
                />
              )}

              {currentRoute === 'party' && currentUser && (
                <PartyRoomsView
                  user={currentUser}
                  onBack={() => navigateTo('discover')}
                  onOpenStore={() => navigateTo('store')}
                />
              )}

              {currentRoute === 'store' && currentUser && (
                <StoreView
                  user={currentUser}
                  onEquipItem={handleEquipItemFromStore}
                  onNavigateToAvatarCreator={() => navigateTo('avatar-creator')}
                  onNavigateAction={(category) => {
                    if (category === 'swipe') navigateTo('discover');
                    else if (category === 'story') navigateTo('feed');
                    else if (category === 'chat') navigateTo('chat');
                  }}
                />
              )}

              {currentRoute === 'profile' && currentUser && (
                <ProfileView
                  user={currentUser}
                  onNavigateToAvatarCreator={() => navigateTo('avatar-creator')}
                  onNavigateToStore={() => navigateTo('store')}
                  onNavigateToAdmin={() => navigateTo('admin')}
                  onNavigateToDevPanel={() => navigateTo('dev-panel')}
                  onAccountDeleted={handleLogout}
                  onLogout={handleLogout}
                />
              )}

              {currentRoute === 'other-profile' && currentUser && (
                <OtherUserProfileView
                  currentUser={currentUser}
                  targetUser={selectedOtherUser || undefined}
                  onBack={() => navigateTo('feed')}
                  onSendMessage={(targetUid) => {
                    handleNavigateToChat(`match_${targetUid}`);
                  }}
                  onUserBlocked={() => {
                    navigateTo('feed');
                  }}
                />
              )}

              {currentRoute === 'admin' && currentUser && (
                <AdminDashboardView
                  user={currentUser}
                  onNavigateBack={() => navigateTo('discover')}
                />
              )}

              {currentRoute === 'dev-panel' && currentUser && (
                <DevPanelView
                  onBack={() => navigateTo('profile')}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Persistent Floating Bottom Navigation Bar */}
        {!isUserBanned && !shouldHideBottomNav(currentRoute) && (
          <BottomNav
            currentRoute={currentRoute}
            onNavigate={navigateTo}
            isAdmin={currentUser?.role === 'admin'}
          />
        )}

        {/* Global In-App Foreground Push Notification Toast */}
        <PushNotificationToast onNavigate={navigateTo} />

        {/* Global Modals */}
        <LegalModal
          isOpen={isLegalModalOpen}
          onClose={() => setIsLegalModalOpen(false)}
          tab={legalModalTab}
        />

        <SettingsModal
          isOpen={isSettingsModalOpen}
          user={currentUser}
          onClose={() => setIsSettingsModalOpen(false)}
          onLogout={handleLogout}
          onOpenLegal={() => handleOpenLegalWithTab('kvkk')}
          onNavigateToAdmin={() => {
            setIsSettingsModalOpen(false);
            navigateTo('admin');
          }}
        />

        {currentUser && (
          <NotificationPermissionModal
            isOpen={isAutoPushModalOpen}
            onClose={() => setIsAutoPushModalOpen(false)}
            user={currentUser}
          />
        )}

        <CapacitorBuildGuideModal
          isOpen={isCapacitorModalOpen}
          onClose={() => setIsCapacitorModalOpen(false)}
        />
      </div>
    </I18nProvider>
  );
}
