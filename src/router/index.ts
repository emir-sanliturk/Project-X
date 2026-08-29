import { PageRoute } from '../types';

/**
 * Route Configuration Definitions
 * - hideBottomNav: true (Giriş veya Sohbet Detayı gibi tam ekran olması gereken sayfalarda alt menüyü gizler)
 * - requiresAuth: true (Oturum açmamış kullanıcıları /giris ekranına yönlendirir)
 */
export interface RouteConfig {
  path: string;
  name: PageRoute;
  meta: {
    hideBottomNav?: boolean;
    requiresAuth?: boolean;
    title?: string;
  };
}

export const routes: RouteConfig[] = [
  // --- GİRİŞ EKRANI ---
  {
    path: '/giris',
    name: 'login',
    meta: {
      hideBottomNav: true,
      requiresAuth: false,
      title: 'Giriş Yap',
    },
  },

  // --- 4 ANA SEKME (BOTTOM NAV İLE GÖRÜNENLER) ---
  {
    path: '/',
    name: 'discover',
    meta: {
      hideBottomNav: false,
      requiresAuth: true,
      title: 'Keşfet',
    },
  },
  {
    path: '/akis',
    name: 'feed',
    meta: {
      hideBottomNav: false,
      requiresAuth: true,
      title: 'Akış',
    },
  },
  {
    path: '/sohbetler',
    name: 'chat',
    meta: {
      hideBottomNav: false,
      requiresAuth: true,
      title: 'Sohbetler',
    },
  },
  {
    path: '/profil',
    name: 'profile',
    meta: {
      hideBottomNav: false,
      requiresAuth: true,
      title: 'Profil',
    },
  },

  // --- DETAY EKRANI ---
  {
    path: '/sohbet/:id', // :id tıklandığında hangi partner olduğunu belirtir
    name: 'chat-detail',
    meta: {
      hideBottomNav: true, // WhatsApp gibi tam ekran deneyim, alt menü gizli
      requiresAuth: true,
      title: 'Sohbet Odası',
    },
  },
  {
    path: '/kullanici/:id',
    name: 'other-profile',
    meta: {
      hideBottomNav: false,
      requiresAuth: true,
      title: 'Kullanıcı Profili',
    },
  },
];

/**
 * Helper to check if BottomNav should be hidden for a given route
 */
export function shouldHideBottomNav(routeName: PageRoute): boolean {
  const route = routes.find((r) => r.name === routeName);
  return !!route?.meta?.hideBottomNav;
}

/**
 * Route Guard logic
 */
export function guardRoute(targetRoute: PageRoute, isAuthenticated: boolean): PageRoute {
  const route = routes.find((r) => r.name === targetRoute);
  if (route?.meta?.requiresAuth && !isAuthenticated) {
    return 'login';
  }
  return targetRoute;
}
