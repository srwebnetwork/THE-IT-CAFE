import React, { createContext, useContext, useState, useEffect } from 'react';
import { applySiteLanguage } from '../utils/hindiTranslator';

export type LanguageCode = 'en' | 'hi';
export type CurrencyCode = 'USD' | 'INR';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateAgainstUSD: number;
}

export interface LanguageConfig {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const SUPPORTED_CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', label: 'USD - US Dollar', rateAgainstUSD: 1 },
  { code: 'INR', symbol: '₹', label: 'INR - Indian Rupee', rateAgainstUSD: 86.5 }
];

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇺🇸' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', flag: '🇮🇳' }
];

// Browser-based translation dictionary
export const TRANSLATIONS = {
  en: {
    topbar: {
      welcome: 'Welcome to',
      welcomeHighlight: 'THE IT CAFE',
      welcomeSuffix: 'a modern landing page website',
      announcement2Text: 'Explore our',
      announcement2Highlight: 'Agency Services',
      announcement2Suffix: 'for digital transformation & growth',
      announcement3Text: 'Free Website Audit &',
      announcement3Highlight: 'Consultation',
      announcement3Suffix: 'available for new clients today',
      emailLabel: 'Email :',
      callLabel: 'Call :',
      copied: 'Copied to clipboard',
      selectCurrency: 'Select Currency',
      selectLanguage: 'Select Language'
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      portfolio: 'Portfolio',
      pricing: 'Pricing',
      blogs: 'Blogs',
      shop: 'Shop',
      contact: 'Contact',
      getQuote: 'Get a Quote',
      signIn: 'Sign In'
    },
    common: {
      cart: 'Cart',
      wishlist: 'Wishlist',
      search: 'Search'
    }
  },
  hi: {
    topbar: {
      welcome: 'द आईटी कैफे में आपका स्वागत है',
      welcomeHighlight: 'THE IT CAFE',
      welcomeSuffix: 'एक आधुनिक वेब और डिजिटल समाधान',
      announcement2Text: 'विकास के लिए हमारी',
      announcement2Highlight: 'एजेंसी सेवाएं',
      announcement2Suffix: 'और आधुनिक तकनीक देखें',
      announcement3Text: 'मुफ्त वेबसाइट ऑडिट एवं',
      announcement3Highlight: 'परामर्श',
      announcement3Suffix: 'आज ही नए ग्राहकों के लिए उपलब्ध',
      emailLabel: 'ईमेल :',
      callLabel: 'कॉल :',
      copied: 'क्लिपबोर्ड पर कॉपी किया गया',
      selectCurrency: 'मुद्रा चुनें',
      selectLanguage: 'भाषा चुनें'
    },
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      services: 'सेवाएं',
      portfolio: 'पोर्टफोलियो',
      pricing: 'मूल्य निर्धारण',
      blogs: 'ब्लॉग',
      shop: 'दुकान',
      contact: 'संपर्क करें',
      getQuote: 'कोटेशन लें',
      signIn: 'लॉग इन'
    },
    common: {
      cart: 'कार्ट',
      wishlist: 'पसंदीदा',
      search: 'खोजें'
    }
  }
};

interface LocalizationContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  currentCurrencyConfig: CurrencyConfig;
  currentLanguageConfig: LanguageConfig;
  formatPrice: (amountInUSD: number) => string;
  t: typeof TRANSLATIONS.en;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

const LANG_STORAGE_KEY = 'quland_locale_lang';
const CURRENCY_STORAGE_KEY = 'quland_locale_currency';

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Browser-based persistent localization state
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'hi' || stored === 'en') return stored;
      // Auto-detect browser language if Hindi
      if (typeof navigator !== 'undefined' && navigator.language?.startsWith('hi')) {
        return 'hi';
      }
    } catch {
      // Fallback
    }
    return 'en';
  });

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (stored === 'USD' || stored === 'INR') return stored;
    } catch {
      // Fallback
    }
    return 'USD';
  });

  const setLanguage = (newLang: LanguageCode) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, newLang);
      document.documentElement.lang = newLang;
    } catch {
      // ignore
    }
  };

  const setCurrency = (newCurrency: CurrencyCode) => {
    setCurrencyState(newCurrency);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, newCurrency);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
    if (language === 'en') {
      applySiteLanguage('en');
      return;
    }

    const rafId = window.requestAnimationFrame(() => {
      applySiteLanguage('hi');
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [language]);

  const currentCurrencyConfig =
    SUPPORTED_CURRENCIES.find((c) => c.code === currency) || SUPPORTED_CURRENCIES[0];
  const currentLanguageConfig =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  const formatPrice = (amountInUSD: number): string => {
    if (currency === 'INR') {
      const inrAmount = Math.round(amountInUSD * currentCurrencyConfig.rateAgainstUSD);
      return `₹${inrAmount.toLocaleString('en-IN')}`;
    }
    return `$${amountInUSD.toFixed(amountInUSD % 1 === 0 ? 0 : 2)}`;
  };

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <LocalizationContext.Provider
      value={{
        language,
        setLanguage,
        currency,
        setCurrency,
        currentCurrencyConfig,
        currentLanguageConfig,
        formatPrice,
        t
      }}
    >
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = (): LocalizationContextType => {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};
