// Firebase Cloud Messaging (FCM) Service Worker - AETHER Cyberpunk Social Network
// Handles background push notifications when application is inactive or in background (Prompt 15)

/* eslint-disable no-restricted-globals */

self.addEventListener('install', (event) => {
  console.log('[FCM Service Worker] Installed successfully.');
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  console.log('[FCM Service Worker] Activated.');
  event.waitUntil(self.clients.claim());
});

// Background Push Notification Handler
self.addEventListener('push', (event) => {
  console.log('[FCM Service Worker] Push notification received:', event);

  let data = {
    title: '✨ AETHER - Yeni Holografik Bildirim',
    body: 'Siber evrende yeni bir etkileşim var!',
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    tag: 'aether-notification',
    type: 'system',
    matchId: 'lyra_09',
  };

  if (event.data) {
    try {
      const payload = event.data.json();
      data = { ...data, ...payload };
    } catch (e) {
      data.body = event.data.text();
    }
  }

  // Customize notification styling based on type (Match, Message, System)
  let title = data.title;
  let actions = [];

  if (data.type === 'match') {
    title = `💫 YENİ SİBER EŞLEŞME: ${data.senderName || 'Birisi'}`;
    actions = [
      { action: 'open_chat', title: '💬 Sohbete Başla' },
      { action: 'view_profile', title: '👤 Profili İncele' },
    ];
  } else if (data.type === 'message') {
    title = `💬 ${data.senderName || 'Siber Dost'}: Yeni Mesaj`;
    actions = [
      { action: 'open_chat', title: '⚡ Hızlı Cevapla' },
      { action: 'dismiss', title: 'Kapat' },
    ];
  } else if (data.type === 'gift' || data.type === 'vip') {
    title = `🪙 SİBER ÖDÜL: ${data.title}`;
    actions = [
      { action: 'open_store', title: '🎁 Ödülü Al' },
    ];
  }

  const notificationOptions = {
    body: data.body,
    icon: data.icon || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=192&auto=format&fit=crop&q=80',
    badge: data.badge || 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=72&auto=format&fit=crop&q=80',
    vibrate: [200, 100, 200, 100, 300],
    tag: data.tag || `aether-${Date.now()}`,
    renotify: true,
    data: {
      url: data.url || '/',
      matchId: data.matchId || 'lyra_09',
      type: data.type || 'message',
      timestamp: Date.now(),
    },
    actions: actions,
  };

  event.waitUntil(
    self.registration.showNotification(title, notificationOptions)
  );
});

// Notification Click Handler: Deep Link directly to RoleplayChatView or Match
self.addEventListener('notificationclick', (event) => {
  console.log('[FCM Service Worker] Notification clicked:', event);
  event.notification.close();

  const notificationData = event.notification.data || {};
  const action = event.action;
  const matchId = notificationData.matchId || 'lyra_09';

  let targetUrl = '/';
  if (action === 'open_chat' || notificationData.type === 'message' || notificationData.type === 'match') {
    targetUrl = `/?route=chat&matchId=${matchId}`;
  } else if (action === 'open_store' || notificationData.type === 'gift') {
    targetUrl = `/?route=store`;
  } else if (action === 'view_profile') {
    targetUrl = `/?route=discover`;
  }

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If client is already open, focus it and post a navigation message
      for (const client of clientList) {
        if ('focus' in client) {
          client.postMessage({
            type: 'AETHER_NAVIGATE_FROM_NOTIFICATION',
            payload: {
              route: targetUrl.includes('chat') ? 'chat' : targetUrl.includes('store') ? 'store' : 'discover',
              matchId: matchId,
            },
          });
          return client.focus();
        }
      }
      // Otherwise open a new browser window/tab
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
