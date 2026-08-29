import React, { createContext, useContext, useState, useEffect } from 'react';
import trTranslations from '../locales/tr.json';
import enTranslations from '../locales/en.json';
import { Globe } from 'lucide-react';

export type Language = 'tr' | 'en';

const translations: Record<Language, any> = {
  tr: trTranslations,
  en: enTranslations,
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (keyPath: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

const STORAGE_KEY = 'aether_app_language';

/**
 * Detect user phone or browser system language
 */
function detectSystemLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved && (saved === 'tr' || saved === 'en')) {
      return saved;
    }

    const browserLang = navigator.language || (navigator as any).userLanguage || '';
    if (browserLang.toLowerCase().startsWith('tr')) {
      return 'tr';
    }
  } catch (e) {
    // fallback
  }
  return 'tr'; // Default to Turkish as per project roots, easily toggled to English
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLangState] = useState<Language>(detectSystemLanguage());

  const setLanguage = (lang: Language) => {
    setLangState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      console.error(e);
    }
  };

  /**
   * Safe nested key lookup (e.g. t('nav.discover'))
   */
  const t = (keyPath: string, params?: Record<string, string | number>): string => {
    const keys = keyPath.split('.');
    let value: any = translations[language];

    for (const key of keys) {
      if (value && typeof value === 'object' && key in value) {
        value = value[key];
      } else {
        // Fallback to English if missing
        let fallback: any = translations['en'];
        for (const fbKey of keys) {
          if (fallback && typeof fallback === 'object' && fbKey in fallback) {
            fallback = fallback[fbKey];
          } else {
            fallback = undefined;
            break;
          }
        }
        value = fallback || keyPath;
        break;
      }
    }

    if (typeof value === 'string' && params) {
      Object.keys(params).forEach((paramKey) => {
        value = value.replace(new RegExp(`{${paramKey}}`, 'g'), String(params[paramKey]));
      });
    }

    return typeof value === 'string' ? value : keyPath;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
};

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    // Fallback if rendered outside provider
    return {
      language: 'tr' as Language,
      setLanguage: () => {},
      t: (key: string) => key,
    };
  }
  return context;
}

/**
 * Reusable Language Switcher Badge / Button
 */
export const LanguageSwitcher: React.FC<{
  className?: string;
  variant?: 'compact' | 'pill' | 'dropdown';
}> = ({ className = '', variant = 'pill' }) => {
  const { language, setLanguage } = useTranslation();

  const toggleLanguage = () => {
    setLanguage(language === 'tr' ? 'en' : 'tr');
  };

  if (variant === 'compact') {
    return (
      <button
        onClick={toggleLanguage}
        className={`flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-['JetBrains_Mono'] text-[#c6c6cc] hover:text-white transition-all ${className}`}
        title={language === 'tr' ? 'Switch to English' : 'Türkçe Dilini Seç'}
      >
        <Globe className="w-3.5 h-3.5 text-[#00f0ff]" />
        <span>{language.toUpperCase()}</span>
      </button>
    );
  }

  return (
    <div className={`flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10 ${className}`}>
      <button
        type="button"
        onClick={() => setLanguage('tr')}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-['JetBrains_Mono'] transition-all ${
          language === 'tr'
            ? 'bg-[#571bc1] text-white font-bold shadow-[0_0_10px_rgba(87,27,193,0.5)]'
            : 'text-[#c6c6cc] hover:text-white'
        }`}
      >
        <span>🇹🇷</span>
        <span>TR</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-['JetBrains_Mono'] transition-all ${
          language === 'en'
            ? 'bg-[#571bc1] text-white font-bold shadow-[0_0_10px_rgba(87,27,193,0.5)]'
            : 'text-[#c6c6cc] hover:text-white'
        }`}
      >
        <span>🇬🇧</span>
        <span>EN</span>
      </button>
    </div>
  );
};
