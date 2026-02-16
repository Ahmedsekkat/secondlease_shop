'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Translations = {
  [key: string]: any;
};

type TranslationContextType = {
  locale: string;
  t: (key: string, params?: Record<string, string>) => string;
  setLocale: (locale: string) => void;
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState('fr');
  const [translations, setTranslations] = useState<Translations>({});

  useEffect(() => {
    // Load saved locale from localStorage
    const savedLocale = localStorage.getItem('preferred-language') || 'fr';
    setLocaleState(savedLocale);
    loadTranslations(savedLocale);
  }, []);

  const loadTranslations = async (lang: string) => {
    try {
      const response = await fetch(`/locales/${lang}/common.json`);
      const data = await response.json();
      setTranslations(data);
    } catch (error) {
      console.error('Failed to load translations:', error);
    }
  };

  const setLocale = (newLocale: string) => {
    localStorage.setItem('preferred-language', newLocale);
    setLocaleState(newLocale);
    loadTranslations(newLocale);
  };

  const t = (key: string, params?: Record<string, string>): string => {
    const keys = key.split('.');
    let value: any = translations;

    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }

    if (typeof value === 'string') {
      // Replace parameters if provided
      if (params) {
        return Object.entries(params).reduce((str, [paramKey, paramValue]) => {
          return str.replace(`{${paramKey}}`, paramValue);
        }, value);
      }
      return value;
    }

    return key; // Return key if value is not a string
  };

  return (
    <TranslationContext.Provider value={{ locale, t, setLocale }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within TranslationProvider');
  }
  return context;
}
